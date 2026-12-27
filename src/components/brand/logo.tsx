/** The mark is the weave at its smallest: two pairs of strands crossing over and under. */
export const MARK = {
  technology: "M4.1 28.1 16.6 15.6M23.4 8.8 28.1 4.1M11.9 35.9 16.6 31.2M23.4 24.4 35.9 11.9",
  intelligence: "M4.1 11.9 8.8 16.6M15.6 23.4 28.1 35.9M11.9 4.1 24.4 16.6M31.2 23.4 35.9 28.1",
};

export function Mark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none" strokeWidth="6">
      <path d={MARK.technology} stroke={light ? "#ffffff" : "#2a38ff"} />
      <path d={MARK.intelligence} stroke="#19c9ea" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark className="size-8" light={light} />
      <span className="text-[1.375rem] font-bold tracking-[-0.03em]">SochiX</span>
    </span>
  );
}
