"use client";

import { useCallback } from "react";
import StarRating from "./ui/StarRating";

export default function BrochureCard() {
  const handlePrint = useCallback(() => window.print(), []);

  return (
    <section
      id="brochure"
      className="py-20 sm:py-28 bg-[var(--color-bg)] no-print"
      aria-labelledby="brochure-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">

          {/* Left — text */}
          <div className="flex-1">
            <span className="section-label block mb-4">Take Us With You</span>
            <h2
              id="brochure-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-tight mb-4"
            >
              Download Our
              <span className="block font-normal italic text-[var(--color-primary-mid)]">Clinic Brochure</span>
            </h2>
            <div className="gold-line w-16 mb-6" />
            <p className="text-[var(--color-text-mid)] text-[15px] leading-relaxed mb-7 max-w-md">
              Print or save our clinic brochure and share it with family and friends. All key information — services, location, and contact — in one handy card.
            </p>
            <button
              onClick={handlePrint}
              className="btn-primary inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-sm"
              aria-label="Print or save the Smile Studio brochure"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m0 0a48.159 48.159 0 0110.5 0m-10.5 0V3.375c0-.621.504-1.125 1.125-1.125h8.25c.621 0 1.125.504 1.125 1.125v3.659M9.75 21h4.5" />
              </svg>
              Print / Save Brochure
            </button>
          </div>

          {/* Right — brochure preview */}
          <div className="brochure-card lg:w-[400px] w-full max-w-[400px] mx-auto lg:mx-0 bg-white rounded-3xl shadow-2xl border border-[var(--color-border)] overflow-hidden">

            {/* Header */}
            <div className="bg-[var(--color-primary)] px-7 py-7 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/4" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--color-gold)] opacity-22" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1 h-7 bg-[var(--color-gold)] rounded-full" aria-hidden="true" />
                  <h3 className="font-display text-2xl text-white tracking-wide">SMILE STUDIO</h3>
                </div>
                <p className="text-white/38 text-sm font-light italic ml-3 mb-4">Navi Mumbai's Top Dental Clinic</p>
                <div className="flex items-center gap-2 ml-3">
                  <StarRating rating={5} size="xs" className="[&_svg]:text-[var(--color-gold)]" />
                  <span className="text-white/65 text-xs">5.0 · 146 Reviews</span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="px-7 py-6 space-y-5">

              {/* Services */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-px bg-[var(--color-gold)]" aria-hidden="true" />
                  <h4 className="text-[9px] font-bold text-[var(--color-gold)] uppercase tracking-[0.15em]">Our Services</h4>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {[
                    "Root Canal Treatment","Dental Extraction",
                    "Scaling & Cleaning","Cavity Filling",
                    "Wisdom Tooth Removal","Dental Consultation",
                    "X-Ray & Diagnostics","Preventive Care",
                  ].map((s) => (
                    <div key={s} className="flex items-center gap-1.5 text-xs text-[var(--color-text-mid)]">
                      <div className="w-1 h-1 rounded-full bg-[var(--color-primary)] shrink-0" aria-hidden="true" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="border-t border-[var(--color-border)] pt-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-px bg-[var(--color-gold)]" aria-hidden="true" />
                  <h4 className="text-[9px] font-bold text-[var(--color-gold)] uppercase tracking-[0.15em]">Location</h4>
                </div>
                <address className="not-italic text-xs text-[var(--color-text-mid)] leading-relaxed">
                  Shop No. 45, Silver Square Mall<br />
                  Greenfield Avenue, Sector 7<br />
                  Navi Mumbai 400614
                </address>
              </div>

              {/* Contact + Hours */}
              <div className="border-t border-[var(--color-border)] pt-5 grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-4 h-px bg-[var(--color-gold)]" aria-hidden="true" />
                    <h4 className="text-[9px] font-bold text-[var(--color-gold)] uppercase tracking-[0.15em]">Phone</h4>
                  </div>
                  <a href="tel:+919876543210" className="text-xs text-[var(--color-text-mid)] font-semibold">+91 98765 43210</a>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-4 h-px bg-[var(--color-gold)]" aria-hidden="true" />
                    <h4 className="text-[9px] font-bold text-[var(--color-gold)] uppercase tracking-[0.15em]">Hours</h4>
                  </div>
                  <p className="text-xs text-[var(--color-text-mid)]">11 AM – 9 PM Daily</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[var(--color-surface)] px-7 py-4 border-t border-[var(--color-border)] text-center">
              <p className="text-xs text-[var(--color-text-light)]">
                <strong className="text-[var(--color-text)]">Dr. Alex Patel</strong> — Expert Dental Care · LGBTQ+ Friendly
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}