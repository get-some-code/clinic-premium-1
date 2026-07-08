"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ── Doctor data ──────────────────────────────────────────────
   Replace these with API/Supabase data when going dynamic.
── ────────────────────────────────────────────────────────── */
const DOCTORS = [
  {
    id: 1,
    name: "Dr. Alex Patel Roy",
    specialization: "Expert Dental Surgeon",
    qualification: "BDS, MDS – Oral & Maxillofacial Surgery",
    bio: "With over 12 years of expertise, Dr. Alex Patel leads every procedure with meticulous precision and a patient-first mindset. He is celebrated for painless root canals and complex extractions.",
    image: "/doctor-sambit.png",
    available: "Every Day",
    hours: "11:00 AM – 9:00 PM",
    specialties: ["Root Canal", "Extractions", "Implants"],
    experience: "12+ yrs",
    rating: "5.0★",
  },
  {
    id: 2,
    name: "Dr. Priya Mehta",
    specialization: "Cosmetic Dentist",
    qualification: "BDS, F.A.G.E – Aesthetics & Smile Design",
    bio: "Dr. Priya is a highly sought-after cosmetic dentistry specialist. She transforms smiles through veneers, teeth whitening and gum contouring with artisanal precision.",
    image: "/doctor-priya.png",
    available: "Mon – Sat",
    hours: "11:00 AM – 7:00 PM",
    specialties: ["Veneers", "Whitening", "Smile Design"],
    experience: "8+ yrs",
    rating: "4.9★",
  },
  {
    id: 3,
    name: "Dr. Arjun Das",
    specialization: "Orthodontist",
    qualification: "BDS, MDS – Orthodontics & Dentofacial",
    bio: "Dr. Arjun specializes in corrective dental alignments using both traditional braces and modern clear aligners, helping patients achieve perfect alignment with minimal discomfort.",
    image: "/doctor-arjun.png",
    available: "Tue, Thu, Sat",
    hours: "2:00 PM – 9:00 PM",
    specialties: ["Braces", "Aligners", "Retainers"],
    experience: "10+ yrs",
    rating: "4.8★",
  },
  {
    id: 4,
    name: "Dr. Alex Patel Roy",
    specialization: "Expert Dental Surgeon",
    qualification: "BDS, MDS – Oral & Maxillofacial Surgery",
    bio: "With over 12 years of expertise, Dr. Alex Patel leads every procedure with meticulous precision and a patient-first mindset. He is celebrated for painless root canals and complex extractions.",
    image: "/doctor-sambit.png",
    available: "Every Day",
    hours: "11:00 AM – 9:00 PM",
    specialties: ["Root Canal", "Extractions", "Implants"],
    experience: "12+ yrs",
    rating: "5.0★",
  },
  {
    id: 5,
    name: "Dr. Priya Mehta",
    specialization: "Cosmetic Dentist",
    qualification: "BDS, F.A.G.E – Aesthetics & Smile Design",
    bio: "Dr. Priya is a highly sought-after cosmetic dentistry specialist. She transforms smiles through veneers, teeth whitening and gum contouring with artisanal precision.",
    image: "/doctor-priya.png",
    available: "Mon – Sat",
    hours: "11:00 AM – 7:00 PM",
    specialties: ["Veneers", "Whitening", "Smile Design"],
    experience: "8+ yrs",
    rating: "4.9★",
  },
  {
    id: 6,
    name: "Dr. Arjun Das",
    specialization: "Orthodontist",
    qualification: "BDS, MDS – Orthodontics & Dentofacial",
    bio: "Dr. Arjun specializes in corrective dental alignments using both traditional braces and modern clear aligners, helping patients achieve perfect alignment with minimal discomfort.",
    image: "/doctor-arjun.png",
    available: "Tue, Thu, Sat",
    hours: "2:00 PM – 9:00 PM",
    specialties: ["Braces", "Aligners", "Retainers"],
    experience: "10+ yrs",
    rating: "4.8★",
  },
];

