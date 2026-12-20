"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

// Site chrome: an edge-aligned bar, the wordmark, links,
// one action, and a full-screen menu on phones.
const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Tools", href: "/#tools" },
  { label: "Research", href: "/research" },
  { label: "Writing", href: "/insights" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      <a href="#main" className="skip btn btn-sm">Skip to content</a>
      <nav
        aria-label="Primary"
        className={`fixed top-0 left-0 w-full z-[300] bg-paper border-b transition-colors duration-200 ${scrolled || menuOpen ? "border-rule-2" : "border-rule"}`}
      >
        <div className="wrap flex items-center justify-between h-[var(--nav-h)]">
          <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 shrink-0" aria-label="Pankaj Kumar, home">
            <span aria-hidden="true" className="block w-3 h-3 rounded-[2px] bg-signal border border-signal-edge" />
            <span className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">Pankaj Kumar</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href={`/surprise?from=${encodeURIComponent(pathname)}`} className="btn btn-quiet btn-sm" rel="nofollow">
              Surprise me
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden btn btn-quiet btn-sm w-11 px-0"
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[290] md:hidden bg-paper pt-[var(--nav-h)]">
          <nav aria-label="Menu" className="wrap flex flex-col h-full py-8">
            <div className="rows">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block py-4 font-display text-3xl transition-colors duration-200 hover:text-accent ${isActive(item.href) ? "text-accent" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <a href={`/surprise?from=${encodeURIComponent(pathname)}`} rel="nofollow" className="btn mt-8 self-start">
              Surprise me
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
