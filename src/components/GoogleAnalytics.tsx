"use client";

import { useEffect, useSyncExternalStore } from "react";

const CONSENT_KEY = "cookie_consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: string]: unknown;
};

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("consent-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("consent-update", callback);
  };
}

function getConsent() {
  return localStorage.getItem(CONSENT_KEY);
}

function removeGoogleAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => /^_ga(?:_|$)/.test(name));
  const hostParts = window.location.hostname.split(".");
  const domains = [window.location.hostname];
  if (hostParts.length > 2) domains.push(`.${hostParts.slice(-2).join(".")}`);

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}; SameSite=Lax`;
    }
  }
}

export default function GoogleAnalytics() {
  const consent = useSyncExternalStore(subscribe, getConsent, () => null);

  useEffect(() => {
    if (!GA_ID || !GA_ID_PATTERN.test(GA_ID)) return;

    const analyticsWindow = window as unknown as AnalyticsWindow;
    const enabled = consent === "accepted";
    analyticsWindow[`ga-disable-${GA_ID}`] = !enabled;

    if (!enabled) {
      analyticsWindow.gtag?.("consent", "update", { analytics_storage: "denied" });
      removeGoogleAnalyticsCookies();
      return;
    }

    analyticsWindow.dataLayer ??= [];
    analyticsWindow.gtag ??= (...args: unknown[]) => analyticsWindow.dataLayer?.push(args);
    analyticsWindow.gtag("js", new Date());
    analyticsWindow.gtag("consent", "update", { analytics_storage: "granted" });
    analyticsWindow.gtag("config", GA_ID, { anonymize_ip: true });

    const handleConversion = (event: Event) => {
      const detail = (event as CustomEvent<{ eventName: string; params?: Record<string, string | boolean> }>).detail;
      if (detail?.eventName === "generate_lead" || detail?.eventName === "quote_pdf_download") {
        analyticsWindow.gtag?.("event", detail.eventName, detail.params ?? {});
      }
    };
    window.addEventListener("gregodev-conversion", handleConversion);

    if (!document.querySelector("script[data-ga4-loader]")) {
      const script = document.createElement("script");
      script.async = true;
      script.dataset.ga4Loader = "true";
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
      document.head.appendChild(script);
    }

    return () => window.removeEventListener("gregodev-conversion", handleConversion);
  }, [consent]);

  return null;
}
