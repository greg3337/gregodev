"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const categories = ["Sites web", "Applications web et SaaS"] as const;
type ProjectCategory = (typeof categories)[number];
type ProjectFilter = "Tous les projets" | ProjectCategory;

const projects = [
  {
    category: "Applications web et SaaS",
    title: "Mon Frigo Malin",
    href: "https://monfrigomalin.fr",
    tag: "Projet personnel · application web",
    description:
      "Projet applicatif personnel consacré à la gestion des ingrédients et aux suggestions de recettes. Mon Frigo Malin illustre le développement d’une expérience numérique pensée pour un usage mobile.",
    tech: ["Next.js", "Gemini AI", "PWA", "Tailwind CSS"],
    flagship: true,
  },
  {
    category: "Sites web",
    title: "Boulangerie du Quartier",
    href: "https://boulangerie.gregodev.com",
    tag: "Démonstration fictive · site vitrine",
    description:
      "Exemple fictif de site vitrine pour une boulangerie, imaginé pour présenter des produits et un formulaire de contact. Ce projet de démonstration n’est pas une commande client.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    flagship: false,
  },
  {
    category: "Sites web",
    title: "Nocturne Restaurant",
    href: "https://nocturne-adu6.vercel.app",
    tag: "Démonstration fictive · site de restaurant",
    description:
      "Exemple fictif de page de présentation pour un restaurant, avec une interface de réservation. Ce projet de démonstration n’est pas une commande client.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    flagship: false,
  },
  {
    category: "Sites web",
    title: "Cave & Terroir",
    href: "https://cave-terroir.vercel.app",
    tag: "Démonstration fictive · boutique en ligne",
    description:
      "Exemple fictif de boutique en ligne pour une épicerie fine, présentant des vins, fromages et produits du terroir. Ce projet de démonstration n’est pas une commande client.",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS"],
    flagship: false,
  },
  {
    category: "Sites web",
    title: "Électricité Moreau",
    href: "https://electricien-chi.vercel.app",
    tag: "Démonstration fictive · site vitrine",
    description: "Exemple fictif de site vitrine pour un électricien, avec présentation de services et formulaire de contact. Ce projet de démonstration n’est pas une commande client.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    flagship: false,
  },
];

export default function Projets() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Tous les projets");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="projets" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">
              Projets
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 text-foreground">
              Exemples de projets
            </h2>
            <p className="text-muted mt-4 max-w-2xl mx-auto text-lg">
              Mon Frigo Malin est un projet applicatif personnel. Les quatre sites présentés sont
              des démonstrations fictives, conçues pour illustrer différents formats de site ;
              ils ne correspondent pas à des commandes clients.
            </p>
          </motion.div>

          <div
            className="mb-10 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filtrer les réalisations par catégorie"
          >
            {(["Tous les projets", ...categories] as const).map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                    isActive
                      ? "border-accent bg-accent text-white"
                      : "border-foreground/15 text-muted hover:border-accent/50 hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="space-y-12" aria-live="polite">
            {categories
              .filter((category) => activeFilter === "Tous les projets" || activeFilter === category)
              .map((category) => {
                const categoryProjects = projects.filter(
                  (project) => project.category === category,
                );

                return (
                  <section key={category} aria-labelledby={`projects-${category}`}>
                    <h3
                      id={`projects-${category}`}
                      className="mb-5 text-xl font-semibold text-foreground md:text-2xl"
                    >
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {categoryProjects.map((project) => (
                        <motion.div
                          key={project.title}
                          variants={fadeInUp}
                          whileHover={{ y: -4 }}
                          className={`flex flex-col rounded-2xl p-6 md:p-8 ${
                            project.flagship ? "md:col-span-2" : ""
                          } ${
                            project.flagship
                              ? "border border-accent/40 bg-accent/[0.04]"
                              : "card-border bg-black/[0.03] dark:bg-white/[0.02]"
                          }`}
                        >
                          <div className="mb-4 flex items-start justify-between gap-4">
                            <div>
                              <h4 className="text-xl font-bold text-foreground">
                                {project.title}
                              </h4>
                              <span className={`inline-flex mt-1 rounded-full border px-2.5 py-1 text-xs font-medium ${project.flagship ? "border-accent/30 bg-accent/10 text-accent" : "border-foreground/15 bg-black/[0.03] text-muted dark:bg-white/[0.04]"}`}>
                                {project.tag}
                              </span>
                            </div>
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 shrink-0 text-muted transition-colors hover:text-accent-light"
                              aria-label={`Voir ${project.title}`}
                            >
                              <ExternalLink size={18} />
                            </a>
                          </div>

                          <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-black/10 bg-black/5 px-2.5 py-1 text-xs text-muted dark:border-white/10 dark:bg-white/5"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                );
              })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
