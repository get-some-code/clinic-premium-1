"use client";

import { useState, useEffect, useCallback, useRef } from "react";

const navLinks = [
  { href: "/#about",    label: "About"    },
  { href: "/#services", label: "Services" },
  { href: "/#reviews",  label: "Reviews"  },
  { href: "/#location", label: "Location" },
  { href: "/#contact",  label: "Contact"  },
];

/* ─── Section theme map ──────────────────────────────────────
   "dark"  = white text on dark/primary bg  (hero, contact)
   "light" = dark text on light/white bg    (about, services, reviews, location, brochure)
──────────────────────────────────────────────────────────── */
type Theme = "dark" | "light";

const SECTION_THEMES: Record<string, Theme> = {
  hero:        "dark",   // BusinessHero — #0B1E3D bg
  about:       "light",  // ClinicAbout   — #F7F8FC bg
  services:    "light",  // DentalServices — #FAFBFE bg
  "clinic-info": "light",
  reviews:     "light",  // ReviewSection — #FAFBFE bg
  location:    "light",  // LocationSection — #F2F5FB bg
  brochure:    "light",  // BrochureCard — #FAFBFE bg
  contact:     "dark",   // ContactSection — #0B1E3D bg
};

/* ── Determine which section is currently "behind" the navbar ─
   We check which section's top is closest to (and above) the
   navbar bottom (≈ 68px from viewport top).                  */
function getActiveSection(): string {
  const navH = 68;
  const ids = Object.keys(SECTION_THEMES);
  let active = "hero";

  // hero is the very top — use scroll position
  if (window.scrollY < 80) return "hero";

  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    // Section top is above or at navbar bottom → it's the current section
    if (rect.top <= navH + 10) {
      active = id;
    }
  }
  return active;
}

/* ── Tooth icon ─────────────────────────────────────────────── */
function ToothIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3C6 3 4 4.5 4 7c0 1.5.5 3 1 4.5S6 15 6 17c0 1.7.7 3 2 3 .9 0 1.6-.6 2-1.5L12 16l2 2.5c.4.9 1.1 1.5 2 1.5 1.3 0 2-1.3 2-3 0-2 .5-3.5 1-5s1-3 1-4.5C20 4.5 18 3 16 3c-1.2 0-2.2.5-3 1.2C12.2 3.5 11.2 3 10 3H8z" />
    </svg>
  );
}

/* ── Phone icon ─────────────────────────────────────────────── */
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5}
      viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

