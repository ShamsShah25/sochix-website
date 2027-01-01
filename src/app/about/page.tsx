import Image from "next/image";
import { photos } from "@/content/photos";
import macro from "@/art/macro.webp";
import { JsonLd } from "@/components/json-ld";
import { Cofounder } from "@/components/sections/cofounder";
import { Cta } from "@/components/sections/cta";
import { Founder } from "@/components/sections/founder";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { about } from "@/content/about";
import { pageMetadata } from "@/lib/page-metadata";
import { pageData } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/about", title: about.metaTitle, description: about.metaDescription, image: "about" });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageData("AboutPage", "/about", "About", about.metaDescription)} />
      <section aria-labelledby="page-title" className="relative isolate overflow-hidden">
        <div className="melt-l absolute inset-y-0 right-0 -z-10 w-full max-lg:opacity-50 lg:w-[68%]"><Image src={macro} alt="" fill sizes="(min-width: 64rem) 75vw, 160vw" preload className="settle object-cover" /></div>
        <div className="shell flex min-h-[34rem] flex-col justify-end pb-14 pt-28 lg:min-h-[46rem] lg:pb-28">
          <Breadcrumb trail={[{ name: "About" }]} />
          <h1 id="page-title" className="rise mt-5 text-h1 max-w-[13ch]">A young company with a long view</h1>
          <p className="rise mt-6 max-w-[50ch] text-lead text-[#cdd4f6]">SochiX is an emerging technology company from Pakistan. We build websites, apps, AI agents, automation and secure systems for businesses here and abroad.</p>
        </div>
      </section>
      <div className="shell pt-10"><div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-raise sm:aspect-[21/9]"><Image src={photos.night.src} alt={photos.night.alt} fill sizes="(min-width: 64rem) 80rem, 130vw" className="object-cover" /></div></div>
      <section aria-label="Vision and mission" className="section pb-0">
        <dl className="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
          {[["Our vision", about.vision], ["Our mission", about.mission]].map(([t, d]) => <div key={t} className="reveal"><dt className="font-semibold text-ice">{t}</dt><dd className="mt-3 text-[clamp(1.5rem,1.2rem+1.3vw,2.25rem)] font-medium leading-[1.2] tracking-tight">{d}</dd></div>)}
        </dl>
      </section>
      <section aria-labelledby="different" className="section pb-0">
        <div className="shell">
          <h2 id="different" className="text-h2">What makes us different</h2>
          <ul className="mt-9 grid gap-4 lg:grid-cols-3 lg:gap-5">{about.different.map((d) => <li key={d.title} className="rim reveal rounded-[1.75rem] bg-linear-to-b from-[#18215c] to-deep p-7 lg:min-h-64 lg:p-9"><h3 className="text-h3">{d.title}</h3><p className="mt-3 text-soft">{d.text}</p></li>)}</ul>
        </div>
      </section>
      <Founder full />
      <Cofounder />
      <section aria-labelledby="values" className="section pt-0">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="values" className="text-h2 max-w-[10ch]">What we hold on to</h2>
          <dl className="grid gap-x-12 sm:grid-cols-2">{about.values.map((v) => <div key={v.title} className="border-t border-white/15 py-6"><dt className="text-h3">{v.title}</dt><dd className="mt-1.5 text-soft">{v.text}</dd></div>)}</dl>
        </div>
      </section>
      <Cta />
    </>
  );
}
