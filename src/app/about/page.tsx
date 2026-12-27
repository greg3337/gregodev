import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ExternalLink, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos — Grégoire Pelizzardi",
  description:
    "Grégoire Pelizzardi conçoit à Bordeaux des sites web professionnels, des applications web et SaaS sur mesure et des solutions d’automatisation et d’intégration IA.",
  keywords: [
    "développeur freelance Bordeaux",
    "Grégoire Pelizzardi",
    "GregoDev",
    "parcours développeur autodidacte",
    "Next.js TypeScript Bordeaux",
  ],
  alternates: { canonical: "https://www.gregodev.com/about" },
  openGraph: {
    title: "À propos — Grégoire Pelizzardi | GregoDev à Bordeaux",
    description:
      "Basé à Bordeaux, je conçois des sites web professionnels, des applications web et SaaS sur mesure et des solutions d’automatisation et d’intégration IA.",
    url: "https://www.gregodev.com/about",
    type: "profile",
    siteName: "GregoDev",
    images: [{ url: "https://www.gregodev.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos — Grégoire Pelizzardi | GregoDev à Bordeaux",
    description: "Basé à Bordeaux, je conçois des sites web professionnels, des applications web et SaaS sur mesure et des solutions d’automatisation et d’intégration IA.",
    images: ["/og-image.png"],
  },
};

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Vercel",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="mb-12">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">
              À propos
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mt-2 leading-tight">
              Qui suis-je ?
            </h1>
            <div className="flex items-center gap-2 mt-4 text-muted text-sm">
              <MapPin size={14} className="text-accent shrink-0" />
              Bordeaux, France · Freelance
            </div>
          </div>

          {/* Story */}
          <div className="space-y-6 text-foreground/80 leading-[1.85] text-base">
            <p>
              Je m&apos;appelle Grégoire, j&apos;ai 32 ans et je suis développeur freelance basé à
              Bordeaux. Mon parcours n&apos;est pas celui d&apos;un ingénieur sorti d&apos;école —
              j&apos;ai été préparateur automobile, puis commercial, avant de tout plaquer pour
              apprendre à coder.
            </p>
            <p>
              C&apos;est en autodidacte que j&apos;ai découvert le développement web, complété par
              des formations pour structurer mes compétences. Ce que j&apos;aimais dans mes anciens
              métiers — le soin du détail en préparation auto, le contact client en commerce — je le
              retrouve aujourd&apos;hui dans mon travail de dev freelance.
            </p>
            <p>
              GREGODEV est mon activité indépendante : je suis votre interlocuteur direct, du
              premier échange à la livraison. J&apos;accompagne les indépendants, entreprises,
              associations et organisations dans trois domaines distincts : création ou refonte
              de sites web, développement d&apos;applications web et SaaS, et automatisation ou
              intégration de solutions IA. Chaque prestation est cadrée selon le besoin et le
              périmètre convenu.
            </p>
          </div>

          {/* Stack */}
          <div className="mt-12">
            <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-2">
              Technologies utilisées selon le projet
            </p>
            <p className="text-muted text-sm leading-relaxed mb-4">
              Ces outils servent à concevoir des interfaces web, développer les fonctionnalités
              et déployer les projets. Le choix dépend du besoin et du périmètre convenu.
            </p>
            <div className="flex flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-accent/10 text-accent text-sm font-semibold px-3.5 py-1.5 rounded-full border border-accent/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Accompagnement */}
          <section className="mt-14 scroll-mt-24" aria-labelledby="project-process">
            <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-2">
              Un cadre clair, étape par étape
            </p>
            <h2 id="project-process" className="scroll-mt-24 text-2xl font-bold text-foreground mb-3">
              Comment se déroule un projet ?
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Le devis personnalisé est gratuit et sans engagement. Le périmètre, le prix et les
              modalités sont précisés dans le devis accepté avant le démarrage.
            </p>
            <ol className="space-y-4 border-l border-accent/25 pl-5">
              {[
                ["Comprendre le besoin", "Échange sur votre activité, vos objectifs et vos utilisateurs."],
                ["Définir le périmètre", "Clarification des fonctionnalités, contenus et livrables attendus."],
                ["Proposer un devis", "Présentation du périmètre, du tarif et du délai indicatif pour validation."],
                ["Concevoir et développer", "Réalisation du projet selon les éléments validés au devis."],
                ["Présenter en préproduction", "Mise à disposition d’une version à vérifier avant la livraison finale."],
                ["Vérifier et corriger", "Contrôle du projet et correction des anomalies signalées relevant du périmètre convenu."],
                ["Livrer le projet", "Remise des livrables prévus au devis ; la mise en ligne est réalisée selon les modalités convenues."],
              ].map(([title, description], index) => (
                <li key={title} className="relative">
                  <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                  <p className="font-semibold text-foreground">{index + 1}. {title}</p>
                  <p className="text-muted text-sm leading-relaxed">{description}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Projet perso */}
          <div className="mt-12">
            <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-4">
              Projet perso
            </p>
            <a
              href="https://monfrigomalin.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="group card-border rounded-2xl p-6 bg-black/[0.03] dark:bg-white/[0.02] flex items-start justify-between gap-4 block"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-foreground font-bold text-lg">Mon Frigo Malin</span>
                  <ExternalLink
                    size={15}
                    className="text-muted group-hover:text-accent transition-colors"
                  />
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  Projet applicatif personnel consacré à la gestion des ingrédients et aux
                  suggestions de recettes, conçu pour un usage mobile.
                </p>
                <span className="inline-block mt-3 text-xs text-accent font-medium">
                  monfrigomalin.fr →
                </span>
              </div>
            </a>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 rounded-2xl bg-accent/5 border border-accent/20 text-center">
            <h2 className="text-xl font-bold text-foreground mb-3">
              Un projet en tête ?
            </h2>
            <p className="text-muted mb-6 max-w-md mx-auto">
              Estimez votre projet en 2 minutes. Le devis personnalisé est gratuit et sans engagement.
            </p>
            <a
              href="/devis"
              className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-xl shadow-glow hover:bg-accent/90 transition-all duration-200"
            >
              Devis gratuit et sans engagement
            </a>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
