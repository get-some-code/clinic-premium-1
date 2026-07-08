"use client";

import { useEffect, useRef, useState } from "react";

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

export default function LocationSection() {
  const { ref, vis } = useInView(0.08);

  return (
    <section
      id="location"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-surface)] relative overflow-hidden"
      aria-labelledby="location-heading"
    >
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[var(--color-primary-light)] opacity-60 blur-[70px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`mb-12 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label block mb-4">Find Us</span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              id="location-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-tight"
            >
              Location &amp; Directions
            </h2>
            <p className="text-[var(--color-text-light)] text-sm max-w-xs leading-relaxed">
              Inside Silver Square Mall — easily accessible from across Navi Mumbai, Vashi &amp; Kharghar.
            </p>
          </div>
          <div className="divider-gold mt-6" />
        </div>

        {/* Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 transition-all duration-700 delay-100 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

          {/* Map */}
          <div className="lg:col-span-2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[var(--color-border)] h-[300px] sm:h-[380px] lg:h-[460px]">
              <iframe
                title="Smile Studio location — Shop 45, Silver Square Mall, Navi Mumbai"
                src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Silver+Square+Mall,+Greenfield+Avenue,+Navi+Mumbai+(Smile+Studio)&t=&z=15&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>
          </div>

          {/* Side panel */}
          <div className="flex flex-col gap-4">

            {/* Address */}
            <div className="bg-white rounded-2xl p-6 border border-[var(--color-border)] shadow-sm">
              <h3 className="font-semibold text-[var(--color-text)] flex items-center gap-2 mb-3 text-sm">
                <svg className="w-4 h-4 text-[var(--color-gold)] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                Full Address
              </h3>
              <address className="not-italic text-[var(--color-text-mid)] text-sm leading-[1.8] mb-4">
                Shop No. 45, Silver Square Mall<br />
                Greenfield Avenue, Sector 7<br />
                Navi Mumbai,<br />
                Maharashtra 400614
              </address>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-[var(--color-surface)] text-[var(--color-text-light)] px-2.5 py-1 rounded-lg border border-[var(--color-border)]">Plus Code: SQ45+NM</span>
                <span className="text-xs bg-[var(--color-primary-light)] text-[var(--color-primary-mid)] px-2.5 py-1 rounded-lg font-medium">Silver Square Mall</span>
              </div>
            </div>

            {/* Nearby areas */}
            <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)] shadow-sm">
              <h3 className="font-semibold text-[var(--color-text)] text-sm mb-3">Serving Patients From</h3>
              <div className="flex flex-wrap gap-2">
                {["Vashi", "Kharghar", "Belapur", "Nerul", "Airoli", "Panvel"].map((area) => (
                  <span key={area} className="text-xs text-[var(--color-text-mid)] bg-[var(--color-surface)] px-2.5 py-1 rounded-lg border border-[var(--color-border-light)]">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3">
              <a
                href="https://maps.app.goo.gl/bXQawBcBifkTH7NF7"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm font-semibold"
                aria-label="Get directions to Smile Studio"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c-.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                Get Directions
              </a>
              <a
                href="https://maps.app.goo.gl/bXQawBcBifkTH7NF7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm font-medium bg-white border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface)] hover:border-[var(--color-gold)]/30 transition-all duration-300"
                aria-label="View on Google Maps"
              >
                <svg className="w-4 h-4 text-[var(--color-primary-mid)]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                View on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}