/* ── useInView ────────────────────────────────────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null);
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

/* ── Doctor card ───────────────────────────────────────────── */
function DoctorCard({ doctor }: { doctor: typeof DOCTORS[0] }) {
  return (
    <article
      className="group shrink-0 w-[78vw] sm:w-[300px] lg:w-[320px] select-none"
      aria-label={`${doctor.name}, ${doctor.specialization}`}
    >
      <div className="relative bg-white rounded-[24px] border border-[var(--color-border)] shadow-md overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:shadow-2xl group-hover:shadow-[var(--color-primary)]/10 group-hover:border-[var(--color-gold)]/40 h-full flex flex-col">

        {/* ── Image zone ─────────────────────────────── */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-[var(--color-surface)]">
          {/* Gold shimmer top bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] z-10 gold-line" />

          <Image
            src={doctor.image}
            alt={`Portrait of ${doctor.name}`}
            fill
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            sizes="(max-width: 640px) 300px, 320px"
            draggable={false}
          />

          {/* Gradient overlay at the bottom for card readability */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/30 to-transparent" />

          {/* Experience badge — top right */}
          <div className="absolute top-3 right-3 z-10 bg-[var(--color-primary)]/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-white/10">
            {doctor.experience}
          </div>

          {/* Rating badge — top left */}
          <div className="absolute top-3 left-3 z-10 bg-[var(--color-gold)]/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg">
            {doctor.rating}
          </div>
        </div>

        {/* ── Card body ──────────────────────────────── */}
        <div className="flex flex-col flex-1 p-6">
          {/* Name + specialization */}
          <div className="mb-3">
            <h3 className="font-display text-[var(--color-primary)] text-[1.15rem] leading-tight mb-0.5">
              {doctor.name}
            </h3>
            <p className="text-[var(--color-gold-dark)] text-xs font-bold uppercase tracking-wider">
              {doctor.specialization}
            </p>
            <p className="text-[var(--color-text-light)] text-[11px] mt-1">
              {doctor.qualification}
            </p>
          </div>

          {/* Gold divider */}
          <div className="gold-line w-10 mb-3" />

          {/* Bio */}
          <p className="text-[var(--color-text-mid)] text-[13px] leading-relaxed mb-4 flex-1">
            {doctor.bio}
          </p>

          {/* Specialties chips */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {doctor.specialties.map((s) => (
              <span
                key={s}
                className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-border)]"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Availability info */}
          <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
            {/* Calendar icon */}
            <div className="w-8 h-8 rounded-lg bg-[var(--color-surface)] flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-[var(--color-gold)]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[var(--color-primary)] font-semibold text-[12px] truncate">{doctor.available}</p>
              <p className="text-[var(--color-text-light)] text-[11px]">{doctor.hours}</p>
            </div>

            {/* CTA */}
            <a
              href="tel:+919876543210"
              aria-label={`Call to book with ${doctor.name}`}
              className="ml-auto shrink-0 flex items-center gap-1.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-mid)] text-white text-[11px] font-bold px-3 py-2 rounded-lg transition-colors duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Book
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── Auto-scroll carousel ──────────────────────────────────── */
function DoctorsCarousel() {
  const trackRef    = useRef<HTMLDivElement>(null);
  const isPaused    = useRef(false);
  const posRef      = useRef(0);
  const animRef     = useRef<number | null>(null);
  const SPEED       = 0.6; // px per frame

  /* Duplicate the list so seamless looping works */
  const items = [...DOCTORS, ...DOCTORS];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    /* Wait for layout, then get the width of the first set */
    const tick = () => {
      if (isPaused.current) {
        animRef.current = requestAnimationFrame(tick);
        return;
      }

      posRef.current += SPEED;
      const halfW = track.scrollWidth / 2;
      if (posRef.current >= halfW) posRef.current = 0;

      track.style.transform = `translateX(-${posRef.current}px)`;
      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  /* Pause on hover / touch */
  const pause  = () => { isPaused.current = true; };
  const resume = () => { isPaused.current = false; };

  return (
    <div
      className="relative w-full overflow-hidden"
      /* Fade edges */
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
      }}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      aria-label="Doctor profiles carousel"
    >
      {/* Touch scroll fallback — on mobile the track also allows finger drags */}
      <div
        ref={trackRef}
        className="flex gap-6 will-change-transform py-4"
        style={{ width: "max-content" }}
      >
        {items.map((doc, i) => (
          <DoctorCard key={`${doc.id}-${i}`} doctor={doc} />
        ))}
      </div>
    </div>
  );
}

/* ── Main section ──────────────────────────────────────────── */
export default function DoctorsSection() {
  const { ref, vis } = useInView(0.08);

  return (
    <section
      id="doctors"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-secondary)] relative"
      style={{ overflowX: "clip" }}
      aria-labelledby="doctors-heading"
    >
      {/* Decorative background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[var(--color-gold)]/6 blur-[80px]" />
        <div className="absolute bottom-0 -left-16 w-64 h-64 rounded-full bg-[var(--color-primary)]/4 blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-primary) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative">

        {/* ── Section header ──────────────────────────── */}
        <div
          className={`max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 mb-14 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="section-label block mb-4">Meet Our Experts</span>
              <h2
                id="doctors-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-tight"
              >
                Our Specialist{" "}
                <span className="text-gold-gradient">Doctors</span>
              </h2>
              <div className="gold-line w-16 mt-5" />
            </div>
            <p className="text-[var(--color-text-mid)] text-[15px] max-w-xs leading-relaxed sm:text-right">
              Experienced, certified, and compassionate — each doctor brings world-class expertise to every appointment.
            </p>
          </div>
        </div>

        {/* ── Carousel ──────────────────────────────── */}
        <div
          className={`transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <DoctorsCarousel />
        </div>

        {/* ── Bottom CTA ──────────────────────────────── */}
        <div
          className={`max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all duration-700 delay-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6">
            {[
              { icon: "✓", label: "Certified Professionals" },
              { icon: "✓", label: "Painless Procedures" },
              { icon: "✓", label: "Open Every Day" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-[var(--color-text-mid)] text-[13px] font-medium">
                <span className="w-5 h-5 rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center text-[10px] font-bold shrink-0">
                  {icon}
                </span>
                {label}
              </div>
            ))}
          </div>

          {/* CTA button */}
          <a
            href="tel:+919876543210"
            className="btn-gold inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-[14px] font-bold shadow-lg shadow-[var(--color-gold)]/15 whitespace-nowrap"
            aria-label="Call to book an appointment"
          >
            <svg className="w-4.5 h-4.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Book an Appointment
          </a>
        </div>
      </div>
    </section>
  );
}
