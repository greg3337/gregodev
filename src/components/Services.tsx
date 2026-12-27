"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Monitor, Layers, Cpu } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const services = [
  {
    icon: Monitor,
    title: "Création et refonte de sites web",
    description: "Des sites professionnels conçus pour présenter votre activité, avec une interface adaptée aux mobiles et aux ordinateurs.",
    price: "Offres à partir de 490 €",
    priceDetails: "Starter : 490 € · Vitrine Pro : 1 500 € · site web sur mesure : à partir de 2 000 €.",
    features: [
      "Sites vitrines professionnels",
      "Refonte de sites existants",
      "Interfaces responsive",
      "Optimisation technique et référencement",
    ],
    href: "/devis?type=website",
    cta: "Demander un devis pour mon site",
  },
  {
    icon: Layers,
    title: "Applications web et SaaS",
    description: "Des applications et outils numériques développés sur mesure, selon le périmètre défini avec vous.",
    price: "À partir de 2 500 €",
    priceDetails: "Le tarif définitif dépend des fonctionnalités, de la complexité, des intégrations et du périmètre. Les projets complexes font l’objet d’un devis personnalisé après étude.",
    features: [
      "Applications personnalisées et espaces clients",
      "Tableaux de bord et outils de gestion",
      "Authentification, comptes, bases de données et API",
      "Intégrations de paiements et services externes",
      "Fonctionnalités métier spécifiques",
    ],
    href: "/devis?type=application",
    cta: "Demander un devis pour mon application",
  },
  {
    icon: Cpu,
    title: "Automatisation et intégration IA",
    description: "J’analyse vos tâches répétitives et vos échanges de données pour concevoir des automatisations adaptées à vos processus. L’objectif : réduire les opérations manuelles, faire gagner du temps aux équipes et fluidifier la circulation des informations entre vos outils.",
    price: "À partir de 900 €",
    priceDetails: "Prix d’appel : 900 €. Le tarif final dépend de la complexité, du nombre d’intégrations et du périmètre du projet.",
    features: [
      "Automatisation des tâches répétitives et du traitement de formulaires ou de données",
      "Création de workflows entre vos outils professionnels",
      "Connexion de services et d’API",
      "Intégration de fonctionnalités IA dans vos processus métier",
      "Solutions conçues selon les besoins spécifiques de votre entreprise",
    ],
    href: "/devis?type=automation",
    cta: "Demander un devis pour mon automatisation IA",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">
              Ce que je fais
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 text-foreground">
              Services
            </h2>
            <p className="text-muted mt-4 max-w-2xl mx-auto text-lg">
              Trois prestations distinctes : sites web, applications web et SaaS, et automatisation ou intégration IA.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  className="card-border rounded-2xl p-6 bg-black/[0.03] dark:bg-white/[0.02] flex flex-col"
                >
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-accent/10 p-3 shrink-0">
                      <Icon size={22} className="text-accent" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-semibold text-lg">
                        {service.title}
                      </h3>
                      <p className="text-muted text-sm mt-2 leading-relaxed">
                        {service.description}
                      </p>
                      <p className="text-foreground text-sm font-semibold mt-4">{service.price}</p>
                      <p className="text-muted text-xs mt-1 leading-relaxed">{service.priceDetails}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-col gap-2 text-sm text-muted leading-relaxed">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="text-accent" aria-hidden="true">·</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center text-sm font-semibold text-accent hover:text-accent-light transition-colors"
                  >
                    {service.cta}
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
