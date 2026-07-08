"use client";

import { useEffect, useRef, useState, memo, useCallback } from "react";

/* ── Stat definitions ─────────────────────────────────────────
   target:   the number to count up to
   suffix:   text appended after the number ("+", "★", "%", "")
   decimals: decimal places (1 for "5.0", 0 for everything else)
   duration: ms for the count-up animation
──────────────────────────────────────────────────────────────*/
const stats = [
  { target: 146, suffix: "+",  decimals: 0, duration: 1800, label: "Happy Patients" },
  { target: 5.0, suffix: "★",  decimals: 1, duration: 1400, label: "Google Rating"  },
  { target: 8,   suffix: "+",  decimals: 0, duration: 1200, label: "Treatments"     },
  { target: 100, suffix: "%",  decimals: 0, duration: 1600, label: "Painless Care"  },
];

const features = [
  {
    title: "Expert Dentist",
    body: "Led by Dr. Alex Patel — celebrated for accurate diagnosis, patient-first communication and clinical precision.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Modern Equipment",
    body: "Digital X-ray, sterilisation, and advanced treatment tools ensure the safest, most accurate outcomes.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5" />
      </svg>
    ),
  },
  {
    title: "Painless Treatment",
    body: "Advanced anaesthesia protocols ensure every procedure — from fillings to root canals — is comfortable.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Inclusive & Welcoming",
    body: "A proudly LGBTQ+ friendly space — every patient receives equal care, dignity, and respect.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

/* ── easeOutExpo easing ───────────────────────────────────────
   Starts fast, decelerates smoothly — feels premium and natural.
──────────────────────────────────────────────────────────────*/
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/* ── useCountUp hook ──────────────────────────────────────────
   Counts from 0 → target once `start` becomes true.
   Uses requestAnimationFrame for butter-smooth 60fps animation.
──────────────────────────────────────────────────────────────*/
function useCountUp(target: number, decimals: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  const rafRef            = useRef<number | null>(null);
  const startTimeRef      = useRef<number | null>(null);
  const hasRun            = useRef(false);

  const animate = useCallback((timestamp: number) => {
    if (startTimeRef.current === null) startTimeRef.current = timestamp;
    const elapsed  = timestamp - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = easeOutExpo(progress);
    const current  = eased * target;

    setCount(parseFloat(current.toFixed(decimals)));

    if (progress < 1) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      setCount(target); // guarantee exact final value
    }
  }, [target, decimals, duration]);

  useEffect(() => {
    if (!start || hasRun.current) return;
    hasRun.current = true;

    // Small delay so the section fade-in completes first
    const timeout = setTimeout(() => {
      rafRef.current = requestAnimationFrame(animate);
    }, 120);

    return () => {
      clearTimeout(timeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [start, animate]);

  return count;
}

/* ── Animated stat card ───────────────────────────────────────*/
interface StatCardProps {
  target: number;
  suffix: string;
  decimals: number;
  duration: number;
  label: string;
  started: boolean;
  delay: number;
}

const StatCard = memo(({
  target, suffix, decimals, duration, label, started, delay,
}: StatCardProps) => {
  // Stagger the start per card
  const [localStart, setLocalStart] = useState(false);

  useEffect(() => {
    if (!started) return;
    const id = setTimeout(() => setLocalStart(true), delay);
    return () => clearTimeout(id);
  }, [started, delay]);

  const count = useCountUp(target, decimals, duration, localStart);

  const display = decimals > 0
    ? count.toFixed(decimals)
    : Math.floor(count).toString();

  return (
    <div className="group flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-[var(--color-border)] shadow-sm hover:shadow-lg hover:border-[var(--color-gold)]/35 transition-all duration-300 cursor-default">
      {/* Number + suffix */}
      <span
        className="font-display text-3xl sm:text-4xl text-[var(--color-primary)] mb-1 tabular-nums group-hover:text-gold-gradient transition-all duration-300"
        aria-label={`${display}${suffix}`}
      >
        {display}
        <span className="text-[var(--color-gold)]">{suffix}</span>
      </span>
      <span className="text-[var(--color-text-light)] text-xs font-medium text-center">
        {label}
      </span>
    </div>
  );
});
StatCard.displayName = "StatCard";

/* ── useInView ────────────────────────────────────────────────*/
function useInView(threshold = 0.15) {
  const ref           = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, vis };
}

/* ── Main section ─────────────────────────────────────────────*/
export default function ClinicAbout() {
  const { ref, vis } = useInView(0.12);

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-secondary)] relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[var(--color-gold-light)] opacity-45 blur-[70px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-[var(--color-primary-light)] opacity-60 blur-[60px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-center">

          {/* ── Left — text ──────────────────────────────── */}
          <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <span className="section-label block mb-4">About The Clinic</span>

            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-[1.08] mb-6"
            >
              Navi Mumbai's Most Trusted
              <span className="block font-normal italic text-[var(--color-primary-mid)] mt-1">
                Dental Practice
              </span>
            </h2>

            <div className="gold-line w-20 mb-7" />

            <div className="space-y-4 text-[var(--color-text-mid)] text-[15px] leading-[1.8] mb-8">
              <p>
                Welcome to{" "}
                <strong className="text-[var(--color-primary)] font-semibold">Smile Studio</strong> — a premier dental clinic inside{" "}
                <strong className="text-[var(--color-primary)] font-semibold">Silver Square Mall, Greenfield Avenue</strong>, Sector 7, Navi Mumbai.
                Under the expert care of{" "}
                <strong className="text-[var(--color-primary)] font-semibold">Dr. Alex Patel</strong>, we deliver world-class dental treatments in a comfortable, stress-free environment.
              </p>
              <p>
                From routine checkups to complex root canals, every procedure is performed with meticulous attention to detail and a patient-first mindset. Our{" "}
                <strong className="text-[var(--color-primary)] font-semibold">5.0-star rating</strong> from 146+ patients reflects our unwavering commitment to excellence.
              </p>
              <p>
                Patients from <em>Vashi, Kharghar, Belapur, and across Navi Mumbai</em> trust us for reliable, transparent, and affordable dental care.
              </p>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="group flex items-start gap-3 p-4 bg-white rounded-xl border border-[var(--color-border)] hover:border-[var(--color-gold)]/40 hover:shadow-md transition-all duration-300"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-primary-light)] flex items-center justify-center text-[var(--color-primary-mid)] shrink-0 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300">
                    {f.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-text)] text-sm mb-0.5">{f.title}</p>
                    <p className="text-[var(--color-text-light)] text-xs leading-relaxed">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right — animated stats + quote ───────────── */}
          <div className={`transition-all duration-700 delay-150 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>

            {/* Stats grid — 2×2 */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((s, i) => (
                <StatCard
                  key={s.label}
                  target={s.target}
                  suffix={s.suffix}
                  decimals={s.decimals}
                  duration={s.duration}
                  label={s.label}
                  started={vis}
                  delay={i * 120}   /* stagger each card by 120 ms */
                />
              ))}
            </div>

            {/* Quote card */}
            <div className="relative bg-[var(--color-primary)] rounded-2xl p-7 text-white overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-20 h-20 rounded-tr-full bg-[var(--color-gold)]/8" aria-hidden="true" />

              <div className="relative w-10 h-10 rounded-xl bg-[var(--color-gold)]/15 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-[var(--color-gold)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>
              </div>

              <p className="relative text-white/78 text-sm leading-[1.85] italic mb-4">
                "Painless, professional dental care that goes above and beyond. Dr. Alex Patel is thorough, kind, and truly listens to patients."
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center text-[var(--color-gold)] font-bold text-xs">
                  AS
                </div>
                <div>
                  <p className="text-[var(--color-gold)] text-xs font-semibold">Abhishek Singh</p>
                  <p className="text-white/35 text-[10px]">Google Review · Local Guide</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}