/* ── Main component ─────────────────────────────────────────── */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [activeLink,    setActiveLink]    = useState<string>("");
  const [menuOpen,      setMenuOpen]      = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  /* ── Scroll → section detection ─────────────────────────── */
  useEffect(() => {
    const update = () => {
      const section = getActiveSection();
      setActiveSection(section);
    };

    // Run once on mount
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  /* ── Active nav link via IntersectionObserver ────────────── */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("/#", ""));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveLink(`/#${id}`); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /* Intercept all nav clicks to guarantee smooth navigation. 
     We programmatically scroll to the section, or trigger the tel: link,
     bypassing the browser's native hash routing which is often buggy in React. */
  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false); // Close immediately for snappy UX
    
    // Tiny delay ensures the browser processes the DOM removal *after* the action registers
    setTimeout(() => {
      if (href.startsWith("/#")) {
        const id = href.replace("/#", "");
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = href; // Fallback to standard hash nav
        }
      } else {
        // tel: links or external
        window.location.href = href;
      }
    }, 10);
  }, []);

  /* Close drawer on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (btnRef.current && !btnRef.current.contains(e.target as Node)) closeMenu();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen, closeMenu]);

  /* Body scroll lock when drawer open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Derive theme ────────────────────────────────────────── */
  const theme: Theme = SECTION_THEMES[activeSection] ?? "light";
  const isDark = theme === "dark";
  const isHero = activeSection === "hero";

  /* ── Nav background per section ─────────────────────────── */
  const navBg = (() => {
    if (isHero) return "bg-[var(--color-primary)]";
    if (isDark) {
      // contact section — dark bg with subtle gold border
      return "bg-[var(--color-primary)]/96 border-b border-[var(--color-gold)]/18 shadow-[0_2px_32px_rgba(0,0,0,0.22)]";
    }
    // Light sections — frosted white card look, clearly visible
    return "bg-white/96 border-b border-[var(--color-border)] shadow-[0_2px_24px_rgba(11,30,61,0.07)]";
  })();

  return (
    <>
      <nav
        className={`sticky top-0 z-50 no-print transition-all duration-400 ${navBg}`}
        style={{ backdropFilter: !isHero ? "blur(18px)" : undefined }}
        aria-label="Main Navigation"
      >
        {/* Gold accent line — always present */}
        <div className="gold-line w-full" />

        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[68px]">

            {/* ── Logo ─────────────────────────────────────── */}
            <a
              href="/"
              className="flex items-center gap-3 group shrink-0"
              aria-label="Smile Studio – Home"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ring-1 ${
                isDark
                  ? "bg-[var(--color-gold)]/14 ring-[var(--color-gold)]/28"
                  : "bg-[var(--color-primary)] ring-[var(--color-primary)]"
              }`}>
                <ToothIcon className="w-[18px] h-[18px] text-[var(--color-gold)]" />
              </div>
              <div className="flex flex-col leading-none gap-[3px]">
                <span className={`font-bold text-[15px] tracking-tight transition-colors duration-300 ${
                  isDark ? "text-white" : "text-[var(--color-primary)]"
                }`}>
                  Smile Studio
                </span>
                <span className={`text-[9px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${
                  isDark ? "text-[var(--color-gold)]/65" : "text-[var(--color-gold-dark)]"
                }`}>
                  Navi Mumbai · MH
                </span>
              </div>
            </a>

            {/* ── Desktop nav links ─────────────────────────── */}
            <div className="hidden md:flex items-center gap-0.5">
              {navLinks.map(({ href, label }) => {
                const isActive = activeLink === href;
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    className={`relative px-4 py-2 text-[13px] font-semibold transition-all duration-200 group/link ${
                      isDark
                        ? isActive
                          ? "text-white"
                          : "text-white/60 hover:text-white"
                        : isActive
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-text-mid)] hover:text-[var(--color-primary)]"
                    }`}
                  >
                    {label}
                    {/* Underline indicator */}
                    <span className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full transition-all duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-100"
                    } ${isDark ? "bg-[var(--color-gold)]/70" : "bg-[var(--color-gold)]"}`} />
                  </a>
                );
              })}
            </div>

            {/* ── Desktop CTA ───────────────────────────────── */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+919876543210"
                className={`text-[13px] font-semibold transition-colors duration-300 ${
                  isDark
                    ? "text-white/42 hover:text-white/75"
                    : "text-[var(--color-text-light)] hover:text-[var(--color-gold)]"
                }`}
              >
                +91 98765 43210
              </a>
              <div className={`w-px h-5 transition-colors duration-300 ${
                isDark ? "bg-white/18" : "bg-[var(--color-border)]"
              }`} />
              <a
                href="tel:+919876543210"
                onClick={(e) => handleNavClick(e, "tel:+919876543210")}
                className="btn-gold flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold shadow-lg shadow-[var(--color-gold)]/18"
                aria-label="Call Smile Studio"
              >
                <PhoneIcon className="w-3.5 h-3.5" />
                Call Now
              </a>
            </div>

            {/* ── Mobile: call pill + hamburger ─────────────── */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href="tel:+919876543210"
                onClick={(e) => handleNavClick(e, "tel:+919876543210")}
                className="btn-gold flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold"
                aria-label="Call Smile Studio"
              >
                <PhoneIcon className="w-4 h-4" />
                Call
              </a>
              <button
                ref={btnRef}
                onClick={() => setMenuOpen((v) => !v)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all border ${
                  isDark
                    ? "text-white border-white/18 hover:bg-white/10"
                    : "text-[var(--color-primary)] border-[var(--color-border)] hover:bg-[var(--color-surface)]"
                }`}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}
                  viewBox="0 0 24 24" aria-hidden="true">
                  {menuOpen
                    ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  }
                </svg>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* ── Mobile drawer ─────────────────────────────────────── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 md:hidden"
          aria-modal="true"
          role="dialog"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[var(--color-primary)]/55 backdrop-blur-sm"
            onClick={closeMenu}
            aria-hidden="true"
          />

          {/* Slide-in panel */}
          <div className="absolute top-0 right-0 h-full w-72 bg-white shadow-2xl flex flex-col animate-fade-in-right">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)] flex items-center justify-center">
                  <ToothIcon className="w-4 h-4 text-[var(--color-gold)]" />
                </div>
                <div>
                  <span className="font-bold text-[var(--color-primary)] text-sm block leading-tight">
                    Smile Studio
                  </span>
                  <span className="text-[var(--color-text-light)] text-[9px] font-semibold uppercase tracking-wider">
                    Navi Mumbai · MH
                  </span>
                </div>
              </div>
              <button
                onClick={closeMenu}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-light)] hover:bg-[var(--color-surface)] transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}
                  viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Links */}
            <nav className="flex-1 px-4 py-4 space-y-0.5 overflow-y-auto" aria-label="Mobile Navigation">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-[var(--color-text-mid)] font-semibold text-sm hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)] transition-all group"
                >
                  {label}
                  <svg
                    className="w-3.5 h-3.5 text-[var(--color-text-light)] group-hover:text-[var(--color-gold)] group-hover:translate-x-0.5 transition-all"
                    fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="px-4 pb-6 pt-3 border-t border-[var(--color-border)] space-y-3">
              <a
                href="tel:+919876543210"
                onClick={(e) => handleNavClick(e, "tel:+919876543210")}
                className="btn-gold flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm"
                aria-label="Call Smile Studio"
              >
                <PhoneIcon className="w-4 h-4" />
                +91 98765 43210
              </a>
              <p className="text-center text-[var(--color-text-light)] text-[11px] font-medium">
                Open daily · 11 AM – 9 PM
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}