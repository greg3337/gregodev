import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Providers from "@/components/Providers";
import CookieBanner from "@/components/CookieBanner";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ScrollToTop from "@/components/ScrollToTop";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: {
    default: "GregoDev — Développement web et IA à Bordeaux",
    template: "%s · GregoDev",
  },
  description:
    "Développeur web freelance à Bordeaux : sites internet, applications SaaS, outils internes et automatisations IA pour toutes les organisations, en France et ailleurs.",
  keywords: [
    "développeur freelance Bordeaux",
    "création site web Bordeaux",
    "site vitrine Bordeaux",
    "développeur web Bordeaux",
    "freelance web Bordeaux",
    "application web Bordeaux",
    "développeur Next.js Bordeaux",
    "SaaS Bordeaux",
    "création site internet France",
    "développement application web SaaS",
    "outils internes sur mesure",
    "automatisation intelligence artificielle",
    "GregoDev",
  ],
  authors: [{ name: "Grégoire Pelizzardi", url: "https://www.gregodev.com" }],
  creator: "Grégoire Pelizzardi",
  metadataBase: new URL("https://www.gregodev.com"),
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "GregoDev — Développement web et IA à Bordeaux",
    description:
      "Développeur web freelance à Bordeaux : sites internet, applications SaaS, outils internes et automatisations IA pour toutes les organisations, en France et ailleurs.",
    url: "https://www.gregodev.com",
    siteName: "GregoDev",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GregoDev - Développement web et IA à Bordeaux",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GregoDev — Développement web et IA à Bordeaux",
    description:
      "Développeur web freelance à Bordeaux : sites internet, applications SaaS, outils internes et automatisations IA pour toutes les organisations, en France et ailleurs.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-background text-foreground antialiased">
        <Providers>
          <PageTransition>{children}</PageTransition>
          <ScrollToTop />
          <CookieBanner />
          <GoogleAnalytics />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
