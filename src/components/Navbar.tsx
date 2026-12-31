"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useTheme } from "next-themes";

const NAV_ITEMS = [
  { label: "Services", anchor: "services" },
  { label: "À propos", href: "/about" },
  { label: "Tarifs", anchor: "tarifs" },
  { label: "Devis", href: "/devis" },
  { label: "Projets", anchor: "projets" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", anchor: "faq" },
  { label: "Contact", anchor: "contact" },
];

const subscribeToMount = () => () => {};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribeToMount, () => true, () => false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navLinks = NAV_ITEMS.map((item) => ({
    label: item.label,
    href: item.href ?? (isHome ? `#${item.anchor}` : `/#${item.anchor}`),
  }));

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // resolvedTheme is always defined after mounting (unlike theme which can be undefined)
  const isDark = !mounted || resolvedTheme !== "light";
  const ThemeIcon = isDark ? Sun : Moon;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-background/80 border-b border-black/10 dark:border-white/10"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" aria-label="GregoDev — Accueil">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 340 70"
            width="180"
            height="37"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00D2FF" />
                <stop offset="100%" stopColor="#7B2FF7" />
              </linearGradient>
            </defs>
            <path
              d="M 22 10 L 8 35 L 22 60"
              fill="none"
              stroke="url(#logo-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 42 10 L 56 35 L 42 60"
              fill="none"
              stroke="url(#logo-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="74"
              y="48"
              fontFamily="'Space Grotesk', 'Helvetica Neue', sans-serif"
              fontSize="38"
              fontWeight="800"
              letterSpacing="-1.5"
            >
              <tspan fill={isDark ? "#ffffff" : "#0F0F1A"}>Grego</tspan>
              <tspan fill="url(#logo-grad)">Dev</tspan>
            </text>
          </svg>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden xl:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted hover:text-foreground text-sm transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop right actions */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <a
            href="tel:0658936788"
            className="flex items-center gap-1.5 text-muted hover:text-foreground text-sm transition-colors duration-200 px-2 py-2"
            aria-label="Appeler GregoDev"
          >
            <Phone size={15} />
            <span>06 58 93 67 88</span>
          </a>
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="h-11 w-11 inline-flex shrink-0 items-center justify-center rounded-lg text-muted hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-200"
            aria-label="Changer de thème"
          >
            {mounted ? (
              <ThemeIcon size={18} />
            ) : (
              <span className="block w-[18px] h-[18px]" />
            )}
          </button>
          <motion.a
            href="/devis"
            whileTap={{ scale: 0.97 }}
            className="bg-accent text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-glow hover:bg-accent/90 transition-all duration-200"
          >
            Devis gratuit et sans engagement
          </motion.a>
        </div>

        {/* Mobile actions */}
        <div className="flex xl:hidden items-center gap-1">
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="h-11 w-11 inline-flex shrink-0 items-center justify-center rounded-lg text-muted hover:text-foreground transition-all"
            aria-label="Changer de thème"
          >
            {mounted ? (
              <ThemeIcon size={18} />
            ) : (
              <span className="block w-[18px] h-[18px]" />
            )}
          </button>
          <button
            className="h-11 w-11 inline-flex shrink-0 items-center justify-center rounded-lg text-foreground"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-navigation" className="xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto backdrop-blur-md bg-background/95 border-t border-black/10 dark:border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-muted hover:text-foreground text-base transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0658936788"
            className="flex items-center justify-center gap-2 text-muted text-sm py-1 transition-colors"
          >
            <Phone size={15} />
            06 58 93 67 88
          </a>
          <motion.a
            href="/devis"
            whileTap={{ scale: 0.97 }}
            className="bg-accent text-white text-sm font-semibold px-5 py-3 rounded-xl text-center mt-2"
          >
            Devis gratuit et sans engagement
          </motion.a>
        </div>
      )}
    </motion.nav>
  );
}
