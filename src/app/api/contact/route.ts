import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_RATE_LIMIT_BUCKETS = 10_000;
const RATE_LIMIT_SALT = randomUUID();
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

function getRateLimitRetryAfter(clientAddress: string): number | null {
  const now = Date.now();
  for (const [key, bucket] of rateLimitBuckets) {
    if (bucket.resetAt <= now) rateLimitBuckets.delete(key);
  }

  const key = createHash("sha256").update(`${RATE_LIMIT_SALT}:${clientAddress}`).digest("hex");
  const bucket = rateLimitBuckets.get(key);
  if (!bucket) {
    if (rateLimitBuckets.size >= MAX_RATE_LIMIT_BUCKETS) {
      const oldestKey = rateLimitBuckets.keys().next().value;
      if (oldestKey) rateLimitBuckets.delete(oldestKey);
    }
    rateLimitBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return null;
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
  }

  bucket.count += 1;
  return null;
}

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\n/g, "<br>");
}

type DeliveryResult = "accepted" | "rejected" | "unknown";

async function sendEmail(payload: object, idempotencyKey: string): Promise<DeliveryResult> {
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY!,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ ...payload, headers: { idempotencyKey } }),
    });
    if (res.ok) return "accepted";
    if (res.status >= 500 || res.status === 408) return "unknown";
    const error = await res.json().catch(() => null);
    if ((res.status === 400 && typeof error?.code !== "string") || error?.code === "duplicate_parameter" || error?.code === "duplicate_request") return "unknown";
    return "rejected";
  } catch {
    return "unknown";
  }
}

