import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DevisSimulator from "@/components/DevisSimulator";

export const metadata: Metadata = {
  title: "Simulateur de devis web, applications et automatisation",
  description:
    "Présentez votre projet de site web, d’application web ou SaaS, ou d’automatisation et d’intégration IA. GregoDev étudie chaque besoin et propose un devis personnalisé.",
  keywords: [
    "simulateur devis site web",
    "devis site vitrine Bordeaux",
    "tarif développeur freelance Bordeaux",
    "prix site internet Bordeaux",
    "devis application web Bordeaux",
    "estimation projet web",
  ],
  alternates: { canonical: "https://www.gregodev.com/devis" },
  openGraph: {
    title: "Simulateur de devis web, applications et automatisation · GregoDev",
    description: "Présentez votre projet de site web, d’application web ou SaaS, ou d’automatisation et d’intégration IA. GregoDev étudie chaque besoin et propose un devis personnalisé.",
    url: "https://www.gregodev.com/devis",
    siteName: "GregoDev",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simulateur de devis web, applications et automatisation · GregoDev",
    description: "Présentez votre projet de site web, d’application web ou SaaS, ou d’automatisation et d’intégration IA. GregoDev étudie chaque besoin et propose un devis personnalisé.",
    images: ["/og-image.png"],
  },
};

export default function DevisPage() {
  return (
    <>
      <Navbar />
      <Suspense>
        <DevisSimulator />
      </Suspense>
      <Footer />
    </>
  );
}
