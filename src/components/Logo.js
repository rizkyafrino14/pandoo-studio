// Tanda Pandoo: huruf "p" dengan titik tujuan di tengahnya (penunjuk arah / panduan).
export function Mark({ className = 'size-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#3D5AFE" />
      <path d="M9 27V13a8 8 0 1 1 8 8h-4" fill="none" stroke="#fff" strokeWidth="3.4" />
      <circle cx="17" cy="13" r="2.4" fill="#fff" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <span className={`flex items-center gap-2.5 text-[1.2rem] tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>
      <Mark />
      <span>
        <span className="font-bold">pandoo</span> <span className="font-normal opacity-60">studio</span>
      </span>
    </span>
  );
}
