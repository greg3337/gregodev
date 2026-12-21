"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const CONSENT_KEY = "cookie_consent";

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

export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, getConsent, () => null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const visible = consent === null || settingsOpen;

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener("cookie-settings-open", openSettings);
    return () => window.removeEventListener("cookie-settings-open", openSettings);
  }, []);

  function saveChoice(choice: "accepted" | "refused") {
    localStorage.setItem(CONSENT_KEY, choice);
    window.dispatchEvent(new Event("consent-update"));
    setSettingsOpen(false);
  }

  function withdrawChoice() {
    localStorage.removeItem(CONSENT_KEY);
    window.dispatchEvent(new Event("consent-update"));
    setSettingsOpen(false);
  }

  return (
    <>
      {consent !== null && !settingsOpen && (
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="fixed bottom-4 right-4 z-40 rounded-full border border-black/15 dark:border-white/20 bg-background px-4 py-2 text-sm font-medium text-foreground shadow-lg transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Préférences cookies
        </button>
      )}
      <AnimatePresence>
        {visible && (
          <motion.section
            role="region"
            aria-label="Préférences des traceurs"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6"
          >
            <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-black/10 bg-background px-5 py-4 shadow-lg dark:border-white/10 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="text-sm leading-relaxed text-muted">
                  Aucun traceur Google Analytics ne sera chargé sans identifiant réel et sans votre accord. Vous pouvez modifier votre choix à tout moment.{" "}
                  <Link
                    href="/confidentialite"
                    className="text-accent underline underline-offset-2 transition-colors hover:text-accent-light"
                  >
                    En savoir plus
                  </Link>
                </p>
                {consent && (
                  <p className="mt-1 text-xs text-muted" aria-live="polite">
                    Choix actuel : {consent === "accepted" ? "accepté" : "refusé"}.
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => saveChoice("refused")}
                  className="rounded-xl border border-black/10 px-4 py-2 text-sm text-muted transition-colors hover:border-black/20 hover:text-foreground dark:border-white/10 dark:hover:border-white/20"
                >
                  Refuser
                </button>
                <button
                  type="button"
                  onClick={() => saveChoice("accepted")}
                  className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                >
                  Accepter
                </button>
                {consent && (
                  <button
                    type="button"
                    onClick={withdrawChoice}
                    className="rounded-xl px-3 py-2 text-sm text-muted underline underline-offset-2 transition-colors hover:text-foreground"
                  >
                    Retirer mon choix
                  </button>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
