export function SectionHeading({ id, title, children, light = false }: { id: string; title: string; children?: React.ReactNode; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-h2">{title}</h2>
      {children && <p className={`mt-5 max-w-[62ch] text-lead ${light ? "text-white/80" : "text-slate"}`}>{children}</p>}
    </div>
  );
}
