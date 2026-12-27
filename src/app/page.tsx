import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Tarifs from "@/components/Tarifs";
import Projets from "@/components/Projets";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.gregodev.com" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "GregoDev",
  url: "https://www.gregodev.com",
  description: "Basé à Bordeaux, GregoDev crée des sites internet, applications web et SaaS, outils internes et automatisations IA. Interventions en Gironde et accompagnement à distance.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bordeaux",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "City", name: "Bordeaux" },
    { "@type": "AdministrativeArea", name: "Gironde" },
    { "@type": "Country", name: "France" },
  ],
  serviceType: [
    "Création et refonte de sites internet",
    "Développement d'applications web et SaaS",
    "Création d'outils internes et de gestion",
    "Automatisation et intégration de l'intelligence artificielle",
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <Hero />
      <Services />
      <Tarifs />
      <Projets />
      <Blog />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
