"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { EXTERNAL_COSTS_NOTE, MAINTENANCE_HOSTING, MAINTENANCE_SUPPORT } from "@/lib/maintenance";

const faqs = [
  {
    q: "Combien de temps pour livrer un site ?",
    a: "À titre indicatif, comptez 7 jours ouvrés pour Starter, 2 à 3 semaines pour Vitrine Pro et généralement 4 à 8 semaines pour un site web sur mesure. Ces délais ne sont pas garantis : le délai définitif est confirmé dans le devis après cadrage du projet et réception des éléments nécessaires.",
  },
  {
    q: "Quelles sont les étapes d’un projet ?",
    a: "Nous commençons par comprendre votre besoin, puis définissons le périmètre et vous transmettons un devis personnalisé gratuit et sans engagement. Après validation du devis, le projet est conçu et développé, puis présenté en préproduction pour vérification. Les corrections portent sur les anomalies signalées relevant du périmètre convenu. La livraison finale et la mise en ligne suivent les modalités précisées dans le devis.",
  },
  {
    q: "Que comprend l'offre Starter ?",
    a: `Starter à 490 € comprend un site vitrine de 1 à 3 pages (une landing page est possible dans cette limite), un design responsive, le SEO de base, un formulaire de contact et la mise en ligne. ${EXTERNAL_COSTS_NOTE}`,
  },
  {
    q: "Que comprend l'offre Vitrine Pro ?",
    a: `Elle comprend un site vitrine de 5 à 8 pages, un design responsive avec animations, le SEO avancé, un formulaire de contact avancé, Google Analytics, ainsi qu'un blog et des articles. Le nombre d'articles, leur rédaction et leur intégration sont définis dans le périmètre du projet. ${EXTERNAL_COSTS_NOTE}`,
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Pour toute prestation ponctuelle, y compris les projets d’application et d’automatisation, 30 % d'acompte sont dus à la commande. Le solde de 70 % est dû après la vérification en préproduction et la correction des anomalies signalées qui relèvent du périmètre convenu, avant la remise des livrables finaux et la mise en ligne.",
  },
  {
    q: "Que comprend l’offre de site web sur mesure ?",
    a: `À partir de 2 000 €, ce tarif concerne uniquement la création ou la refonte d’un site web, avec un périmètre défini selon le projet. Les applications web et SaaS sont des prestations distinctes, à partir de 2 500 €. Les fonctionnalités, le délai indicatif (généralement 4 à 8 semaines) et les modalités sont précisés dans le devis. ${EXTERNAL_COSTS_NOTE}`,
  },
  {
    q: "Quelle différence entre un site web et une application web ou SaaS ?",
    a: "Un site web présente principalement une activité, une offre ou des informations. Une application web propose des usages interactifs, par exemple des comptes utilisateurs, un espace client ou des outils de gestion. Un SaaS est une application accessible en ligne comme un service ; son périmètre est défini projet par projet.",
  },
  {
    q: "Quel est le tarif d’une application web ou SaaS ?",
    a: "Les projets d’application web et SaaS démarrent à partir de 2 500 €. Le tarif définitif dépend des fonctionnalités, de la complexité, des intégrations et du périmètre. Les projets plus importants font l’objet d’un devis personnalisé après étude.",
  },
  {
    q: "Quel est le tarif d’une automatisation ou d’une intégration IA ?",
    a: "Les projets d’automatisation et d’intégration IA démarrent à partir de 900 €. Le tarif final dépend de la complexité, du nombre d’intégrations et du périmètre du projet. Un devis personnalisé est établi après étude du besoin.",
  },
  {
    q: "Comment demander un devis pour une application ou une automatisation ?",
    a: "Présentez votre besoin, vos utilisateurs et les outils ou processus concernés dans le simulateur. Chaque projet est étudié selon son périmètre ; le devis personnalisé est gratuit et sans engagement.",
  },
  {
    q: "Quelle différence entre utiliser Lovable soi-même et confier son projet à GregoDev ?",
    a: "Des outils comme Lovable permettent de créer soi-même une application assistée par IA. Avec GregoDev, vous êtes accompagné pour l’analyse et le cadrage du besoin, la conception, le développement et la personnalisation, les intégrations nécessaires, les tests et corrections, puis la livraison d’une solution adaptée au projet. Vous déléguez les étapes techniques sans avoir à maîtriser vous-même les outils, et pouvez consacrer votre temps à votre activité.",
  },
  {
    q: "Quels projets d’automatisation et d’intégration IA sont possibles ?",
    a: "Selon vos besoins, la prestation peut automatiser des tâches répétitives ou le traitement de formulaires et de données, créer des workflows entre vos outils professionnels, connecter des services et des API, ou intégrer des fonctionnalités IA à vos processus métier. L’objectif est de réduire les opérations manuelles, de faire gagner du temps aux équipes et de faciliter la circulation des informations. Le périmètre est défini après étude.",
  },
  {
    q: "Que comprend la Maintenance Sérénité ?",
    a: `Pour 59 €/mois, sans engagement : ${MAINTENANCE_HOSTING}, mises à jour de sécurité mensuelles, une heure de modifications mineures par mois, ${MAINTENANCE_SUPPORT}, ainsi qu'un rapport mensuel d'activité. Les interventions supplémentaires font l'objet d'un devis complémentaire.`,

  },
  {
    q: "Vous travaillez hors Bordeaux ?",
    a: "Oui, je travaille à distance depuis Bordeaux, en France et à l'international. Nous collaborons par visio et messagerie, où que vous soyez.",
  },
  {
    q: "Est-ce que je garde la propriété de mon site ?",
    a: `Les modalités de remise du code et de gestion du domaine et de l'hébergement sont précisées dans le devis. ${EXTERNAL_COSTS_NOTE}`,
  },
  {
    q: "Quelle différence avec une agence web ?",
    a: "Interlocuteur unique du brief à la livraison, réactivité maximale, pas de frais de structure. Vous parlez directement au développeur qui code votre site, pas à un commercial.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex((prev) => (prev === i ? null : i));
  }

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeInUp} className="text-center mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 text-foreground">Questions fréquentes</h2>
            <p className="text-muted mt-4 text-lg">Tout ce que vous voulez savoir avant de vous lancer.</p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div
                  className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                    openIndex === i
                      ? "border-accent/40 bg-accent/[0.04]"
                      : "card-border bg-black/[0.03] dark:bg-white/[0.02] hover:border-accent/20"
                  }`}
                >
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={openIndex === i}
                  >
                    <span className={`font-semibold text-base leading-snug transition-colors ${openIndex === i ? "text-accent" : "text-foreground"}`}>
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: openIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="shrink-0"
                    >
                      <ChevronDown size={18} className={openIndex === i ? "text-accent" : "text-muted"} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === i && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="px-6 pb-5 text-muted text-sm leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
