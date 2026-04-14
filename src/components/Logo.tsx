export default function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="13" className="text-gold/40" />
        <path
          d="M10 24 L10 13 L16 7 L22 13 L22 24"
          className="text-gold"
          strokeLinejoin="round"
        />
        <line x1="16" y1="7" x2="16" y2="24" className="text-gold/60" />
      </svg>
      <span className="font-display text-xl tracking-wide text-cream">
        Lionsgate
      </span>
    </a>
  );
}
