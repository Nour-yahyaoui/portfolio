"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Github, Linkedin, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { CODEBERG_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

/**
 * Masthead, like the top of a printed manual: solid paper, one hairline,
 * serif name, mono navigation. Sticky (not floating, no glass, no shadow).
 */
export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Escape closes the mobile menu and returns focus to the button.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Nour Yahyaoui — home">
          <span className="font-display text-lg leading-none tracking-[-0.01em] text-ink">
            Nour Yahyaoui<span className="text-accent">.</span>
          </span>
          <span className="label-mono hidden lg:block">Full-stack developer</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center px-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active ? "text-accent" : "text-mute hover:text-ink"
                }`}
              >
                {item.name}
                {active && <span className="ml-1.5 inline-block h-1 w-1 rounded-full bg-accent" aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nour Yahyaoui on GitHub"
            className="grid h-11 w-11 place-items-center rounded-[2px] border border-line text-mute transition-colors hover:border-linestrong hover:text-ink"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nour Yahyaoui on LinkedIn"
            className="hidden h-11 w-11 place-items-center rounded-[2px] border border-line text-mute transition-colors hover:border-linestrong hover:text-ink sm:grid"
          >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href={CODEBERG_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nour Yahyaoui on Codeberg"
              className="hidden h-11 w-11 place-items-center rounded-[2px] border border-line text-mute transition-colors hover:border-linestrong hover:text-ink sm:grid"
            >
              <svg viewBox="0 0 24 24" width={17} height={17} fill="currentColor" aria-hidden="true">
                <path d="M11.999.747A11.974 11.974 0 0 0 0 12.75c0 2.254.635 4.465 1.833 6.376L11.837 6.19c.072-.092.251-.092.323 0l4.178 5.402h-2.992l.065.239h3.113l.882 1.138h-3.674l.103.374h3.86l.777 1.003h-4.358l.135.483h4.593l.695.894h-5.038l.165.589h5.326l.609.785h-5.717l.182.65h6.038l.562.727h-6.397l.183.65h6.717A12.003 12.003 0 0 0 24 12.75 11.977 11.977 0 0 0 11.999.747zm3.654 19.104.182.65h5.326c.173-.204.353-.433.513-.65zm.385 1.377.18.65h3.563c.233-.198.485-.428.712-.65zm.383 1.377.182.648h1.203c.356-.204.685-.412 1.042-.648zz" />
              </svg>
            </a>
            <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-[2px] border border-line text-mute transition-colors hover:border-linestrong hover:text-ink md:hidden"
          >
            {isMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-linesoft md:hidden">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className={`flex min-h-12 items-center justify-between border-b border-linesoft px-4 font-mono text-xs uppercase tracking-[0.14em] last:border-b-0 ${
                  active ? "text-accent" : "text-mute"
                }`}
              >
                {item.name}
                {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
