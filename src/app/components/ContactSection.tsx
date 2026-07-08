"use client";

import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, vis };
}

const contactItems = [
  {
    label: "Call Now",
    sub: "+91 98765 43210",
    href: "tel:+919876543210",
    aria: "Call Smile Studio at +91 98765 43210",
    icon: (
      <svg className="w-7 h-7 text-[var(--color-gold)]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    clickable: true,
  },
  {
    label: "Get Directions",
    sub: "Silver Square Mall, Navi Mumbai",
    href: "https://maps.app.goo.gl/bXQawBcBifkTH7NF7",
    aria: "Get directions to Smile Studio",
    icon: (
      <svg className="w-7 h-7 text-[var(--color-gold)]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c-.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
    clickable: true,
    external: true,
  },
  {
    label: "Open Daily",
    sub: "11:00 AM – 9:00 PM",
    href: null,
    aria: null,
    icon: (
      <svg className="w-7 h-7 text-[var(--color-gold)]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    clickable: false,
  },
  {
    label: "WhatsApp Us",
    sub: "Message anytime",
    href: "https://wa.me/919876543210",
    aria: "WhatsApp Smile Studio",
    icon: (
      <svg className="w-6 h-6 text-[var(--color-gold)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.305-.885-.658-1.482-1.47-1.656-1.767-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    clickable: true,
    external: true,
  },
];

export default function ContactSection() {
  const { ref, vis } = useInView(0.12);

  /* ── Mobile-only auto-scroll ──────────────────────────────
     Only runs below 640px (Tailwind sm). On desktop the strip
     is a regular grid so this hook has no effect.           */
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

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-primary)] relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[var(--color-primary-mid)] opacity-35 blur-[80px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[var(--color-gold)] opacity-[0.045] blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(200,164,90,1) 1px, transparent 0)`, backgroundSize: "32px 32px" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label text-[var(--color-gold)] block mb-4">Get In Touch</span>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-4"
          >
            Book Your Appointment Today
          </h2>
          <p className="text-white/48 max-w-md mx-auto text-[15px] leading-relaxed">
            Call us directly to schedule a visit. Our friendly team will guide you through the best treatment options.
          </p>
        </div>

        {/* Contact cards
            Mobile  → overflowing flex strip with auto-scroll (duplicated items for seamless loop)
            Desktop → 2-col / 4-col grid (ref + pause handlers ignored by CSS grid) */}
        <div
          ref={stripRef}
          onTouchStart={pauseScroll}
          onTouchEnd={resumeScroll}
          onMouseEnter={pauseScroll}
          onMouseLeave={resumeScroll}
          className={`flex overflow-x-auto hide-scrollbar pb-6 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 w-full mx-auto mb-16 transition-opacity duration-500 ${vis ? "opacity-100 stagger-children" : "opacity-0"}`}
        >
          {/* Duplicate items so the scroll loops seamlessly on mobile */}
          {[...contactItems, ...contactItems].map((item, idx) => {
            const inner = (
              <>
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-gold)]/14 flex items-center justify-center mx-auto mb-5 transition-colors duration-300 group-hover:bg-[var(--color-gold)]/25">
                  {item.icon}
                </div>
                <h3 className="font-bold text-white text-lg mb-1.5">{item.label}</h3>
                <p className={item.clickable ? "text-[var(--color-gold)] font-semibold text-[15px]" : "text-white/48 text-[15px]"}>
                  {item.sub}
                </p>
              </>
            );

            const isDuplicate = idx >= contactItems.length;
            const key = `${item.label}-${idx}`;
            if (item.clickable && item.href) {
              return (
                <div key={key} className={`shrink-0 w-[82vw] sm:w-auto h-full${isDuplicate ? " sm:hidden" : ""}`} aria-hidden={isDuplicate || undefined}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.aria ?? undefined}
                    className="group flex flex-col items-center justify-center h-full glass rounded-[24px] py-10 px-6 text-center hover:bg-white/14 transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[var(--color-gold)]/5"
                  >
                    {inner}
                  </a>
                </div>
              );
            }
            return (
              <div key={key} className={`shrink-0 w-[82vw] sm:w-auto h-full${isDuplicate ? " sm:hidden" : ""}`} aria-hidden={isDuplicate || undefined}>
                <div className="group flex flex-col items-center justify-center glass h-full rounded-[24px] py-10 px-6 text-center">
                  {inner}
                </div>
              </div>
            );
          })}
        </div>

        {/* Big CTA */}
        <div className={`text-center transition-all duration-700 delay-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <a
            href="tel:+919876543210"
            className="btn-gold inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-gold)]/20 animate-glow"
            aria-label="Call Smile Studio to book an appointment"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Call to Book Appointment
          </a>
          <p className="text-white/28 text-xs mt-5 tracking-wide flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>+91 98765 43210</span>
            <span aria-hidden="true">·</span>
            <span>Open daily 11 AM – 9 PM</span>
            <span aria-hidden="true">·</span>
            <span>Navi Mumbai, MH</span>
          </p>
        </div>

      </div>
    </section>
  );
}