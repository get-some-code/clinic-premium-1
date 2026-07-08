"use client";

import {
  lazy, Suspense, useEffect, useRef, useState, memo, type ReactNode,
} from "react";

/* ─── Eager — hero must render instantly, no deferral ─────── */
import BusinessHero from "./components/BusinessHero";

/* ─── Lazy — everything below the fold ────────────────────── */
const ClinicAbout    = lazy(() => import("./components/ClinicAbout"));
const DentalServices = lazy(() => import("./components/DentalServices"));
const ClinicInfo     = lazy(() => import("./components/ClinicInfo"));
const ReviewSection  = lazy(() => import("./components/ReviewSection"));
const LocationSection = lazy(() => import("./components/LocationSection"));
const BrochureCard   = lazy(() => import("./components/BrochureCard"));
const ContactSection  = lazy(() => import("./components/ContactSection"));
const DoctorsSection  = lazy(() => import("./components/DoctorsSection"));

/* ─── Skeleton placeholder shown while a section loads ────── */
const SectionSkeleton = memo(({ minH = "400px" }: { minH?: string }) => (
  <div
    className="w-full animate-pulse bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-bg)]"
    style={{ minHeight: minH }}
    aria-hidden="true"
  />
));
SectionSkeleton.displayName = "SectionSkeleton";

/* ─── LazySection ──────────────────────────────────────────
   Renders a Suspense boundary + IntersectionObserver.

   Behaviour:
   • While the section is below the viewport → renders only a
     lightweight sentinel <div> (zero paint cost).
   • Once the sentinel enters the viewport (rootMargin 200px
     ahead of the fold) → mounts the real component inside
     a Suspense boundary with a skeleton fallback.
   • After the component mounts → it fades + slides up into
     view via CSS transition. The `entered` state is set after
     a 1-frame rAF so the browser has painted the initial
     opacity-0 state before transitioning to opacity-1.
   • IntersectionObserver is disconnected immediately after
     first trigger — no ongoing cost.
─────────────────────────────────────────────────────────── */
interface LazySectionProps {
  children: ReactNode;
  minH?: string;
  /** Extra delay (ms) before the reveal transition starts */
  revealDelay?: number;
  id?: string;
}

function LazySection({ children, minH = "400px", revealDelay = 0, id }: LazySectionProps) {
  const sentinelRef            = useRef<HTMLDivElement>(null);
  const [visible,  setVisible] = useState(false); // sentinel hit viewport
  const [entered,  setEntered] = useState(false); // reveal animation started

  /* Step 1 — watch sentinel */
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      {
        /* Start loading 300px before the section reaches the fold
           so there's no flash of skeleton on fast scrolls.         */
        rootMargin: "300px 0px 0px 0px",
        threshold: 0,
      }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Step 2 — once component is mounted, kick off reveal */
  useEffect(() => {
    if (!visible) return;
    /* rAF ensures the browser paints opacity:0 first,
       then the transition to opacity:1 runs smoothly.  */
    const raf = requestAnimationFrame(() => {
      const tid = setTimeout(() => setEntered(true), revealDelay);
      return () => clearTimeout(tid);
    });
    return () => cancelAnimationFrame(raf);
  }, [visible, revealDelay]);

  return (
    <div id={id} ref={sentinelRef} className="w-full">
      {visible ? (
        <Suspense fallback={<SectionSkeleton minH={minH} />}>
          {/* Reveal wrapper — translateY + opacity transition */}
          <div
            style={{
              opacity:    entered ? 1 : 0,
              transform:  entered ? "translateY(0)" : "translateY(28px)",
              transition: entered
                ? "opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1)"
                : "none",
              willChange: "opacity, transform",
            }}
          >
            {children}
          </div>
        </Suspense>
      ) : (
        /* Sentinel placeholder — keeps layout stable so the
           page doesn't reflow when the real section mounts.  */
        <div style={{ minHeight: minH }} aria-hidden="true" />
      )}
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="flex flex-col w-full">

      {/* Hero — always eager, renders on first paint */}
      <BusinessHero />

      {/* All sections below the fold — lazy + animated reveal */}
      <LazySection id="about" minH="560px" revealDelay={0}>
        <ClinicAbout />
      </LazySection>

      <LazySection id="services" minH="600px" revealDelay={0}>
        <DentalServices />
      </LazySection>

      <LazySection id="doctors" minH="560px" revealDelay={0}>
        <DoctorsSection />
      </LazySection>

      <LazySection id="clinic-info" minH="480px" revealDelay={0}>
        <ClinicInfo />
      </LazySection>

      <LazySection id="reviews" minH="520px" revealDelay={0}>
        <ReviewSection />
      </LazySection>

      {/* LocationSection is the heaviest — Google Maps iframe.
          Extra 300px rootMargin gives it more time to load.   */}
      <LazySection id="location" minH="560px" revealDelay={0}>
        <LocationSection />
      </LazySection>

      <LazySection id="brochure" minH="400px" revealDelay={0}>
        <BrochureCard />
      </LazySection>

      <LazySection id="contact" minH="440px" revealDelay={0}>
        <ContactSection />
      </LazySection>
    </div>
  );
}