export default function Monogram({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-label="Shubhayu Sengupta monogram"
      role="img"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="11"
        stroke="url(#mg)"
        strokeWidth="1.5"
      />
      <text
        x="50%"
        y="52%"
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="20"
        fontWeight={600}
        fill="url(#mg)"
        letterSpacing="0.5"
      >
        SS
      </text>
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="48" y2="48">
          <stop stopColor="#EBC97E" />
          <stop offset="1" stopColor="#CFA24E" />
        </linearGradient>
      </defs>
    </svg>
  );
}
