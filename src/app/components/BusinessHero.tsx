"use client";

import { useEffect, useState, useCallback, useRef, memo } from "react";
import StarRating from "./ui/StarRating";

/* ── Clinic open/close status ────────────────────────────── */
function getClinicStatus(): { isOpen: boolean; statusText: string; timeLeft: string } {
  const now = new Date();
  const t = now.getHours() * 60 + now.getMinutes();
  const open = 11 * 60, close = 21 * 60;
  if (t >= open && t < close) {
    const rem = close - t;
    const h = Math.floor(rem / 60), m = rem % 60;
    return { isOpen: true, statusText: "Open Now", timeLeft: h > 0 ? `Closes in ${h}h ${m}m` : `Closes in ${m}m` };
  }
  if (t < open) {
    const diff = open - t;
    const h = Math.floor(diff / 60), m = diff % 60;
    return { isOpen: false, statusText: "Closed", timeLeft: h > 0 ? `Opens in ${h}h ${m}m` : `Opens in ${m}m` };
  }
  return { isOpen: false, statusText: "Closed", timeLeft: "Opens tomorrow at 11 AM" };
}

/* ── Typewriter ──────────────────────────────────────────── */
const TYPEWRITER_STRINGS = [
  { text: "ডেন্টাল এক্সিলেন্সি", lang: "bn" },
  { text: "डेंटल एक्सीलेंसी",    lang: "hi" },
];

function useTypewriter(strings: typeof TYPEWRITER_STRINGS) {
  const [display, setDisplay]   = useState("");
  const [langAttr, setLangAttr] = useState(strings[0].lang);
  const [phase, setPhase]       = useState<"typing" | "pause" | "erasing">("typing");
  const [strIdx, setStrIdx]     = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const timeoutRef              = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = useCallback(() => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  useEffect(() => {
    const current = strings[strIdx];
    if (phase === "typing") {
      if (charIdx < current.text.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(current.text.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        }, 45 + Math.random() * 30);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("pause"), 2200);
      }
    } else if (phase === "pause") {
      timeoutRef.current = setTimeout(() => setPhase("erasing"), 400);
    } else if (phase === "erasing") {
      if (charIdx > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(current.text.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        }, 22 + Math.random() * 15);
      } else {
        const next = (strIdx + 1) % strings.length;
        setStrIdx(next);
        setLangAttr(strings[next].lang);
        setPhase("typing");
      }
    }
    return clear;
  }, [phase, charIdx, strIdx, strings, clear]);

  return { display, langAttr };
}

