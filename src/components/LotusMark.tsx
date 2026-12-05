interface LotusMarkProps {
  className?: string;
}

/**
 * Restrained lotus line-art ornament used sparingly as a subtle motif.
 */
export function LotusMark({ className = 'w-8 h-8' }: LotusMarkProps) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 6C27.5 14 26.8 23.5 32 33C37.2 23.5 36.5 14 32 6Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C24.5 29.5 19.5 22.5 19 14C24.8 16 29.5 22 32 33Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeOpacity="0.82"
      />
      <path
        d="M32 33C39.5 29.5 44.5 22.5 45 14C39.2 16 34.5 22 32 33Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeOpacity="0.82"
      />
      <path
        d="M12 25.5C17.5 33.5 24.5 37 32 37C39.5 37 46.5 33.5 52 25.5C45.5 27.5 38.5 31.5 32 37C25.5 31.5 18.5 27.5 12 25.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeOpacity="0.72"
      />
      <path
        d="M20 42H44"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function EditorialDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-gold ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gold/55" />
      <span className="h-1.5 w-1.5 rotate-45 border border-gold/80" />
      <span className="h-px w-12 bg-gold/55" />
    </div>
  );
}
