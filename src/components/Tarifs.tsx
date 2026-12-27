"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Check, Shield, Layers, Cpu } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { EXTERNAL_COSTS_NOTE, MAINTENANCE_ADDITIONAL, MAINTENANCE_BACKUPS, MAINTENANCE_COMPATIBILITY, MAINTENANCE_CRITICAL_SUPPORT, MAINTENANCE_HOSTING, MAINTENANCE_INCLUDED, MAINTENANCE_RESPONSE } from "@/lib/maintenance";

const MotionLink = motion.create(Link);

const websitePlans = [
  {
    id: "starter",
    name: "Starter",
    price: "490 €",
    description: "Idéal pour lancer votre présence en ligne",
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
    description: "Le site qui convertit vos visiteurs en clients",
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
    name: "Site web sur-mesure",
    price: "À partir de 2 000 €",
    description: "Création ou refonte d’un site web uniquement ; les applications web et SaaS relèvent d’une prestation distincte.",
    badge: null,
    features: [
      "Création ou refonte de site web avec un périmètre défini ensemble",
      "Design responsive",
      "Optimisation technique et référencement adaptés au projet",
      "Fonctionnalités précisées dans le devis accepté",
    ],
    featuresNote: "Délai indicatif : généralement 4 à 8 semaines. Délai définitif confirmé dans le devis après cadrage et réception des éléments nécessaires.",
    cta: "Demander un devis",
    href: "/devis?pack=sur-mesure",
    highlighted: false,
  },
];

const customServices = [
  {
    icon: Layers,
    title: "Applications web et SaaS",
    description: "Développement sur mesure selon le besoin et le périmètre de votre projet.",
    price: "À partir de 2 500 €",
    priceDetails: "Le tarif définitif dépend des fonctionnalités, de la complexité, des intégrations et du périmètre. Les projets complexes font l’objet d’un devis personnalisé après étude.",
    examples: [
      "Plateformes web et applications avec comptes utilisateurs",
      "Espaces clients et tableaux de bord",
      "Outils de gestion personnalisés",
    ],
    href: "/devis?type=application",
  },
  {
    icon: Cpu,
    title: "Automatisation et intégration IA",
    description: "Automatisations et intégrations conçues autour de vos processus pour réduire les tâches manuelles, faire gagner du temps aux équipes et faciliter la circulation des informations entre vos outils.",
    price: "À partir de 900 €",
    priceDetails: "Prix d’appel : 900 €. Le tarif final dépend de la complexité, du nombre d’intégrations et du périmètre du projet.",
    examples: [
      "Automatisation de tâches répétitives et du traitement de formulaires ou de données",
      "Workflows entre outils professionnels, avec connexion de services et d’API",
      "Intégration de fonctionnalités IA dans les processus métier",
      "Solutions adaptées aux besoins spécifiques de l’entreprise",
    ],
    href: "/devis?type=automation",
  },
];

