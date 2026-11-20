import { cn } from "@/lib/utils"

/** Nerd al portatile: sorrisetto storto e un sopracciglio alzato. */
export function NerdPc({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 72" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M16 56c7-9 15-13 24-13s17 4 24 13v6H16z" fill="#9D000B" />
      <ellipse cx="30" cy="57" rx="4.2" ry="2.4" fill="#F6D2C4" />
      <ellipse cx="50" cy="57" rx="4.2" ry="2.4" fill="#F6D2C4" />

      <rect x="12" y="40" width="56" height="20" rx="2.5" fill="#FDF6EC" stroke="#4A2622" strokeWidth="1.5" />
      <rect x="16" y="43" width="48" height="12" rx="1.2" fill="#EEF0DD" />
      <path d="M20 46.5h16M20 50h22M20 53.5h10" stroke="#778C4F" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M46 46.5h12" stroke="#9D000B" strokeWidth="1.25" strokeLinecap="round" opacity={0.75} />
      <path d="M8 60h64l-4.5 6.5H12.5z" fill="#4A2622" fillOpacity={0.7} />

      <circle cx="40" cy="28" r="17" fill="#F6D2C4" stroke="#4A2622" strokeWidth="1.4" />
      <path
        d="M24.8 25.5C25 15 32 10.5 40.5 10.5c6.2 0 11 2.6 13.2 7.2-2.2-1.2-4.4-.6-5.6 1.2.2-2.8-1.8-5-4.8-5-3.4 0-5.6 2.2-6.2 5-2.2-1.4-4.6-.8-6.4 2.2-2.4-.6-4.6.2-5.9 4.4z"
        fill="#4A2622"
      />

      <path d="M28.4 21.8h8" stroke="#4A2622" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M44.6 21.6c.6-5.2 3.6-7.2 8-4.2"
        stroke="#4A2622"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      <circle cx="33.2" cy="28.4" r="5.4" fill="#FDF6EC" stroke="#4A2622" strokeWidth="1.45" />
      <circle cx="47.4" cy="28.4" r="5.4" fill="#FDF6EC" stroke="#4A2622" strokeWidth="1.45" />
      <path d="M38.5 28.4h3.5" stroke="#4A2622" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M27.7 27.6h-2.3M53 27.6h2.3" stroke="#4A2622" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="34.5" cy="28.8" r="1.4" fill="#4A2622" />
      <circle cx="48.6" cy="28.6" r="1.4" fill="#4A2622" />
      <path d="M30.6 26.6c1.2.7 2.6.7 3.6 0" stroke="#4A2622" strokeWidth="1.05" strokeLinecap="round" />

      <ellipse cx="27" cy="34" rx="2.2" ry="1.2" fill="#E39278" opacity={0.55} />
      <ellipse cx="53.2" cy="33.4" rx="2.2" ry="1.2" fill="#E39278" opacity={0.55} />

      <path
        d="M32.5 37.4h8c1.6 0 2.8-.3 4.2-1.1"
        stroke="#9D000B"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
