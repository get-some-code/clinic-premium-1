"use client";

import { useEffect, useRef, useState } from "react";
import ServiceCard from "./ui/ServiceCard";

const services = [
  {
    title: "Root Canal Treatment",
    description: "Expert endodontic therapy to save damaged teeth and eliminate pain — performed with precision and minimal discomfort.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
  {
    title: "Dental Extraction",
    description: "Safe, swift, and comfortable tooth removal by our experienced dental surgeon, ensuring smooth recovery.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
  {
    title: "Scaling & Cleaning",
    description: "Deep professional cleaning that removes tartar, brightens your smile, and protects gum health long-term.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    title: "Cavity Filling",
    description: "Restore decayed teeth with durable, tooth-colored composite fillings for a natural, lasting result.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.746 3.746 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    title: "Wisdom Tooth Removal",
    description: "Specialized extraction of impacted or problematic wisdom teeth with precise surgical technique.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    title: "Dental Consultation",
    description: "Thorough oral assessments with personalised treatment planning and transparent cost discussions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
  {
    title: "Dental X-Ray",
    description: "Advanced digital diagnostic imaging for accurate identification and treatment planning of dental issues.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
  },
  {
    title: "Preventive Care",
    description: "Comprehensive oral health maintenance programs to prevent future issues and keep your smile lasting longer.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

export default function DentalServices() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  /* ── Mobile-only auto-scroll ────────────────────────────── */
  const stripRef   = useRef<HTMLDivElement>(null);
  const pausedRef  = useRef(false);
  const posRef     = useRef(0);
  const animRef    = useRef<number | null>(null);
  const SPEED      = 0.55; // px per frame

  useEffect(() => {
    // Only activate on true mobile widths
    if (window.innerWidth >= 640) return;

    const el = stripRef.current;
    if (!el) return;

    // Initialize position based on current scroll (if any)
    posRef.current = el.scrollLeft;

    const tick = () => {
      if (!pausedRef.current) {
        posRef.current += SPEED;
        el.scrollLeft = posRef.current;
        
        // Seamlessly wrap: when we've scrolled past the first half, reset
        if (el.scrollLeft >= el.scrollWidth / 2) {
          posRef.current = 0;
          el.scrollLeft = 0;
        }
      }
      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  const pauseScroll  = () => { pausedRef.current = true; };
  const resumeScroll = () => { pausedRef.current = false; };

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-bg)] relative"
      aria-labelledby="services-heading"
    >
      {/* Soft background accent */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[var(--color-primary-light)] opacity-50 blur-[80px] pointer-events-none" aria-hidden="true" />

      {/* ── Section header ─────────────────────────────── */}
      <div className={`max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="section-label block mb-3">What We Treat</span>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-tight"
            >
              Our Dental Services
            </h2>
          </div>
          <p className="text-[var(--color-text-light)] text-sm sm:text-[15px] max-w-xs sm:max-w-sm leading-relaxed">
            Comprehensive treatments using modern equipment and gentle techniques — all under one roof in Navi Mumbai.
          </p>
        </div>
        <div className="divider-gold mt-8" />
      </div>

      {/* ── Services grid ──────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Mobile: horizontal scroll | Desktop: grid */}
        <div 
          ref={stripRef}
          onTouchStart={pauseScroll}
          onTouchEnd={resumeScroll}
          onMouseEnter={pauseScroll}
          onMouseLeave={resumeScroll}
          className={`flex overflow-x-auto hide-scrollbar pb-6 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 transition-opacity duration-500 ${visible ? "opacity-100 stagger-children" : "opacity-0"}`}
        >
          {/* Duplicate items for seamless loop on mobile */}
          {[...services, ...services].map((service, i) => {
            const isDuplicate = i >= services.length;
            const key = `${service.title}-${i}`;
            return (
              <div key={key} className={`shrink-0 w-[80vw] sm:w-auto${isDuplicate ? " sm:hidden" : ""}`} aria-hidden={isDuplicate || undefined}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  index={i % services.length}
                />
              </div>
            );
          })}
        </div>

        {/* ── CTA strip ──────────────────────────────────── */}
        <div
          className={`mt-12 relative bg-[var(--color-primary)] rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Decorations */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-[var(--color-gold)]/6 blur-3xl" />
            <div className="absolute -bottom-8 left-8 w-40 h-40 rounded-full bg-white/3 blur-2xl" />
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(200,164,90,1) 1px, transparent 0)`, backgroundSize: "28px 28px" }}
            />
          </div>

          <div className="relative text-center sm:text-left max-w-full">
            <h3 className="font-display text-white text-2xl sm:text-3xl mb-2">
              Not sure which treatment you need?
            </h3>
            <p className="text-white/45 text-sm">Our expert team will guide you to the right solution.</p>
          </div>

          <a
            href="tel:+919876543210"
            className="relative btn-gold shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-sm w-full sm:w-auto shadow-xl shadow-[var(--color-gold)]/20"
            aria-label="Call Smile Studio for a consultation"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Call for Consultation
          </a>
        </div>
      </div>
    </section>
  );
}