export function SectionHeading({ id, title, children, light = false }: { id: string; title: string; children?: React.ReactNode; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-h2">{title}</h2>
      {children && <p className={`mt-3 text-lead ${light ? "text-white/75" : "text-slate"}`}>{children}</p>}
    </div>
  );
}