/* ── easeOutExpo ─────────────────────────────────────────── */
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/* ── useCountUp ──────────────────────────────────────────── */
function useCountUp(
  target: number, decimals: number, duration: number, startDelay: number, start: boolean,
): number {
  const [count, setCount]    = useState(0);
  const rafRef               = useRef<number | null>(null);
  const startTimeRef         = useRef<number | null>(null);
  const hasRun               = useRef(false);

  const animate = useCallback((timestamp: number) => {
    if (startTimeRef.current === null) startTimeRef.current = timestamp;
    const elapsed  = timestamp - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    setCount(parseFloat((easeOutExpo(progress) * target).toFixed(decimals)));
    if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    else setCount(target);
  }, [target, decimals, duration]);

  useEffect(() => {
    if (!start || hasRun.current) return;
    hasRun.current = true;
    const id = setTimeout(() => { rafRef.current = requestAnimationFrame(animate); }, startDelay);
    return () => { clearTimeout(id); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [start, startDelay, animate]);

  return count;
}

/* ── Stat definitions ────────────────────────────────────── */
type StatDef =
  | { kind: "number"; target: number; decimals: number; duration: number; suffix: string; label: string }
  | { kind: "text";   value: string;  label: string };

const STATS: StatDef[] = [
  { kind: "number", target: 5.0, decimals: 1, duration: 1400, suffix: "★", label: "Rating"   },
  { kind: "number", target: 146, decimals: 0, duration: 1800, suffix: "+", label: "Reviews"  },
  { kind: "number", target: 8,   decimals: 0, duration: 1100, suffix: "+", label: "Services" },
  { kind: "text",   value: "Daily",            label: "11AM–9PM"                              },
];

/* ── Animated stat pill ──────────────────────────────────── */
const AnimatedStatPill = memo(({ stat, index, started }: { stat: StatDef; index: number; started: boolean }) => {
  const staggerDelay = 600 + index * 160;
  const count = useCountUp(
    stat.kind === "number" ? stat.target : 0,
    stat.kind === "number" ? stat.decimals : 0,
    stat.kind === "number" ? stat.duration : 0,
    staggerDelay,
    started && stat.kind === "number",
  );
  const numDisplay  = stat.kind === "number"
    ? stat.decimals > 0 ? count.toFixed(stat.decimals) : Math.floor(count).toString()
    : "";
  const textDisplay = stat.kind === "text" ? stat.value : numDisplay;
  const suffix      = stat.kind === "number" ? stat.suffix : "";

  return (
    <div className="flex flex-col items-center px-4 sm:px-6 py-3 sm:py-4">
      <span className="text-white font-bold text-xl sm:text-2xl tracking-tight leading-none mb-0.5 tabular-nums" aria-label={`${textDisplay}${suffix}`}>
        {textDisplay}
        {suffix && <span className="text-[#C8A45A]">{suffix}</span>}
      </span>
      <span className="text-white/40 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em]">{stat.label}</span>
    </div>
  );
});
AnimatedStatPill.displayName = "AnimatedStatPill";

/* ── Phone icon ─────────────────────────────────────────── */
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

/* ── Info row inside card ────────────────────────────────── */
function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/8 last:border-0">
      <span className="text-white/40 text-sm font-medium">{label}</span>
      <span className="text-white font-semibold text-sm text-right">{children}</span>
    </div>
  );
}

