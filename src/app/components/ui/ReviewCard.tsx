import StarRating from "./StarRating";

interface ReviewCardProps {
  name: string;
  badge: string;
  rating: number;
  timeAgo: string;
  text: string;
  ownerResponse?: string;
}

const COLORS: [string, string][] = [
  ["#0B1E3D", "#C8A45A"],
  ["#163460", "#F2D98A"],
  ["#10B77F", "#ffffff"],
];

export default function ReviewCard({ name, badge, rating, timeAgo, text, ownerResponse }: ReviewCardProps) {
  const initials = (name ?? "")
    .split(" ")
    .map((n) => n?.[0] ?? "")
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?";

  const [bg, fg] = COLORS[(name?.charCodeAt(0) ?? 0) % COLORS.length];

  return (
    <article className="card-premium group relative bg-white rounded-2xl p-6 border border-[var(--color-border)] flex flex-col h-full">

      {/* Google watermark */}
      <div className="absolute top-5 right-5 opacity-18 group-hover:opacity-38 transition-opacity duration-300" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      </div>

      {/* Avatar + name */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm"
          style={{ backgroundColor: bg, color: fg }}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold text-[var(--color-text)] text-sm leading-tight">{name}</h4>
          <p className="text-[var(--color-text-light)] text-xs mt-0.5 truncate">{badge}</p>
        </div>
      </div>

      {/* Rating + time */}
      <div className="flex items-center gap-2.5 mb-4">
        <StarRating rating={rating} size="sm" />
        <span className="text-[var(--color-text-light)] text-xs">{timeAgo}</span>
      </div>

      {/* Review text */}
      <div className="flex-1 relative">
        <svg className="absolute -top-0.5 -left-0.5 w-5 h-5 text-[var(--color-gold)] opacity-28" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
        </svg>
        <p className="text-[var(--color-text)] text-sm leading-[1.75] pl-5 italic">{text}</p>
      </div>

      {/* Owner response */}
      {ownerResponse && (
        <div className="mt-4 bg-[var(--color-primary-light)] rounded-xl p-4 border-l-2 border-[var(--color-primary-mid)]">
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="w-4 h-4 rounded-full bg-[var(--color-primary)] flex items-center justify-center" aria-hidden="true">
              <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
            </div>
            <p className="text-xs font-semibold text-[var(--color-primary-mid)]">Response from Smile Studio</p>
          </div>
          <p className="text-[var(--color-text)] text-sm leading-relaxed">{ownerResponse}</p>
        </div>
      )}

      {/* Bottom hover line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-dark)] transition-all duration-500 rounded-b-2xl" />
    </article>
  );
}