const maintenancePlan = {
  name: 'Maintenance "Sérénité"',
  price: "59 €",
  features: [
    MAINTENANCE_HOSTING,
    "Mises à jour de sécurité mensuelles",
    MAINTENANCE_ADDITIONAL,
    MAINTENANCE_CRITICAL_SUPPORT,
    "Rapport mensuel d'activité",
  ],
};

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
              Les offres de création de sites web sont distinctes des prestations d’applications web et SaaS et d’automatisation IA. Chacune possède son propre tarif de référence ; le devis est établi selon le périmètre du projet.
            </p>
          </motion.div>

          <motion.section variants={fadeInUp} aria-labelledby="website-pricing-title">
            <div className="mb-6">
              <h3 id="website-pricing-title" className="text-2xl font-bold text-foreground">Création de sites web</h3>
              <p className="text-muted mt-2">Création ou refonte de sites vitrines professionnels.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {websitePlans.map((plan) => (
                <motion.article
                  key={plan.id}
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
                  <div className="mb-6">
                    <h4 className="text-foreground font-bold text-xl">{plan.name}</h4>
                    <div className="text-3xl font-bold text-foreground mt-2">{plan.price}</div>
                    <p className="text-muted text-sm mt-2 leading-relaxed">{plan.description}</p>
                  </div>
                  <ul className="flex flex-col gap-3 mb-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                        <Check size={16} className="text-accent shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted/70 italic mb-3">{plan.featuresNote}</p>
                  <p className="text-xs text-muted/70 mb-5">{EXTERNAL_COSTS_NOTE}</p>
                  <MotionLink
                    href={plan.href}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-3 px-6 rounded-xl text-sm font-semibold text-center transition-all duration-200 block ${
                      plan.highlighted
                        ? "bg-accent text-white shadow-glow hover:bg-accent/90"
                        : "border border-accent/30 text-accent hover:bg-accent/10"
                    }`}
                  >
                    {plan.cta}
                  </MotionLink>
                </motion.article>
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mt-16" aria-labelledby="custom-pricing-title">
            <div className="mb-6">
              <h3 id="custom-pricing-title" className="text-2xl font-bold text-foreground">Applications et automatisations</h3>
              <p className="text-muted mt-2">Prestations indépendantes des offres de création de sites web. Les projets complexes font l&apos;objet d&apos;un devis personnalisé après étude.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {customServices.map((service) => {
                const Icon = service.icon;
                return (
                  <motion.article key={service.title} whileHover={{ y: -4 }} className="card-border rounded-2xl p-8 bg-black/[0.03] dark:bg-white/[0.02]">
                    <div className="flex items-start gap-4">
                      <span className="rounded-xl bg-accent/10 p-3 shrink-0">
                        <Icon size={22} className="text-accent" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="text-foreground font-bold text-xl">{service.title}</h4>
                        <p className="text-muted text-sm mt-2 leading-relaxed">{service.description}</p>
                        <p className="mt-4 text-xl font-bold text-foreground">{service.price}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{service.priceDetails}</p>
                      </div>
                    </div>
                    <ul className="mt-5 flex flex-col gap-2 text-sm text-muted leading-relaxed">
                      {service.examples.map((example) => <li key={example}>• {example}</li>)}
                    </ul>
                    <p className="text-foreground text-sm font-medium mt-5">Étude et devis personnalisé, sans forfait prédéfini.</p>
                    <MotionLink
                      href={service.href}
                      whileTap={{ scale: 0.97 }}
                      className="mt-5 inline-flex items-center justify-center w-full py-3 px-6 rounded-xl text-sm font-semibold border border-accent/30 text-accent hover:bg-accent/10 transition-all duration-200"
                    >
                      Demander un devis personnalisé
                    </MotionLink>
                  </motion.article>
                );
              })}
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mt-16" aria-labelledby="maintenance-title">
            <div className="card-border rounded-2xl p-8 bg-black/[0.03] dark:bg-white/[0.02] md:flex md:items-start md:justify-between md:gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10">
                    <Shield size={20} className="text-accent" aria-hidden="true" />
                  </span>
                  <h3 id="maintenance-title" className="text-foreground font-bold text-xl">{maintenancePlan.name}</h3>
                </div>
                <p className="text-3xl font-bold text-foreground mt-4">{maintenancePlan.price}<span className="text-muted text-sm font-normal">/mois</span></p>
                <ul className="mt-5 grid sm:grid-cols-2 gap-3">
                  {maintenancePlan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                      <Check size={16} className="text-accent shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/10">
                  <p className="text-xs font-semibold text-muted mb-2">À savoir</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {[MAINTENANCE_BACKUPS, MAINTENANCE_INCLUDED, MAINTENANCE_COMPATIBILITY, MAINTENANCE_RESPONSE].map((disclosure) => (
                      <li key={disclosure} className="text-xs leading-relaxed text-muted">{disclosure}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-muted mt-4">Cette offre est proposée séparément et n&apos;est pas automatiquement applicable à chaque projet.</p>
              </div>
              <MotionLink
                href="/devis?pack=maintenance"
                whileTap={{ scale: 0.97 }}
                className="mt-6 md:mt-0 inline-flex items-center justify-center shrink-0 py-3 px-6 rounded-xl text-sm font-semibold bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all duration-200"
              >
                En savoir plus
              </MotionLink>
            </div>
          </motion.section>

          <p className="mt-8 text-center text-sm text-muted">
            TVA non applicable, article 293 B du CGI, sous réserve de l’éligibilité effective de l’activité.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
