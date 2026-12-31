"use client";

import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { EXTERNAL_COSTS_NOTE, MAINTENANCE_ADDITIONAL, MAINTENANCE_BACKUPS, MAINTENANCE_CLARIFICATIONS, MAINTENANCE_COMPATIBILITY, MAINTENANCE_CRITICAL_SUPPORT, MAINTENANCE_HOSTING, MAINTENANCE_INCLUDED, MAINTENANCE_RESPONSE } from "@/lib/maintenance";
import {
  ChevronRight, ChevronLeft, Check, Zap, Clock, Calendar,
  Globe, Monitor, Server, Layers, Cpu, Sparkles, RefreshCw, ArrowRight, Shield, X, Download,
} from "lucide-react";

// ─── Data ───────────────────────────────────────────────────────────────────

const projectGroups = [
  {
    title: "Site web",
    options: [
      { id: "starter", icon: Globe, label: "Pack Starter", sublabel: "Site vitrine de 1 à 3 pages", price: "490 €" },
      { id: "vitrine-pro", icon: Monitor, label: "Pack Vitrine Pro", sublabel: "Site vitrine de 5 à 8 pages", price: "1 500 €" },
      { id: "sur-mesure", icon: Server, label: "Site web sur-mesure", sublabel: "Création ou refonte selon le périmètre du projet", price: "À partir de 2 000 €" },
    ],
  },
  {
    title: "Application web / SaaS",
    options: [
      { id: "application-web", icon: Layers, label: "Application web ou SaaS", sublabel: "Tarif définitif selon les fonctionnalités, la complexité, les intégrations et le périmètre", price: "À partir de 2 500 €" },
    ],
  },
  {
    title: "Automatisation / intégration IA",
    options: [
      { id: "automation", icon: Cpu, label: "Automatisation et intégration IA", sublabel: "Prix final selon la complexité, le nombre d’intégrations et le périmètre du projet", price: "À partir de 900 €" },
    ],
  },
  {
    title: "Autre prestation",
    options: [
      { id: "maintenance", icon: Shield, label: 'Maintenance "Sérénité"', sublabel: "Hébergement défini au devis, sécurité et modifications mensuelles", price: "59 €/mois" },
    ],
  },
];

const timelines = [
  { id: "urgent", icon: Zap, label: "Démarrage rapide", desc: "À discuter selon le périmètre et les disponibilités" },
  { id: "standard", icon: Clock, label: "Rythme standard", desc: "Délai indicatif communiqué après cadrage" },
  { id: "flexible", icon: Calendar, label: "Planning flexible", desc: "Un calendrier adapté à votre projet" },
];

// Step indices for non-maintenance packs: 0=Pack, 1=Options, 2=Délai, 3=Result
// Step indices for maintenance pack:       0=Pack, skip to 3=Result
const STEPS = ["Pack", "Options", "Délai"];
const MAINTENANCE_TERMS = "L’abonnement Maintenance Sérénité est facturé 59 € par mois, mensuellement à l’avance. Il commence à la livraison effective du projet, sans durée minimale. Il peut être résilié à tout moment par e-mail, sans frais. La résiliation prend effet à la fin de la période déjà payée ; aucune nouvelle période n’est facturée après cette date.";

// ─── Pack features ───────────────────────────────────────────────────────────

const packFeatures = {
  starter: [
    "Site vitrine de 1 à 3 pages (landing page possible dans cette limite)",
    "Design responsive",
    "SEO de base",
    "Formulaire de contact",
    "Mise en ligne",
  ],
  "vitrine-pro": [
    "Site vitrine de 5 à 8 pages",
    "Design responsive et animations",
    "SEO avancé",
    "Formulaire de contact avancé",
    "Google Analytics",
    "Blog et articles (nombre, rédaction et intégration définis dans le périmètre du projet)",
    "Mise en ligne",
  ],
  "sur-mesure": [
    "Création ou refonte d’un site web avec un périmètre défini ensemble",
    "Design responsive",
    "Optimisation technique et référencement adaptés au projet",
    "Fonctionnalités précisées dans le devis accepté",
  ],
  "application-web": [
    "À partir de 2 500 €",
    "Tarif définitif selon les fonctionnalités, la complexité, les intégrations et le périmètre",
    "Périmètre défini après étude ; les projets plus importants font l’objet d’un devis personnalisé",
  ],
  automation: [
    "À partir de 900 €",
    "Automatisation des tâches répétitives et du traitement de formulaires ou de données",
    "Workflows entre outils professionnels et connexion de services ou d’API",
    "Intégration de fonctionnalités IA dans les processus métier",
    "Tarif final selon la complexité, le nombre d’intégrations et le périmètre défini après étude",
  ],
  maintenance: [
    MAINTENANCE_HOSTING,
    "Mises à jour de sécurité mensuelles",
    MAINTENANCE_INCLUDED,
    MAINTENANCE_ADDITIONAL,
    MAINTENANCE_RESPONSE,
    MAINTENANCE_CRITICAL_SUPPORT,
    MAINTENANCE_BACKUPS,
    MAINTENANCE_COMPATIBILITY,
    "Rapport mensuel d'activité",
  ],
} as const;

