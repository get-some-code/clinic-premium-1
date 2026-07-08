import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

export default function ServiceCard({ icon, title, description, index = 0 }: ServiceCardProps) {
  return (
    <div
      className="card-premium group relative bg-white rounded-2xl p-6 border border-[var(--color-border)] overflow-hidden cursor-default h-full flex flex-col"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      {/* Hover gradient corner */}
      <div className="absolute top-0 right-0 w-28 h-28 rounded-bl-full bg-gradient-to-bl from-[var(--color-gold-light)] to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none" />

      {/* Icon */}
      <div className="relative w-12 h-12 rounded-xl bg-[var(--color-primary-light)] flex items-center justify-center mb-5 text-[var(--color-primary-mid)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-350 shrink-0">
        {icon}
      </div>

      {/* Content */}
      <h3 className="font-semibold text-[var(--color-text)] text-[15px] mb-2 leading-snug">
        {title}
      </h3>
      <p className="text-[var(--color-text-light)] text-sm leading-relaxed flex-1">
        {description}
      </p>

      {/* Bottom accent sweep */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-dark)] transition-all duration-500 rounded-b-2xl" />
    </div>
  );
}