export async function POST(request: Request) {
  const clientAddress = request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
  const retryAfter = getRateLimitRetryAfter(clientAddress.slice(0, 64));
  if (retryAfter !== null) {
    return NextResponse.json(
      { status: "rejected", error: "Trop de tentatives. Réessayez plus tard." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > 16_384) {
    return NextResponse.json({ status: "rejected", error: "Requête trop volumineuse" }, { status: 413 });
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ status: "rejected", error: "Format non pris en charge" }, { status: 415 });
  }

  let body: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 16_384) {
      return NextResponse.json({ status: "rejected", error: "Requête trop volumineuse" }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ status: "rejected", error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, message, subject, budget, projectType, requestId, privacyAcknowledged, companyWebsite } = body;
  const allowedFields = new Set([
    "name", "email", "message", "subject", "budget", "projectType", "requestId",
    "privacyAcknowledged", "companyWebsite",
  ]);
  if (Object.keys(body).some((field) => !allowedFields.has(field)) ||
      privacyAcknowledged !== true ||
      (companyWebsite !== undefined && (typeof companyWebsite !== "string" || companyWebsite.length > 300)) ||
      (typeof companyWebsite === "string" && companyWebsite.trim().length > 0) ||
      typeof name !== "string" || name.trim().length < 2 || name.length > 120 ||
      typeof email !== "string" || email.length > 254 ||
      typeof message !== "string" || message.trim().length < 10 || message.length > 10000 ||
      [subject, budget, projectType].some((value) => value !== undefined && (typeof value !== "string" || value.length > 150))) {
    return NextResponse.json({ status: "rejected", error: "Champs invalides ou manquants" }, { status: 400 });
  }
  const safeSubject = typeof subject === "string" ? subject : "";
  const safeBudget = typeof budget === "string" ? budget : "";
  const safeProjectType = typeof projectType === "string" ? projectType : "";
  if (requestId !== undefined && (typeof requestId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId))) {
    return NextResponse.json({ status: "rejected", error: "Identifiant de demande invalide" }, { status: 400 });
  }
  const deliveryKey = typeof requestId === "string" ? requestId : randomUUID();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return NextResponse.json({ status: "rejected", error: "Email invalide" }, { status: 400 });
  }
  if (!process.env.BREVO_API_KEY) {
    return NextResponse.json({ status: "rejected", error: "Configuration manquante" }, { status: 500 });
  }

  const emailSubject = safeSubject.trim() || `Nouveau contact de ${name.trim()}`;

  const extraRows = [
    safeBudget ? `<tr><td style="color:#94a3b8;padding:4px 0;width:120px;">Budget</td><td style="color:#f8fafc;">${esc(safeBudget)}</td></tr>` : "",
    safeProjectType ? `<tr><td style="color:#94a3b8;padding:4px 0;width:120px;">Type de projet</td><td style="color:#f8fafc;">${esc(safeProjectType)}</td></tr>` : "",
  ].join("");

  const recapEmail = {
    sender: { name: "GregoDev", email: "contact@gregodev.com" },
    to: [{ email: "contact@gregodev.com", name: "GregoDev" }],
    replyTo: { email: email.trim(), name: name.trim() },
    subject: `[Contact] ${emailSubject}`,
    htmlContent: `
<!DOCTYPE html>
<html lang="fr">
<body style="margin:0;padding:0;background:#0a0a0f;font-family:sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:#111118;border:1px solid rgba(255,255,255,0.08);border-radius:16px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#1e3a8a,#2563eb);padding:32px 40px;">
      <p style="color:#93c5fd;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">GregoDev</p>
      <h1 style="color:#fff;font-size:22px;margin:0;">Nouvelle demande de contact</h1>
    </div>
    <div style="padding:32px 40px;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr><td style="color:#94a3b8;padding:4px 0;width:120px;">Nom</td><td style="color:#f8fafc;">${esc(name)}</td></tr>
        <tr><td style="color:#94a3b8;padding:4px 0;">Email</td><td style="color:#f8fafc;"><a href="mailto:${esc(email)}" style="color:#60a5fa;">${esc(email)}</a></td></tr>
        ${safeSubject.trim() ? `<tr><td style="color:#94a3b8;padding:4px 0;">Sujet</td><td style="color:#f8fafc;">${esc(safeSubject)}</td></tr>` : ""}
        ${extraRows}
      </table>
      <div style="background:#0a0a0f;border-radius:12px;padding:20px;border:1px solid rgba(255,255,255,0.06);">
        <p style="color:#94a3b8;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 12px;">Message</p>
        <p style="color:#f8fafc;line-height:1.7;margin:0;">${esc(message)}</p>
      </div>
    </div>
    <div style="padding:20px 40px;border-top:1px solid rgba(255,255,255,0.06);">
      <p style="color:#475569;font-size:12px;margin:0;">Répondez directement à cet email pour contacter ${esc(name)}.</p>
    </div>
  </div>
</body>
</html>`,
  };

  const confirmEmail = {
    sender: { name: "GregoDev", email: "contact@gregodev.com" },
    to: [{ email: email.trim(), name: name.trim() }],
    subject: "Votre demande est en cours de transmission — GregoDev",
    htmlContent: `
<!DOCTYPE html>
<html lang="fr">
<body style="margin:0;padding:0;background:#0a0a0f;font-family:sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:#111118;border:1px solid rgba(255,255,255,0.08);border-radius:16px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#1e3a8a,#2563eb);padding:32px 40px;">
      <p style="color:#93c5fd;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">GregoDev</p>
      <h1 style="color:#fff;font-size:22px;margin:0;">Votre demande est en cours de transmission</h1>
    </div>
    <div style="padding:32px 40px;">
      <p style="color:#f8fafc;font-size:16px;line-height:1.7;margin:0 0 20px;">
        Bonjour ${esc(name)},
      </p>
      <p style="color:#cbd5e1;line-height:1.7;margin:0 0 20px;">
        Merci pour votre message — il a été accepté pour transmission à GregoDev. Je reviendrai vers vous <strong style="color:#f8fafc;">sous 48h</strong> avec une réponse personnalisée.
      </p>
      <p style="color:#cbd5e1;line-height:1.7;margin:0 0 32px;">
        En attendant, si vous avez des questions urgentes, vous pouvez me joindre directement par email à
        <a href="mailto:contact@gregodev.com" style="color:#60a5fa;">contact@gregodev.com</a>
        ou par téléphone au <a href="tel:0658936788" style="color:#60a5fa;">06 58 93 67 88</a>.
      </p>
      <div style="background:#0a0a0f;border-radius:12px;padding:20px;border:1px solid rgba(255,255,255,0.06);margin-bottom:32px;">
        <p style="color:#94a3b8;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 12px;">Récapitulatif de votre message</p>
        <p style="color:#94a3b8;font-size:13px;margin:0 0 8px;">${esc(emailSubject)}</p>
        <p style="color:#f8fafc;line-height:1.7;margin:0;font-size:14px;">${esc(message)}</p>
      </div>
      <p style="color:#cbd5e1;line-height:1.7;margin:0;">
        À très vite,<br>
        <strong style="color:#f8fafc;">Grégoire</strong><br>
        <span style="color:#94a3b8;font-size:13px;">GregoDev · Développeur Freelance Bordeaux</span>
      </p>
    </div>
    <div style="padding:20px 40px;border-top:1px solid rgba(255,255,255,0.06);">
      <p style="color:#475569;font-size:12px;margin:0;">
        Vous recevez cet email car vous avez utilisé le formulaire de contact sur
        <a href="https://www.gregodev.com" style="color:#60a5fa;">gregodev.com</a>.
      </p>
    </div>
  </div>
</body>
</html>`,
  };

  const delivery = await sendEmail(recapEmail, deliveryKey);
  if (delivery === "rejected") {
    return NextResponse.json({ status: "rejected", error: "Envoi refusé" }, { status: 502 });
  }
  if (delivery === "unknown") {
    return NextResponse.json({ status: "unknown", error: "Statut d'envoi inconnu" }, { status: 502 });
  }

  const confirmation = await sendEmail(confirmEmail, randomUUID());
  return NextResponse.json({ success: true, status: confirmation === "accepted" ? "sent" : "partial" });
}
