import { weave } from "@/lib/weave";

/** Decorative. Strands draw in once on load; people who ask for reduced motion see them finished. */
export function Weave({ className }: { className?: string }) {
  const strands = (paths: string[], colors: string[], kind: string) =>
    paths.map((d, k) => (
      <g key={kind + k}>
        {kind === "b" && <path d={d} stroke="var(--color-paper)" strokeWidth="25" className="weave-line" pathLength="1" style={{ animationDelay: `${0.12 + k * 0.05}s` }} />}
        <path d={d} stroke={colors[k]} strokeWidth="15" className="weave-line" pathLength="1" style={{ animationDelay: `${(kind === "b" ? 0.12 : 0) + k * 0.05}s` }} />
      </g>
    ));
  return (
    <svg viewBox="-500 -500 1000 1000" className={className} aria-hidden="true" fill="none" overflow="visible">
      {strands(weave.technology, weave.technologyColors, "a")}
      {strands(weave.intelligence, weave.intelligenceColors, "b")}
      <g className="weave-bridges">
        {weave.bridges.map(({ gap }) => <path key={gap} d={gap} stroke="var(--color-paper)" strokeWidth="25" />)}
        {weave.bridges.map(({ d, k }) => <path key={d} d={d} stroke={weave.technologyColors[k]} strokeWidth="15" />)}
      </g>
    </svg>
  );
}
