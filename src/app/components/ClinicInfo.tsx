"use client";

import { useEffect, useRef, useState, useCallback } from "react";

function getClinicStatus(): { isOpen: boolean; statusText: string } {
  const t = new Date().getHours() * 60 + new Date().getMinutes();
  if (t >= 660 && t < 1260) return { isOpen: true,  statusText: "Open · Closes 9:00 PM" };
  if (t < 660)              return { isOpen: false, statusText: "Closed · Opens 11:00 AM" };
  return                          { isOpen: false, statusText: "Closed · Opens Tomorrow 11 AM" };
}

const environmentItems = [
  "LGBTQ+ Friendly & Inclusive",
  "Modern Sterilised Equipment",
  "Comfortable Air-Conditioned Space",
  "Professional & Caring Staff",
  "Transparent Pricing",
  "Same-Day Emergency Care",
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, vis };
}

/* ── Icon wrapper ───────────────────────────────────────── */
function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-light)] flex items-center justify-center text-[var(--color-primary-mid)] mb-4 shrink-0">
      {children}
    </div>
  );
}

export default function ClinicInfo() {
  const { ref, vis } = useInView(0.08);
  const [status, setStatus]   = useState(getClinicStatus);
  const updateStatus = useCallback(() => setStatus(getClinicStatus()), []);

  useEffect(() => {
    const id = setInterval(updateStatus, 60_000);
    return () => clearInterval(id);
  }, [updateStatus]);

  const base = `transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`;

  return (
    <section
      id="clinic-info"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-surface)] relative overflow-hidden"
      aria-labelledby="clinic-info-heading"
    >
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[var(--color-gold-light)] opacity-35 blur-[70px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-12 ${base}`}>
          <span className="section-label block mb-4">Know Before You Visit</span>
          <h2
            id="clinic-info-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-tight"
          >
            Everything You Need to Know
          </h2>
          <div className="divider-gold mt-6 max-w-xs mx-auto" />
        </div>

        {/* Cards — horizontal scroll on mobile, 4-col grid on desktop */}
        <div className={`flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-6 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 ${vis ? "stagger-children" : "opacity-0"}`}>

          {/* ── Address ─────────────────────────────────── */}
          <div className="snap-start shrink-0 w-[82vw] sm:w-auto">
            <div className="card-premium bg-white rounded-2xl p-6 border border-[var(--color-border)] h-full flex flex-col">
              <CardIcon>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </CardIcon>
              <span className="section-label text-[var(--color-gold)] text-[9px] mb-1 block">Find Us</span>
              <h3 className="font-semibold text-[var(--color-text)] text-base mb-3">Our Location</h3>
              <address className="not-italic text-[var(--color-text-mid)] text-sm leading-[1.8] mb-4 flex-1">
                Shop No. 45, Silver Square Mall<br />
                Greenfield Avenue, Sector 7<br />
                Navi Mumbai,<br />
                Maharashtra 400614
              </address>
              <span className="inline-flex items-center gap-1.5 text-xs bg-[var(--color-primary-light)] text-[var(--color-primary-mid)] px-2.5 py-1.5 rounded-lg font-medium self-start">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>
                Inside Silver Square Mall
              </span>
            </div>
          </div>

          {/* ── Contact ──────────────────────────────────── */}
          <div className="snap-start shrink-0 w-[82vw] sm:w-auto">
            <div className="card-premium bg-white rounded-2xl p-6 border border-[var(--color-border)] h-full flex flex-col">
              <CardIcon>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </CardIcon>
              <span className="section-label text-[var(--color-gold)] text-[9px] mb-1 block">Reach Us</span>
              <h3 className="font-semibold text-[var(--color-text)] text-base mb-3">Phone & Contact</h3>
              <a
                href="tel:+919876543210"
                className="text-[var(--color-primary-mid)] font-bold text-base hover:text-[var(--color-gold)] transition-colors block mb-0.5"
                aria-label="Call +91 98765 43210"
              >
                +91 98765 43210
              </a>
              <p className="text-[var(--color-text-light)] text-xs mb-5 flex-1">Tap to call directly</p>
              <a
                href="tel:+919876543210"
                className="btn-primary flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
                aria-label="Call Smile Studio Now"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call Now
              </a>
            </div>
          </div>

          {/* ── Hours ────────────────────────────────────── */}
          <div className="snap-start shrink-0 w-[82vw] sm:w-auto">
            <div className="card-premium bg-white rounded-2xl p-6 border border-[var(--color-border)] h-full flex flex-col">
              <CardIcon>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </CardIcon>
              <span className="section-label text-[var(--color-gold)] text-[9px] mb-1 block">Timings</span>
              <h3 className="font-semibold text-[var(--color-text)] text-base mb-3">Opening Hours</h3>
              <div className="space-y-2.5 mb-4 flex-1 text-sm">
                {[
                  { day: "Monday – Friday",   time: "11:00 AM – 9:00 PM" },
                  { day: "Saturday – Sunday", time: "11:00 AM – 9:00 PM" },
                  { day: "Public Holidays",   time: "Open (Call to Confirm)" },
                ].map(({ day, time }) => (
                  <div key={day} className="flex items-center justify-between gap-2">
                    <span className="text-[var(--color-text-light)]">{day}</span>
                    <span className="text-[var(--color-text)] font-semibold text-right">{time}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 bg-[var(--color-surface)] rounded-xl px-3 py-2.5 mt-auto">
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${status.isOpen ? "bg-[var(--color-accent)] animate-pulse-soft" : "bg-red-400"}`} />
                <span className={`text-xs font-semibold ${status.isOpen ? "text-[var(--color-accent)]" : "text-red-500"}`}>
                  {status.statusText}
                </span>
              </div>
            </div>
          </div>

          {/* ── Environment ──────────────────────────────── */}
          <div className="snap-start shrink-0 w-[82vw] sm:w-auto">
            <div className="card-premium bg-[var(--color-primary)] rounded-2xl p-6 border border-[var(--color-primary)] relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-[var(--color-gold)]/10 pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-16 h-16 rounded-tr-full bg-white/4 pointer-events-none" aria-hidden="true" />
              <div className="w-11 h-11 rounded-xl bg-[var(--color-gold)]/15 flex items-center justify-center text-[var(--color-gold)] mb-4 border border-[var(--color-gold)]/20 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <span className="section-label text-[var(--color-gold)] text-[9px] mb-1 block">Our Values</span>
              <h3 className="font-semibold text-white text-base mb-3">Clinic Environment</h3>
              <ul className="space-y-2 flex-1" role="list">
                {environmentItems.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                    <svg className="w-4 h-4 text-[var(--color-accent)] shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}