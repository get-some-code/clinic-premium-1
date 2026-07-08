import { memo } from "react";

const navLinks = [
  { href: "/#about",    label: "About"    },
  { href: "/#services", label: "Services" },
  { href: "/#reviews",  label: "Reviews"  },
  { href: "/#location", label: "Location" },
  { href: "/#contact",  label: "Contact"  },
];

const treatments = ["Root Canal","Extraction","Scaling","Fillings","Wisdom Tooth","Preventive Care"];

/* ── Tooth icon ──────────────────────────────────────────── */
function ToothIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3C6 3 4 4.5 4 7c0 1.5.5 3 1 4.5S6 15 6 17c0 1.7.7 3 2 3 .9 0 1.6-.6 2-1.5L12 16l2 2.5c.4.9 1.1 1.5 2 1.5 1.3 0 2-1.3 2-3 0-2 .5-3.5 1-5s1-3 1-4.5C20 4.5 18 3 16 3c-1.2 0-2.2.5-3 1.2C12.2 3.5 11.2 3 10 3H8z" />
    </svg>
  );
}

/* ── Star icon (footer) ──────────────────────────────────── */
const StarIcon = memo(() => (
  <svg className="w-3.5 h-3.5 text-[var(--color-gold)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  </svg>
));
StarIcon.displayName = "StarIcon";

export default function Footer() {
  return (
    <footer
      className="bg-[var(--color-primary-dark)] text-white/45 py-16 no-print w-full max-w-[100vw]"
      role="contentinfo"
    >
      {/* Gold top line */}
      <div className="gold-line w-full mb-12 opacity-25" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[var(--color-gold)]/14 flex items-center justify-center border border-[var(--color-gold)]/20">
                <ToothIcon className="w-[18px] h-[18px] text-[var(--color-gold)]" />
              </div>
              <h3 className="text-white font-bold text-base">Smile Studio</h3>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Navi Mumbai's trusted dental clinic inside Silver Square Mall, Greenfield Avenue. Expert care by Dr. Alex Patel.
            </p>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} />)}
              <span className="text-white/38 text-xs ml-2">5.0 · 146 reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide uppercase text-[11px] text-[var(--color-gold)]">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="hover:text-[var(--color-gold)] transition-colors hover:translate-x-0.5 inline-block">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide uppercase text-[11px] text-[var(--color-gold)]">Treatments</h4>
            <ul className="space-y-2.5 text-sm">
              {treatments.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide uppercase text-[11px] text-[var(--color-gold)]">Contact & Hours</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="tel:+919876543210" className="hover:text-[var(--color-gold)] transition-colors text-white/65 font-semibold">
                  +91 98765 43210
                </a>
              </li>
              <li>Shop 45, Silver Square Mall</li>
              <li>Greenfield Avenue, Sector 7</li>
              <li>Navi Mumbai 400614</li>
              <li className="text-white/50 pt-1 font-medium">11 AM – 9 PM · Daily</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/7 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left">
          <p>© {new Date().getFullYear()} Smile Studio. All rights reserved.</p>
          <p className="hidden sm:block">
            Best dental clinic in Navi Mumbai —{" "}
            <span className="text-[var(--color-gold)]">Dr. Alex Patel</span>
          </p>
          <a
            href="https://maps.app.goo.gl/bXQawBcBifkTH7NF7"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-gold)] transition-colors"
          >
            View on Google Maps →
          </a>
        </div>
      </div>
    </footer>
  );
}