/* ── Main component ─────────────────────────────────────── */
export default function BusinessHero() {
  const [status,  setStatus]  = useState(getClinicStatus);
  const [mounted, setMounted] = useState(false);
  const [cardVis, setCardVis] = useState(false);
  const { display, langAttr } = useTypewriter(TYPEWRITER_STRINGS);

  const updateStatus = useCallback(() => setStatus(getClinicStatus()), []);

  useEffect(() => {
    setMounted(true);
    const id  = setInterval(updateStatus, 30_000);
    // Delay card entrance so it slides in after left content fades in
    const tid = setTimeout(() => setCardVis(true), 420);
    return () => { clearInterval(id); clearTimeout(tid); };
  }, [updateStatus]);

  return (
    <section
      aria-label="Smile Studio – Premier Dental Clinic in Navi Mumbai"
      className="relative flex flex-col hero-mesh overflow-hidden noise-overlay"
    >
      {/* ── Background decorations ──────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#163460] opacity-50 blur-[80px]" />
        <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-[#C8A45A] opacity-[0.05] blur-[60px]" />
        <div className="absolute inset-0 opacity-[0.028]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(200,164,90,1) 1px, transparent 0)`, backgroundSize: "36px 36px" }} />
        <svg className="absolute top-0 right-0 w-64 h-64 opacity-[0.04]" viewBox="0 0 256 256">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={i * 24} y1="0" x2="256" y2={256 - i * 24} stroke="#C8A45A" strokeWidth="1" />
          ))}
        </svg>
      </div>

      {/* Gold top line */}
      <div className="gold-line w-full" />

      {/* ── Main content ─────────────────────────────────
          pt reduced: was pt-12/pt-18/pt-24 → pt-5/pt-8/pt-10
          pb reduced: was pb-10/pb-14/pb-20 → pb-6/pb-8/pb-10
      ─────────────────────────────────────────────────── */}
      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 sm:pt-8 sm:pb-8 lg:pt-10 lg:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-16">

          {/* ── Left column ────────────────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-6 animate-fade-in-down">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border ${
                status.isOpen
                  ? "bg-[#10B77F]/12 border-[#10B77F]/25 text-[#10B77F]"
                  : "bg-red-500/10 border-red-400/25 text-red-300"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${status.isOpen ? "bg-[#10B77F] animate-pulse-soft" : "bg-red-400"}`} />
                {status.isOpen ? "Open Now · Silver Square Mall" : "Closed · Opens 11 AM"}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#C8A45A]/10 border border-[#C8A45A]/22 text-[#C8A45A] rounded-full px-3.5 py-1.5 text-xs font-semibold">
                <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                LGBTQ+ Friendly
              </span>
            </div>

            {/* Headline */}
            <div className="mb-2 animate-fade-in-up" style={{ animationDelay: "0.08s" }}>
              <h1 className="font-display leading-[0.92] tracking-tight text-white">
                <span className="block text-[clamp(2.6rem,10.5vw,5.2rem)]">Dental</span>
                <span className="text-gold-gradient text-[clamp(2.4rem,12vw,5.2rem)] block">Excellency</span>
              </h1>
            </div>

            {/* Typewriter */}
            <div className="mb-5 animate-fade-in-up min-h-[1.75rem] sm:min-h-[2rem]" style={{ animationDelay: "0.14s" }}>
              {mounted && (
                <p className="text-white/38 text-base sm:text-lg font-light italic tracking-wide" lang={langAttr} aria-label="Clinic name in regional languages">
                  {display}
                  <span className="typewriter-cursor text-[#C8A45A]/60" aria-hidden="true" />
                </p>
              )}
            </div>

            {/* Tagline */}
            <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-6 max-w-md animate-fade-in-up" style={{ animationDelay: "0.18s" }}>
              Navi Mumbai's most trusted dental clinic — combining expert care with a warm, comfortable experience inside Silver Square Mall.
            </p>

            {/* Rating */}
            <div className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.22s" }}>
              <div className="inline-flex items-center gap-3 bg-white/7 border border-white/12 rounded-2xl px-4 py-3">
                <span className="text-[#C8A45A] font-bold text-xl leading-none">5.0</span>
                <StarRating rating={5} size="sm" className="[&_svg]:text-[#C8A45A]" />
                <div className="w-px h-4 bg-white/15" />
                <span className="text-white/50 text-xs sm:text-sm">146 Google Reviews</span>
              </div>
            </div>

            {/* Address */}
            <address
              className="not-italic flex items-start gap-2 text-white/40 text-xs sm:text-sm leading-relaxed mb-7 max-w-sm animate-fade-in-up"
              style={{ animationDelay: "0.26s" }}
            >
              <svg className="w-3.5 h-3.5 mt-[3px] text-[#C8A45A] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              Shop No. 45, Silver Square Mall, Greenfield Avenue, Sector 7, Navi Mumbai 400614
            </address>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: "0.30s" }}>
              <a
                href="tel:+919876543210"
                className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold w-full sm:w-auto shadow-lg shadow-[#C8A45A]/20"
                aria-label="Call Smile Studio at +91 98765 43210"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                Call +91 98765 43210
              </a>
              <a
                href="https://maps.app.goo.gl/bXQawBcBifkTH7NF7"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium w-full sm:w-auto"
                aria-label="Get directions to Dental Excellency"
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c-.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* ── Right — status card (desktop only) ───────
              Wider (320px), floats in with slide+fade,
              gold shimmer border, pulsing status dot,
              staggered row reveals.
          ─────────────────────────────────────────────── */}
          <div
            className={`hidden lg:block lg:w-[320px] shrink-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              cardVis
                ? "opacity-100 translate-y-0 translate-x-0"
                : "opacity-0 translate-y-6 translate-x-4"
            }`}
            aria-label="Clinic status"
          >
            {/* Outer glow wrapper */}
            <div className="relative">
              {/* Ambient gold glow behind card */}
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#C8A45A]/18 via-transparent to-[#163460]/30 blur-xl pointer-events-none" aria-hidden="true" />

              {/* Card */}
              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.05) 100%)",
                  backdropFilter: "blur(28px)",
                  WebkitBackdropFilter: "blur(28px)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                {/* Shimmer gold top border */}
                <div className="h-[1.5px] w-full gold-line" />

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-gradient-to-bl from-[#C8A45A]/12 to-transparent pointer-events-none" aria-hidden="true" />

                <div className="p-7">
                  {/* ── Status header ─────────────────── */}
                  <div className="flex items-start justify-between mb-6 pb-5 border-b border-white/10">
                    <div>
                      <p className="text-white/30 text-[9px] uppercase tracking-[0.2em] mb-2 font-bold">Clinic Status</p>

                      {/* Status badge */}
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold ${
                        status.isOpen
                          ? "bg-[#10B77F]/15 border border-[#10B77F]/30 text-[#10B77F]"
                          : "bg-red-500/10 border border-red-400/25 text-red-300"
                      }`}>
                        <span className={`w-2 h-2 rounded-full shrink-0 ${status.isOpen ? "bg-[#10B77F] animate-pulse-soft" : "bg-red-400"}`} />
                        {status.statusText}
                      </div>

                      <p className="text-white/30 text-xs mt-2 ml-1">{status.timeLeft}</p>
                    </div>

                    {/* Clock icon badge */}
                    <div className="w-11 h-11 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-[#C8A45A]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>

                  {/* ── Info rows ─────────────────────── */}
                  <div className="mb-5">
                    <InfoRow label="Hours">11:00 AM – 9:00 PM</InfoRow>
                    <InfoRow label="Days">Every Day</InfoRow>
                    <InfoRow label="Phone">
                      <a href="tel:+919876543210" className="text-[#C8A45A] hover:text-[#F2D98A] transition-colors duration-200">
                        +91 98765 43210
                      </a>
                    </InfoRow>
                    <InfoRow label="Location">
                      <span className="text-white/60 text-xs text-right leading-snug">Silver Square Mall,<br />Navi Mumbai</span>
                    </InfoRow>
                  </div>

                  {/* ── Doctor badge ──────────────────── */}
                  <div className="flex items-center gap-3.5 bg-white/6 rounded-2xl p-4 border border-white/10 group hover:bg-white/10 hover:border-[#C8A45A]/30 transition-all duration-300">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8A45A]/25 to-[#C8A45A]/10 flex items-center justify-center shrink-0 border border-[#C8A45A]/25 group-hover:border-[#C8A45A]/50 transition-all duration-300">
                      <svg className="w-6 h-6 text-[#C8A45A]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-bold text-base leading-tight">Dr. Alex Patel</p>
                      <p className="text-white/40 text-xs mt-0.5">Expert Dental Surgeon</p>
                      {/* Verified badge */}
                      <div className="flex items-center gap-1 mt-1.5">
                        <svg className="w-3 h-3 text-[#10B77F]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                        </svg>
                        <span className="text-[#10B77F] text-[10px] font-semibold">Verified Dental Surgeon</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile status cards ─────────────────────── */}
        <div className="lg:hidden mt-7 grid grid-cols-2 gap-3 animate-fade-in-up" style={{ animationDelay: "0.34s" }}>
          <div className="bg-white/6 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2 h-2 rounded-full shrink-0 ${status.isOpen ? "bg-[#10B77F] animate-pulse-soft" : "bg-red-400"}`} />
              <span className={`text-xs font-bold ${status.isOpen ? "text-[#10B77F]" : "text-red-300"}`}>{status.statusText}</span>
            </div>
            <p className="text-white/32 text-[11px]">{status.timeLeft}</p>
          </div>
          <div className="bg-white/6 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <svg className="w-3.5 h-3.5 text-[#C8A45A] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-white text-xs font-bold">Hours</span>
            </div>
            <p className="text-white/32 text-[11px]">11:00 AM – 9:00 PM · Daily</p>
          </div>
        </div>
      </div>

      {/* ── Stats strip with count-up ─────────────────────── */}
      <div className="relative border-t border-white/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-4 divide-x divide-white/10">
            {STATS.map((stat, i) => (
              <AnimatedStatPill key={stat.label} stat={stat} index={i} started={mounted} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}