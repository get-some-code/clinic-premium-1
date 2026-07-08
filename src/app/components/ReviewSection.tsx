"use client";

import { useEffect, useRef, useState } from "react";
import StarRating from "./ui/StarRating";
import ReviewCard from "./ui/ReviewCard";

const reviews = [
  {
    name: "Sushpa Das",
    badge: "Local Guide · 35 reviews · 48 photos",
    rating: 5,
    timeAgo: "2 years ago",
    text: "I had an acute episode of toothache. The doctor checked my X-ray and fixed the problem in the next appointment. Amazing doctor! Dr. Alex Patel is very skilled at his job.",
  },
  {
    name: "Abhishek Singh",
    badge: "Local Guide · 122 reviews · 97 photos",
    rating: 5,
    timeAgo: "2 years ago",
    text: "Dr. Alex Patel is a very kind and helpful doctor with the qualities of a good listener. My treatment was seamless, almost painless, and strictly followed the schedule shared by the doctor.",
    ownerResponse: "Thank you so much for your kind words. It means the world to us.",
  },
  {
    name: "Sangita Das",
    badge: "1 review",
    rating: 5,
    timeAgo: "5 years ago",
    text: "I had scaling done and also had a cavity in my wisdom tooth which had to be removed. The entire experience was amazing. The doctor's behaviour is very good. I would recommend Smile Studio to everyone.",
    ownerResponse: "Thank you so much for your kind words and recommendation!",
  },
];

const ratingBars = [
  { stars: 5, count: 139, percent: 95 },
  { stars: 4, count: 4,   percent: 3 },
  { stars: 3, count: 2,   percent: 1.5 },
  { stars: 2, count: 1,   percent: 0.5 },
  { stars: 1, count: 0,   percent: 0 },
];

export default function ReviewSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="reviews"
      ref={ref}
      className="py-20 sm:py-28 bg-[var(--color-bg)] relative overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[var(--color-gold-light)] opacity-35 blur-[80px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* ── Header + aggregate rating ─────────────────── */}
        <div className={`mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

            {/* Left */}
            <div>
              <span className="section-label block mb-4">Patient Stories</span>
              <h2
                id="reviews-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-primary)] leading-tight"
              >
                What Our Patients
                <span className="block font-normal italic text-[var(--color-primary-mid)]">Say About Us</span>
              </h2>
            </div>

            {/* Right — aggregate card */}
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 bg-white rounded-3xl border border-[var(--color-border)] p-5 sm:p-8 shadow-sm w-full lg:w-auto">
              {/* Score */}
              <div className="text-center shrink-0">
                <div className="font-display text-6xl text-[var(--color-primary)] leading-none mb-2">5.0</div>
                <StarRating rating={5} size="md" className="justify-center mb-1.5 [&_svg]:text-[var(--color-gold)]" />
                <p className="text-[var(--color-text-light)] text-xs">Based on 146 reviews</p>
              </div>

              {/* Rating bars */}
              <div className="w-full sm:w-48 space-y-2" aria-label="Rating breakdown">
                {ratingBars.map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-2 text-xs">
                    <span className="text-[var(--color-text-light)] w-3 text-right shrink-0">{bar.stars}</span>
                    <svg className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                    <div className="flex-1 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-muted)] rounded-full transition-all duration-1000 ease-out"
                        style={{ width: visible ? `${bar.percent}%` : "0%" }}
                        role="progressbar"
                        aria-valuenow={bar.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${bar.stars} star reviews`}
                      />
                    </div>
                    <span className="text-[var(--color-text-light)] w-7 text-right shrink-0">{bar.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="divider-gold mt-8" />
        </div>

        {/* ── Review cards ───────────────────────────────── */}
        <div
          className={`flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-6 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 gap-5 transition-opacity duration-500 ${visible ? "opacity-100 stagger-children" : "opacity-0"}`}
        >
          {reviews.map((review) => (
            <div key={review.name} className="snap-start shrink-0 w-[85vw] md:w-auto">
              <ReviewCard {...review} />
            </div>
          ))}
        </div>

        {/* ── CTA link ───────────────────────────────────── */}
        <div className="text-center mt-10">
          <a
            href="https://maps.app.goo.gl/bXQawBcBifkTH7NF7"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[var(--color-primary-mid)] hover:text-[var(--color-gold)] font-semibold text-sm transition-colors"
            aria-label="View all 146 reviews on Google Maps"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            View all 146 reviews on Google
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}