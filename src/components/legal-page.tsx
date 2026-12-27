import Image from "next/image";
import hero from "@/art/lost.webp";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export type LegalSection = { title: string; text: React.ReactNode };

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  const id = (t: string) => t.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <article>
      <header className="relative isolate overflow-hidden">
        <div className="melt-l absolute inset-y-0 right-0 -z-10 w-full opacity-50 lg:w-3/5 lg:opacity-100"><Image src={hero} alt="" fill sizes="(min-width: 64rem) 60vw, 130vw" preload className="object-cover" /></div>
        <div className="shell pb-14 pt-32 lg:pb-24 lg:pt-44"><Breadcrumb trail={[{ name: title }]} /><h1 className="mt-5 text-h1">{title}</h1><p className="mt-5 max-w-[50ch] text-lead text-[#cdd4f6]">{intro}</p><p className="mt-4 text-soft">Last updated {updated}</p></div>
      </header>
      <div className="shell grid gap-14 pb-24 lg:grid-cols-[18rem_1fr] lg:pb-36">
        <nav aria-label="On this page" className="hidden self-start lg:sticky lg:top-28 lg:block"><ul>{sections.map((s) => <li key={s.title}><a href={`#${id(s.title)}`} className="inline-flex min-h-9 items-center text-soft underline-offset-4 hover:text-white hover:underline">{s.title}</a></li>)}</ul></nav>
        <div className="max-w-[68ch]">{sections.map((s) => <section key={s.title} aria-labelledby={id(s.title)} className="border-t border-white/15 py-8 first:border-0 first:pt-0"><h2 id={id(s.title)} className="text-h3 scroll-mt-28">{s.title}</h2><div className="mt-3 space-y-3 text-[1.0625rem] leading-relaxed text-soft [&_a]:font-semibold [&_a]:text-ice [&_a]:underline [&_a]:underline-offset-4">{typeof s.text === "string" ? <p>{s.text}</p> : s.text}</div></section>)}</div>
      </div>
    </article>
  );
}

export function LegalContact({ email, whatsapp, children }: { email: string | null; whatsapp: string; children: string }) {
  return <p>{children} {email && <>Email <a href={`mailto:${email}`}>{email}</a> or </>}message us on <a href={whatsapp} target="_blank" rel="noopener">WhatsApp</a>.</p>;
}
