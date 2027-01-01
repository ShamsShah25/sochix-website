import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";

const scenes = [
  { photo: photos.packing, title: "Orders that don't need retyping", text: "An order arrives, stock is reserved and the customer is told. Your team packs the box.", href: "/services/business-automation", link: "Business automation" },
  { photo: photos.tailor, title: "Answers while you're busy working", text: "An AI agent looks up the order and drafts the reply. You approve it.", href: "/services/agentic-ai", link: "Agentic AI" },
  { photo: photos.counter, title: "A website that brings people in", text: "Customers find you, see what you sell and order without calling first.", href: "/services/web-development", link: "Web development" },
];

/** Real photographs of everyday work, beside what we'd change about it. */
export function Everyday() {
  return (
    <section aria-labelledby="everyday-title" className="section">
      <div className="shell">
        <h2 id="everyday-title" className="max-w-[20ch] text-h2">Made for the way businesses really work</h2>
        <ul className="mt-9 grid gap-x-5 gap-y-10 md:grid-cols-3 lg:mt-12">
          {scenes.map((s) => (
            <li key={s.href} className="group relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-raise"><Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 48rem) 34vw, 100vw" className="object-cover" /></div>
              <h3 className="mt-5 text-h3">{s.title}</h3>
              <p className="mt-2 max-w-[42ch] text-soft">{s.text}</p>
              <Link href={s.href} prefetch={false} className="mt-3 inline-flex min-h-11 items-center font-semibold text-ice underline-offset-4 after:absolute after:inset-0 group-hover:underline">{s.link}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