type Plan = keyof typeof packFeatures;

function getQuote(plan: string): { plan: Plan; price: string; planLabel: string } {
  if (plan === "starter") return { plan: "starter", price: "490 €", planLabel: "Starter" };
  if (plan === "vitrine-pro") return { plan: "vitrine-pro", price: "1 500 €", planLabel: "Vitrine Pro" };
  if (plan === "application-web") return { plan: "application-web", price: "À partir de 2 500 €", planLabel: "Application web / SaaS" };
  if (plan === "automation") return { plan: "automation", price: "À partir de 900 €", planLabel: "Automatisation / intégration IA" };
  if (plan === "maintenance") return { plan: "maintenance", price: "59 €/mois", planLabel: 'Maintenance "Sérénité"' };
  return { plan: "sur-mesure", price: "À partir de 2 000 €", planLabel: "Site web sur-mesure" };
}

function getInitialMessage(plan: string, withMaintenance: boolean | null, timeline: string) {
  if (plan === "maintenance") {
    return `Pack : Maintenance "Sérénité" (59 €/mois)\n\nBonjour, je souhaite souscrire à l'offre de maintenance mensuelle.`;
  }
  const q = getQuote(plan);
  if (plan === "application-web" || plan === "automation") {
    const priceFactors = plan === "application-web"
      ? "les fonctionnalités, la complexité, les intégrations et le périmètre"
      : "la complexité, le nombre d’intégrations et le périmètre du projet";
    return `Projet : ${q.planLabel}\nRepère tarifaire : ${q.price} (prix de départ indicatif). Tarif définitif selon ${priceFactors}; les projets plus importants font l’objet d’un devis personnalisé.\n\nBonjour, je souhaite échanger au sujet de ce projet et recevoir un devis personnalisé.`;
  }
  const timelineLabel = timelines.find((t) => t.id === timeline)?.label ?? "";
  const maintenanceLine = withMaintenance ? "\n+ Maintenance Sérénité : 59 €/mois" : "";
  return `Pack : ${q.planLabel} (${q.price})${maintenanceLine}\nPréférence de planning : ${timelineLabel}\n\nBonjour, je souhaite recevoir un devis détaillé pour ce projet.`;
}

// ─── Animation ───────────────────────────────────────────────────────────────

