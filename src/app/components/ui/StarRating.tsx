interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "xs" | "sm" | "md" | "lg";
  showValue?: boolean;
  reviewCount?: number;
  className?: string;
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = "md",
  showValue = false,
  reviewCount,
  className = "",
}: StarRatingProps) {
  const sizeMap = { xs: "w-3 h-3", sm: "w-3.5 h-3.5", md: "w-5 h-5", lg: "w-6 h-6" };
  const textMap = { xs: "text-xs", sm: "text-sm", md: "text-base", lg: "text-lg" };

  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      role="img"
      aria-label={`Rating: ${rating} out of ${maxRating} stars${reviewCount ? `, based on ${reviewCount} reviews` : ""}`}
    >
      <div className="flex gap-0.5">
        {Array.from({ length: maxRating }, (_, i) => {
          const filled = i < Math.floor(rating);
          return (
            <svg
              key={i}
              className={`${sizeMap[size]} ${filled ? "text-[var(--color-rating)]" : "text-gray-200"}`}
              fill={filled ? "currentColor" : "none"}
              stroke={filled ? "none" : "currentColor"}
              strokeWidth={1.5}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
              />
            </svg>
          );
        })}
      </div>
      {showValue && (
        <span className={`font-bold text-[var(--color-text)] ${textMap[size]}`}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className={`text-[var(--color-text-light)] ${textMap[size]}`}>
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}