"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Check, Shield } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { EXTERNAL_COSTS_NOTE, MAINTENANCE_ADDITIONAL, MAINTENANCE_HOSTING, MAINTENANCE_INCLUDED } from "@/lib/maintenance";

const MotionLink = motion.create(Link);

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "490 €",
    period: null,
    description: "Idéal pour lancer votre présence en ligne",
    subtitle: null,
    badge: null,
    features: [
      "Site vitrine de 1 à 3 pages (landing page possible dans cette limite)",
      "Design responsive",
      "SEO de base",
      "Formulaire de contact",
      "Mise en ligne incluse",
    ],
    featuresNote: "Délai indicatif : 7 jours ouvrés. Délai définitif confirmé dans le devis après cadrage et réception des éléments nécessaires.",
    cta: "Choisir Starter",
    href: "/devis?pack=starter",
    highlighted: false,
  },
  {
    id: "vitrine-pro",
    name: "Vitrine Pro",
    price: "1 500 €",
    period: null,
    description: "Le site qui convertit vos visiteurs en clients",
    subtitle: null,
    badge: "Le plus populaire",
    features: [
      "Site vitrine de 5 à 8 pages",
      "Design responsive et animations",
      "SEO avancé",
      "Formulaire de contact avancé",
      "Google Analytics",
      "Blog et articles",
      "Mise en ligne",
    ],
    featuresNote: "Délai indicatif : 2 à 3 semaines. Nombre d'articles, rédaction et intégration définis dans le périmètre du projet. Le délai définitif est confirmé dans le devis après cadrage et réception des éléments nécessaires.",
    cta: "Choisir Vitrine Pro",
    href: "/devis?pack=vitrine-pro",
    highlighted: true,
  },
  {
    id: "sur-mesure",
    name: "Sur-mesure",
    price: "À partir de 2 000 €",
    period: null,
    description: "Applications web, SaaS et outils internes",
    subtitle:
      "Tarif de départ pour un MVP fonctionnel ou un outil interne ciblé. Devis personnalisé selon le périmètre.",
    badge: null,
    features: [
      "Application web, SaaS ou outil interne",
      "Authentification",
      "Base de données et API",
      "Paiement en ligne",
      "Intégrations IA",
      "Dashboard",
      "Support technique de 3 mois",
    ],
    featuresNote: "Fonctionnalités définies selon le projet et le devis accepté. Délai indicatif : généralement 4 à 8 semaines ; délai définitif confirmé dans le devis après cadrage et réception des éléments nécessaires.",
    cta: "Devis gratuit et sans engagement",
    href: "/devis?pack=sur-mesure",
    highlighted: false,
  },
  {
    id: "maintenance",
    name: 'Maintenance "Sérénité"',
    price: "59 €",
    period: "/mois",
    description: "Votre site entre de bonnes mains, en continu.",
    subtitle: null,
    badge: "Sans engagement",
    features: [
      MAINTENANCE_HOSTING,
      "Mises à jour de sécurité mensuelles",
      MAINTENANCE_INCLUDED,
      MAINTENANCE_ADDITIONAL,
      "Support prioritaire avec réponse sous 48 heures ouvrées",
      "Rapport mensuel d'activité",
    ],
    featuresNote: "Résiliation à tout moment · Facturation mensuelle",
    cta: "Souscrire à la maintenance",
    href: "/devis?pack=maintenance",
    highlighted: false,
  },
];

export default function Tarifs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="tarifs" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">
              Nos offres
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 text-foreground">
              Tarifs et prestations
            </h2>
            <p className="text-muted mt-4 max-w-2xl mx-auto text-lg">
              Des solutions adaptées à vos besoins et à votre budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  plan.highlighted
                    ? "border border-accent/50 shadow-glow bg-accent/5 md:scale-[1.02]"
                    : "card-border bg-black/[0.03] dark:bg-white/[0.02]"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                    {plan.badge}
                  </span>
                )}

                {plan.id === "maintenance" && (
                  <div className="mb-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10">
                      <Shield size={20} className="text-accent" />
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-foreground font-bold text-xl">{plan.name}</h3>
                  <div className="flex items-baseline gap-0.5 mt-2">
                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                    {plan.period && (
                      <span className="text-muted text-sm">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-muted text-sm mt-2 leading-snug">{plan.description}</p>
                  {plan.subtitle && (
                    <p className="text-muted/70 text-xs mt-2 leading-relaxed italic">
                      {plan.subtitle}
                    </p>
                  )}
                </div>

                <ul className="flex flex-col gap-3 mb-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted">
                      <Check size={16} className="text-accent shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {plan.featuresNote && (
                  <p className="text-xs text-muted/60 italic mb-5">{plan.featuresNote}</p>
                )}
                <p className="text-xs text-muted/70 mb-5">{EXTERNAL_COSTS_NOTE}</p>

                <MotionLink
                  href={plan.href}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full py-3 px-6 rounded-xl text-sm font-semibold text-center transition-all duration-200 block ${
                    plan.highlighted
                      ? "bg-accent text-white shadow-glow hover:bg-accent/90"
                      : plan.id === "maintenance"
                        ? "bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20"
                        : "border border-accent/30 text-accent hover:bg-accent/10"
                  }`}
                >
                  {plan.cta}
                </MotionLink>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted">
            TVA non applicable, article 293 B du CGI, sous réserve de l’éligibilité effective de l’activité.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