const slide: Variants = {
  enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.28, ease: "easeOut" } },
  exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.18, ease: "easeIn" } }),
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function OptionCard({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
        selected
          ? "border-accent bg-accent/10 shadow-glow"
          : "border-black/10 dark:border-white/10 hover:border-accent/40 bg-black/[0.03] dark:bg-white/[0.02]"
      }`}
    >
      {children}
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function DevisSimulator() {
  const searchParams = useSearchParams();
  const packParam = searchParams.get("pack");
  const typeParam = searchParams.get("type");
  const initialProject = typeParam === "website"
    ? ""
    : typeParam === "application"
      ? "application-web"
      : typeParam === "automation"
        ? "automation"
        : "";

  const [step, setStep] = useState(() => {
    if (typeParam === "website" && !packParam) return 0;
    if (packParam === "maintenance") return 3;
    if (packParam === "starter" || packParam === "vitrine-pro" || packParam === "sur-mesure") return 1;
    return 0;
  });
  const [dir, setDir] = useState(1);
  const [selectedPack, setSelectedPack] = useState(() => {
    if (packParam === "starter") return "starter";
    if (packParam === "vitrine-pro") return "vitrine-pro";
    if (packParam === "sur-mesure") return "sur-mesure";
    if (packParam === "maintenance") return "maintenance";
    return initialProject;
  });
  const [withMaintenance, setWithMaintenance] = useState<boolean | null>(null);
  const [timeline, setTimeline] = useState("");
  const [formData, setFormData] = useState(() => ({
    name: "", email: "", address: "",
    message: packParam === "maintenance"
      ? getInitialMessage("maintenance", null, "")
      : initialProject
        ? getInitialMessage(initialProject, null, "")
        : "",
    privacyAcknowledged: false,
    companyWebsite: "",
  }));
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "partial" | "error" | "unknown">("idle");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; message?: string }>({});
  const [touchedFields, setTouchedFields] = useState<{ name?: boolean; message?: boolean }>({});
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState(false);
  const requestId = useRef<string | null>(null);
  const submitting = useRef(false);

  const canContinue = [selectedPack !== "", withMaintenance !== null, timeline !== ""];
  const isDone = step === 3;

  function validateField(field: "name" | "message", value: string) {
    const trimmedValue = value.trim();
    if (field === "name" && trimmedValue.length < 2) return "Le nom doit contenir au moins 2 caractères.";
    if (field === "message" && trimmedValue.length < 10) return "Le message doit contenir au moins 10 caractères.";
    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = {
      name: validateField("name", formData.name),
      message: validateField("message", formData.message),
    };
    setTouchedFields({ name: true, message: true });
    setFieldErrors(errors);
    if (errors.name || errors.message) return;
    if (submitting.current) return;
    submitting.current = true;
    setFormStatus("loading");
    requestId.current ??= crypto.randomUUID();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          privacyAcknowledged: formData.privacyAcknowledged,
          companyWebsite: formData.companyWebsite,
          requestId: requestId.current,
        }),
      });
      const result = await res.json();
      if (res.ok && result.status === "sent") {
        setFormStatus("success");
        window.dispatchEvent(new CustomEvent("gregodev-conversion", { detail: { eventName: "generate_lead", params: { method: "quote_simulator" } } }));
      } else if (res.ok && result.status === "partial") {
        setFormStatus("partial");
        window.dispatchEvent(new CustomEvent("gregodev-conversion", { detail: { eventName: "generate_lead", params: { method: "quote_simulator", delivery_status: "partial" } } }));
      }
      else if (result.status === "rejected" || res.status === 400) setFormStatus("error");
      else setFormStatus("unknown");
    } catch {
      setFormStatus("unknown");
    } finally {
      submitting.current = false;
    }
  }

  function scrollToStepStart() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectPack(plan: string) {
    setSelectedPack(plan);
    setWithMaintenance(null);
    setTimeline("");
  }

  function next() {
    setDir(1);
    const customProject = selectedPack === "application-web" || selectedPack === "automation";
    if ((step === 0 && (selectedPack === "maintenance" || customProject)) || step === 2) {
      setFormData((f) => ({ ...f, message: getInitialMessage(selectedPack, withMaintenance, timeline) }));
      setStep(3);
    } else setStep((s) => s + 1);
    scrollToStepStart();
  }

  function prev() {
    setDir(-1);
    setStep((s) => s - 1);
    scrollToStepStart();
  }

  // Auto-advance from Options step on Yes/No click
  function selectMaintenance(val: boolean) {
    setWithMaintenance(val);
    setDir(1);
    setStep(2);
    scrollToStepStart();
  }

  async function downloadPDF(includePersonalDetails = true) {
    if (!quote) return;
    setPdfError(false);
    setPdfLoading(true);
    try {
      const [{ pdf }, { DevisRecapPDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./DevisRecapPDF"),
      ]);
      const now = new Date();
      const fmt = (d: Date) => d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
      const emissionDate = fmt(now);
      const quoteNumber = `EST-${crypto.randomUUID()}`;
      const timelineLabel = timelines.find((t) => t.id === timeline)?.label ?? "";
      const blob = await pdf(
        <DevisRecapPDF
          quoteNumber={quoteNumber}
          emissionDate={emissionDate}
          name={includePersonalDetails ? formData.name : ""}
          email={includePersonalDetails ? formData.email : ""}
          address={includePersonalDetails ? formData.address : ""}
          packId={selectedPack}
          packLabel={quote.planLabel}
          packPrice={quote.price}
          timeline={timelineLabel}
          withMaintenance={withMaintenance === true}
        />
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "recapitulatif-devis-gregodev.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      window.dispatchEvent(new CustomEvent("gregodev-conversion", { detail: { eventName: "quote_pdf_download", params: { personal_details_included: includePersonalDetails } } }));
    } catch {
      setPdfError(true);
    } finally {
      setPdfLoading(false);
    }
  }

  function restart() {
    setDir(-1); setStep(0);
    setSelectedPack(""); setWithMaintenance(null); setTimeline("");
    setFormData({ name: "", email: "", address: "", message: "", privacyAcknowledged: false, companyWebsite: "" });
    setFormStatus("idle");
    setFieldErrors({});
    setTouchedFields({});
    requestId.current = null;
    scrollToStepStart();
  }

  const quote = isDone ? getQuote(selectedPack) : null;
  const isCustomQuote = quote?.plan === "application-web" || quote?.plan === "automation";
  const hasWebsiteOffer = quote !== null && (
    quote.plan === "starter" || quote.plan === "vitrine-pro" || quote.plan === "sur-mesure"
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">Simulateur</span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Estimez votre projet</h1>
          <p className="text-muted mt-3 text-base">Quelques questions pour une estimation personnalisée. Le devis détaillé est gratuit et sans engagement.</p>
        </div>

        {/* Progress bar */}
        {!isDone && (
          <div className="flex items-center gap-1 mb-10">
            {STEPS.map((label, i) => (
              <div key={label} className="flex items-center gap-1 flex-1 last:flex-none">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold shrink-0 transition-all duration-300 ${
                  i < step ? "bg-accent text-white" :
                  i === step ? "bg-accent text-white ring-4 ring-accent/20" :
                  "bg-black/5 dark:bg-white/5 text-muted"
                }`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block transition-colors ${i === step ? "text-foreground" : "text-muted"}`}>
                  {label}
                </span>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-2 transition-all duration-500 ${i < step ? "bg-accent" : "bg-black/10 dark:bg-white/10"}`} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Step content */}
        <AnimatePresence mode="wait" custom={dir}>
          {!isDone && (
            <motion.div key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit">

              {/* Step 0 — Choix du type de projet */}
              {step === 0 && (
                <div className="space-y-7">
                  <h2 className="text-xl font-semibold text-foreground">Quel type de projet souhaitez-vous réaliser ?</h2>
                  {projectGroups.map((group) => (
                    <section key={group.title} aria-label={group.title} className="space-y-3">
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">{group.title}</h3>
                      {group.options.map(({ id, icon: Icon, label, sublabel, price }) => (
                        <OptionCard key={id} selected={selectedPack === id} onClick={() => selectPack(id)}>
                          <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl shrink-0 ${selectedPack === id ? "bg-accent/20" : "bg-black/5 dark:bg-white/5"}`}>
                              <Icon size={22} className={selectedPack === id ? "text-accent" : "text-muted"} aria-hidden="true" />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-foreground">{label}</p>
                              <p className="text-muted text-sm">{sublabel}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className={`text-sm font-bold ${selectedPack === id ? "text-accent" : "text-muted"}`}>{price}</p>
                            </div>
                          </div>
                        </OptionCard>
                      ))}
                    </section>
                  ))}
                </div>
              )}

              {/* Step 1 — Options (Maintenance upsell) */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-foreground">Souhaitez-vous ajouter la Maintenance Sérénité ?</h2>
                    <p className="text-muted text-sm mt-2">{MAINTENANCE_HOSTING} · mises à jour de sécurité · 59 €/mois</p>
                    <p className="text-muted text-sm mt-2">{MAINTENANCE_ADDITIONAL}</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2" aria-label="Informations importantes sur la Maintenance Sérénité">
                      {MAINTENANCE_CLARIFICATIONS.map((disclosure) => (
                        <li key={disclosure} className="text-xs leading-relaxed text-muted">{disclosure}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Oui */}
                  <button
                    onClick={() => selectMaintenance(true)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
                      withMaintenance === true
                        ? "border-accent bg-accent/10 shadow-glow"
                        : "border-black/10 dark:border-white/10 hover:border-accent/40 bg-black/[0.03] dark:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl shrink-0 ${withMaintenance === true ? "bg-accent/20" : "bg-black/5 dark:bg-white/5"}`}>
                        <Shield size={22} className={withMaintenance === true ? "text-accent" : "text-muted"} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">Oui, l&apos;ajouter</p>
                        <p className="text-muted text-sm">+ 59 €/mois · résiliable à tout moment</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        withMaintenance === true ? "bg-accent border-accent" : "border-black/20 dark:border-white/20"
                      }`}>
                        {withMaintenance === true && <Check size={13} className="text-white" />}
                      </div>
                    </div>
                  </button>

                  {/* Non */}
                  <button
                    onClick={() => selectMaintenance(false)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
                      withMaintenance === false
                        ? "border-black/20 dark:border-white/20 bg-black/[0.05] dark:bg-white/[0.04]"
                        : "border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 bg-black/[0.03] dark:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl shrink-0 ${withMaintenance === false ? "bg-black/8 dark:bg-white/8" : "bg-black/5 dark:bg-white/5"}`}>
                        <X size={22} className="text-muted" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">Non merci</p>
                        <p className="text-muted text-sm">Je gère moi-même l&apos;hébergement</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        withMaintenance === false ? "bg-foreground/20 border-foreground/30" : "border-black/20 dark:border-white/20"
                      }`}>
                        {withMaintenance === false && <Check size={13} className="text-foreground" />}
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {/* Step 2 — Délai */}
              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground mb-2">Quelle est votre préférence de planning ?</h2>
                  <p className="text-muted text-sm mb-3">À titre indicatif : Starter, 7 jours ouvrés ; Vitrine Pro, 2 à 3 semaines ; site web sur-mesure, généralement 4 à 8 semaines.</p>
                  <p className="text-muted text-sm mb-6">Votre choix est une préférence, pas une garantie de livraison. Le délai définitif sera confirmé dans le devis après cadrage du projet et réception des éléments nécessaires.</p>
                  {timelines.map(({ id, icon: Icon, label, desc }) => (
                    <OptionCard key={id} selected={timeline === id} onClick={() => setTimeline(id)}>
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl shrink-0 ${timeline === id ? "bg-accent/20" : "bg-black/5 dark:bg-white/5"}`}>
                          <Icon size={20} className={timeline === id ? "text-accent" : "text-muted"} />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{label}</p>
                          <p className="text-muted text-sm">{desc}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          timeline === id ? "bg-accent border-accent" : "border-black/20 dark:border-white/20"
                        }`}>
                          {timeline === id && <Check size={13} className="text-white" />}
                        </div>
                      </div>
                    </OptionCard>
                  ))}
                </div>
              )}

            </motion.div>
          )}

          {/* Result */}
          {isDone && quote && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-6"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                  <Sparkles size={30} className="text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">{isCustomQuote ? "Votre demande de devis personnalisé" : "Votre estimation"}</h2>
                <p className="text-muted text-sm mt-2">{isCustomQuote ? "Le prix affiché est un repère de départ. Le tarif définitif est établi selon le périmètre dans un devis personnalisé, gratuit et sans engagement." : "Cette estimation est indicative. Le devis personnalisé qui précise le périmètre et le prix est gratuit et sans engagement."}</p>
              </div>

              {/* Price */}
              <div className={`rounded-2xl border p-8 text-center ${
                quote.plan === "sur-mesure"
                  ? "border-accent/30 bg-accent/[0.04]"
                  : "border-accent/50 bg-accent/[0.06] shadow-glow"
              }`}>
                <div className={`font-bold text-foreground mb-2 ${
                  isCustomQuote || quote.plan === "sur-mesure"
                    ? "text-4xl"
                    : quote.plan === "maintenance"
                      ? "text-4xl sm:text-6xl"
                      : "text-6xl"
                }`}>
                  {quote.price}
                </div>
                <div className="text-accent font-semibold text-sm mt-2">
                  {quote.plan === "maintenance" ? quote.planLabel : isCustomQuote ? quote.planLabel : `Pack ${quote.planLabel}`}
                </div>
                {withMaintenance && quote.plan !== "maintenance" && (
                  <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                    <Shield size={12} className="text-accent" />
                    <span className="text-accent text-xs font-medium">+ Maintenance Sérénité 59 €/mois</span>
                  </div>
                )}
                {hasWebsiteOffer && (
                  <div className="text-muted text-xs mt-2">
                    Préférence de planning : {timelines.find((t) => t.id === timeline)?.label}
                  </div>
                )}
                {quote.plan === "maintenance" && (
                  <div className="text-muted text-xs mt-1.5">Abonnement mensuel · sans engagement</div>
                )}
              </div>
              {isCustomQuote && (
                <p className="-mt-3 text-center text-xs leading-relaxed text-muted">
                  {quote.plan === "application-web"
                    ? "Le tarif dépend des fonctionnalités, de la complexité, des intégrations et du périmètre. Les projets plus importants font l’objet d’un devis personnalisé."
                    : "Le tarif final dépend de la complexité, du nombre d’intégrations et du périmètre du projet. Un devis personnalisé est établi après étude du besoin."}
                </p>
              )}

              {/* Included features */}
              <div className="card-border rounded-2xl p-6 bg-black/[0.03] dark:bg-white/[0.02]">
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-4">{isCustomQuote ? "Périmètre à étudier" : "Ce qui est inclus"}</p>
                <ul className="space-y-2.5">
                  {packFeatures[quote.plan].map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                      <Check size={15} className="text-accent shrink-0" />
                      {feature}
                    </li>
                  ))}
                  {withMaintenance && quote.plan !== "maintenance" && (
                    <>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium pt-1 border-t border-accent/10 mt-1">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_HOSTING}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        Mises à jour de sécurité mensuelles
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_INCLUDED}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_ADDITIONAL}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_RESPONSE}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_CRITICAL_SUPPORT}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_BACKUPS}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        {MAINTENANCE_COMPATIBILITY}
                      </li>
                      <li className="flex items-center gap-3 text-sm text-accent font-medium">
                        <Shield size={15} className="text-accent shrink-0" />
                        Rapport mensuel d&apos;activité
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* Récapitulatif */}
              <div className="card-border rounded-2xl p-6 bg-black/[0.03] dark:bg-white/[0.02] space-y-3">
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-4">Récapitulatif</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Pack</span>
                  <span className="text-foreground font-medium">
                    {quote.plan === "maintenance" ? quote.planLabel : isCustomQuote ? quote.planLabel : `Pack ${quote.planLabel}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Prix</span>
                  <span className="text-foreground font-medium">{quote.price}</span>
                </div>
                {withMaintenance && quote.plan !== "maintenance" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">+ Maintenance Sérénité</span>
                    <span className="text-accent font-medium">59 €/mois</span>
                  </div>
                )}
                {hasWebsiteOffer && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Préférence de planning</span>
                    <span className="text-foreground font-medium">
                      {timelines.find((t) => t.id === timeline)?.label}
                    </span>
                  </div>
                )}
                {quote.plan === "maintenance" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Engagement</span>
                    <span className="text-foreground font-medium">Sans engagement</span>
                  </div>
                )}
              </div>

              {/* Modalités de paiement */}
              <div className="card-border rounded-2xl p-6 bg-black/[0.03] dark:bg-white/[0.02] space-y-3">
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-4">Modalités de paiement</p>
                {quote.plan === "maintenance" ? (
                  <p className="text-sm text-muted leading-relaxed">{MAINTENANCE_TERMS}</p>
                ) : (
                  <>
                    {isCustomQuote ? (
                      <p className="text-sm text-muted leading-relaxed">
                        30 % d&apos;acompte à la commande. Le solde de 70 % est dû après vérification en préproduction et correction des anomalies signalées relevant du périmètre convenu, avant la remise des livrables finaux et la mise en ligne.
                      </p>
                    ) : (
                      <>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted">À la commande</span>
                          <span className="text-foreground font-medium">30 % d&apos;acompte</span>
                        </div>
                        <div className="border-t border-black/[0.06] dark:border-white/[0.06] pt-3 flex justify-between text-sm">
                          <span className="text-muted">Après vérification en préproduction</span>
                          <span className="text-foreground font-medium">70 % de solde</span>
                        </div>
                        <p className="text-xs text-muted leading-relaxed">
                          Après correction des anomalies relevant du périmètre convenu, le solde est dû avant la remise des livrables finaux et la mise en ligne.
                        </p>
                      </>
                    )}
                    {withMaintenance && <p className="border-t border-black/[0.06] dark:border-white/[0.06] pt-3 text-sm text-muted leading-relaxed">{MAINTENANCE_TERMS}</p>}
                  </>
                )}
              </div>

              <p className="text-center text-xs text-muted leading-relaxed">
                {EXTERNAL_COSTS_NOTE}
              </p>
              <p className="text-center text-xs text-muted">
                TVA non applicable, article 293 B du CGI, sous réserve de l’éligibilité effective de l’activité.
              </p>

              {/* Investissement total */}
              {withMaintenance && quote.plan !== "maintenance" && (
                <div className="rounded-2xl border border-accent/50 bg-accent/[0.06] shadow-glow p-6">
                  <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-5">Investissement total</p>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="rounded-xl bg-black/[0.04] dark:bg-white/[0.04] p-4 text-center">
                      <p className={`font-bold text-foreground ${quote.plan === "sur-mesure" ? "text-lg" : "text-2xl"}`}>
                        {quote.price}
                      </p>
                      <p className="text-xs text-muted mt-1.5">Prix du projet</p>
                    </div>
                    <div className="rounded-xl bg-accent/10 p-4 text-center">
                      <p className="text-2xl font-bold text-accent">
                        59€<span className="text-base font-semibold">/mois</span>
                      </p>
                      <p className="text-xs text-muted mt-1.5">Maintenance<br />Sérénité</p>
                    </div>
                  </div>
                  <div className="border-t border-accent/20 pt-4 text-center">
                    <p className="text-xs text-muted mb-2">Soit au total</p>
                    <p className="font-bold text-foreground leading-tight">
                      <span className={quote.plan === "sur-mesure" ? "text-2xl" : "text-3xl"}>{quote.price}</span>
                      <span className="text-accent text-2xl mx-2">+</span>
                      <span className="text-3xl">59€</span>
                      <span className="text-accent text-xl font-semibold">/mois</span>
                    </p>
                    <p className="text-xs text-muted/70 mt-2">Maintenance résiliable à tout moment · sans engagement</p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => downloadPDF(false)}
                disabled={pdfLoading}
                className="inline-flex w-full items-center justify-center gap-2 bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download size={16} />
                {pdfLoading ? "Génération du PDF…" : "Télécharger mon récapitulatif PDF"}
              </button>
              {pdfError && (
                <p role="alert" className="text-sm text-red-500" aria-live="assertive">
                  Le PDF n&apos;a pas pu être généré. Réessayez dans un instant.
                </p>
              )}

              {/* Contact form */}
              <div className="card-border rounded-2xl p-6 bg-black/[0.03] dark:bg-white/[0.02]">
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-6">Démarrer ce projet</p>

                {formStatus === "success" || formStatus === "partial" || formStatus === "error" || formStatus === "unknown" ? (
                  <div className="text-center py-6" role="status" aria-live="polite">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${formStatus === "success" || formStatus === "partial" ? "bg-accent/10" : "bg-orange-400/10"}`}>
                      {formStatus === "success" || formStatus === "partial" ? <Check size={22} className="text-accent" /> : <X size={22} className="text-orange-400" />}
                    </div>
                    {formStatus === "success" ? (
                      <>
                        <p className="text-foreground font-semibold">Message envoyé !</p>
                        <p className="text-muted text-sm mt-1">Je vous réponds sous 48h.</p>
                      </>
                    ) : formStatus === "partial" ? (
                      <>
                        <p className="text-foreground font-semibold">Demande transmise</p>
                        <p className="text-muted text-sm mt-1">Votre demande a été acceptée pour envoi à GregoDev, mais la confirmation par email n&apos;a pas pu être confirmée. Il est inutile de renvoyer votre demande.</p>
                      </>
                    ) : (
                      <>
                        <p className="text-foreground font-semibold">{formStatus === "error" ? "Demande non transmise" : "Envoi non confirmé"}</p>
                        <p className="text-muted text-sm mt-1">
                          {formStatus === "error" ? "L’envoi a été refusé. Vous pouvez réessayer ou écrire directement à " : "Nous ne savons pas si votre demande a été transmise. Pour éviter un doublon, contactez directement "}
                          <a href="mailto:contact@gregodev.com" className="text-accent underline underline-offset-2">contact@gregodev.com</a>.
                        </p>
                      </>
                    )}
                    <div className="mt-5 flex flex-col items-center gap-4">
                      {formStatus === "error" && (
                        <>
                          <button onClick={handleSubmit} className="text-accent text-sm font-semibold underline underline-offset-2">Réessayer l&apos;envoi</button>
                          <button
                            onClick={() => setFormStatus("idle")}
                            className="text-accent text-sm font-semibold underline underline-offset-2"
                          >
                            Modifier ma demande
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => downloadPDF()}
                        disabled={pdfLoading}
                        className="inline-flex items-center gap-2 bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Download size={15} />
                        {pdfLoading ? "Génération…" : "Télécharger mon récapitulatif PDF"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex flex-col gap-1">
                      <input
                        type="text"
                        placeholder="Votre nom"
                        aria-label="Votre nom"
                        aria-invalid={Boolean(touchedFields.name && fieldErrors.name)}
                        aria-describedby={touchedFields.name && fieldErrors.name ? "quote-name-error" : undefined}
                        disabled={formStatus === "loading"}
                        value={formData.name}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFormData((f) => ({ ...f, name: value }));
                          if (touchedFields.name) setFieldErrors((errors) => ({ ...errors, name: validateField("name", value) }));
                        }}
                        onBlur={() => {
                          setTouchedFields((fields) => ({ ...fields, name: true }));
                          setFieldErrors((errors) => ({ ...errors, name: validateField("name", formData.name) }));
                        }}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-transparent text-foreground placeholder:text-muted text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                      />
                      {touchedFields.name && fieldErrors.name && <p id="quote-name-error" aria-live="polite" className="text-red-400 text-xs px-1">{fieldErrors.name}</p>}
                    </div>
                    <input
                      type="email"
                      placeholder="Votre email"
                      aria-label="Votre email"
                      disabled={formStatus === "loading"}
                      value={formData.email}
                      onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-transparent text-foreground placeholder:text-muted text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                    />
                    <input
                      type="text"
                      placeholder="Votre adresse (rue, code postal, ville)"
                      aria-label="Votre adresse (rue, code postal, ville)"
                      disabled={formStatus === "loading"}
                      value={formData.address}
                      onChange={(e) => setFormData((f) => ({ ...f, address: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-transparent text-foreground placeholder:text-muted text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                    />
                    <div className="flex flex-col gap-1">
                      <textarea
                        rows={5}
                        aria-label="Votre message"
                        aria-invalid={Boolean(touchedFields.message && fieldErrors.message)}
                        aria-describedby={touchedFields.message && fieldErrors.message ? "quote-message-error" : undefined}
                        disabled={formStatus === "loading"}
                        value={formData.message}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFormData((f) => ({ ...f, message: value }));
                          if (touchedFields.message) setFieldErrors((errors) => ({ ...errors, message: validateField("message", value) }));
                        }}
                        onBlur={() => {
                          setTouchedFields((fields) => ({ ...fields, message: true }));
                          setFieldErrors((errors) => ({ ...errors, message: validateField("message", formData.message) }));
                        }}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-transparent text-foreground placeholder:text-muted text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all resize-none"
                      />
                      {touchedFields.message && fieldErrors.message && <p id="quote-message-error" aria-live="polite" className="text-red-400 text-xs px-1">{fieldErrors.message}</p>}
                    </div>
                    <div aria-hidden="true" className="sr-only">
                      <label htmlFor="quote-company-website">Ne pas remplir ce champ</label>
                      <input
                        id="quote-company-website"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.companyWebsite}
                        onChange={(e) => setFormData((f) => ({ ...f, companyWebsite: e.target.value }))}
                      />
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.privacyAcknowledged}
                        disabled={formStatus === "loading"}
                        onChange={(e) => setFormData((f) => ({ ...f, privacyAcknowledged: e.target.checked }))}
                        required
                        className="mt-0.5 w-4 h-4 shrink-0 accent-accent cursor-pointer"
                      />
                      <span className="text-xs text-muted leading-relaxed">
                        Je confirme avoir pris connaissance de la{" "}
                        <a
                          href="/confidentialite"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          politique de confidentialité
                        </a>
                      </span>
                    </label>
                    <button
                      type="submit"
                      disabled={formStatus === "loading" || !formData.privacyAcknowledged}
                      className="flex items-center justify-center gap-2 w-full bg-accent text-white font-semibold py-3.5 px-6 rounded-xl shadow-glow hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      {formStatus === "loading" ? "Envoi en cours…" : (
                        <>Envoyer ma demande <ArrowRight size={17} /></>
                      )}
                    </button>
                  </form>
                )}
              </div>

              <button
                onClick={restart}
                disabled={formStatus === "loading"}
                className="flex items-center justify-center gap-2 w-full text-muted hover:text-foreground text-sm transition-colors py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw size={15} />
                Recommencer la simulation
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation — hidden on Options step (auto-advance) */}
        {!isDone && step !== 1 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/[0.06] dark:border-white/[0.06]">
            <button
              onClick={prev}
              disabled={step === 0}
              className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={17} />
              Retour
            </button>
            <button
              onClick={next}
              disabled={!canContinue[step]}
              className="flex items-center gap-1.5 bg-accent text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-glow hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              {step === 2 || (step === 0 && (selectedPack === "maintenance" || selectedPack === "application-web" || selectedPack === "automation"))
                ? selectedPack === "application-web" || selectedPack === "automation"
                  ? "Demander un devis personnalisé"
                  : "Voir l'estimation"
                : "Continuer"}
              <ChevronRight size={17} />
            </button>
          </div>
        )}

        {/* Retour seul sur l'étape Options */}
        {!isDone && step === 1 && (
          <div className="flex items-center mt-8 pt-6 border-t border-black/[0.06] dark:border-white/[0.06]">
            <button
              onClick={prev}
              className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              <ChevronLeft size={17} />
              Retour
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
