interface Props { className?: string; }

/** Decorative compass-inspired line art (not the logo). */
export default function CompassDecor({ className }: Props) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <circle cx="100" cy="100" r="94" stroke="#FFCE00" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="76" stroke="#FFCE00" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="100" cy="100" r="58" stroke="#FFCE00" strokeWidth="1" />
      <path d="M100 6 L112 88 L194 100 L112 112 L100 194 L88 112 L6 100 L88 88 Z" stroke="#FFCE00" strokeWidth="1.2" />
      <path d="M36 36 L96 96 M164 36 L104 96 M36 164 L96 104 M164 164 L104 104" stroke="#FFCE00" strokeWidth="1" />
    </svg>
  );
}
