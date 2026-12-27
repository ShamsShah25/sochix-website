export function SectionHeading({ id, title, children, className = "" }: { id: string; title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 id={id} className="text-h2">{title}</h2>
      {children && <p className="mt-4 max-w-[52ch] text-lead text-soft">{children}</p>}
    </div>
  );
}
