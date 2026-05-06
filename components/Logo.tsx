export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden
      role="presentation"
    >
      <defs>
        <linearGradient id="ferrite-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 23 V9 H23"
        stroke="url(#ferrite-logo-grad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M9 16 H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="23" cy="23" r="2.25" fill="currentColor" />
    </svg>
  );
}
