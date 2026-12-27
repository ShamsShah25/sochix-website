import Link from "next/link";

/** `trail` ends with the current page, which has no link. */
export function Breadcrumb({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-soft">
      <ol className="flex flex-wrap items-center gap-2">
        {[{ name: "Home", href: "/" }, ...trail].map((c, i) => (
          <li key={c.name} className="flex items-center gap-2" aria-current={c.href ? undefined : "page"}>
            {i > 0 && <span aria-hidden="true" className="text-white/40">/</span>}
            {c.href ? <Link href={c.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:text-white hover:underline">{c.name}</Link> : c.name}
          </li>
        ))}
      </ol>
    </nav>
  );
}
