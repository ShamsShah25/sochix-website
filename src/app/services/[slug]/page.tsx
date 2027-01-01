import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Orbit } from "@/components/orbit";
import { Contact } from "@/components/sections/contact";
import { ServiceDemo } from "@/components/service/demos";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { art } from "@/content/art";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceData } from "@/lib/structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMetadata({ path: `/services/${s.slug}`, title: s.metaTitle, description: s.metaDescription, image: s.slug }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const message = `Hello SochiX Team! I'm interested in ${s.title}. I'd like to discuss a project.`;
  return (
    <>
      <JsonLd data={serviceData(s)} />
      <section aria-labelledby="page-title" className="relative isolate overflow-hidden">
        <div className="relative -z-10 -mb-14 mt-14 h-[21rem] sm:h-[28rem] lg:absolute lg:-right-[4%] lg:top-[calc(50%+1.5rem)] lg:mb-0 lg:mt-0 lg:aspect-[3/2] lg:h-auto lg:w-[66%] lg:-translate-y-1/2">
          <Orbit slug={s.slug} still={art[s.slug]} alt={s.imageAlt} sizes="(min-width: 64rem) 70vw, 130vw" preload eager className="melt-box settle absolute inset-0" />
        </div>
        <div className="shell pointer-events-none relative pb-12 lg:flex lg:min-h-[min(50rem,92svh)] lg:flex-col lg:justify-center lg:pb-16 lg:pt-32 [&_a]:pointer-events-auto">
          <Breadcrumb trail={[{ name: "Services", href: "/services" }, { name: s.title }]} />
          <h1 id="page-title" className="rise mt-4 text-h1 max-w-[13ch] lg:mt-6">{s.heading}</h1>
          <p className="rise mt-5 max-w-[40ch] text-lead text-[#cdd4f6]">{s.intro[0]}</p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href={`/start?service=${s.slug}`}>Start a Project</ButtonLink><ButtonLink href={whatsappUrl(message)} variant="secondary"><WhatsAppIcon />Ask on WhatsApp</ButtonLink></div>
        </div>
      </section>

      <section aria-labelledby="problems" className="section">
        <div className="shell">
          <h2 id="problems" className="text-h2">Problems we solve</h2>
          <ul className="mt-9 grid gap-4 lg:grid-cols-3 lg:gap-5">{s.problems.map((p) => <li key={p.problem} className="rim reveal rounded-2xl bg-linear-to-b from-[#18215c] to-deep p-7 lg:min-h-60 lg:p-9"><h3 className="text-h3">{p.problem}</h3><p className="mt-3 text-soft">{p.answer}</p></li>)}</ul>
        </div>
      </section>

      <ServiceDemo slug={s.slug} />

      <section aria-labelledby="capabilities" className="section">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="capabilities" className="text-h2">What we can do for you</h2>
            <p className="mt-4 max-w-[46ch] text-soft">{s.intro[1]}</p>
            <h3 className="mt-8 font-semibold">Technology we use</h3>
            <ul className="mt-3 flex max-w-md flex-wrap gap-2">{s.stack.map((t) => <li key={t} className="rounded-full bg-white/8 px-4 py-1.5 text-[0.9375rem] font-medium">{t}</li>)}</ul>
          </div>
          <dl>{s.capabilities.map((c) => <div key={c.name} className="border-t border-white/15 py-6 last:border-b"><dt className="text-h3">{c.name}</dt><dd className="mt-1.5 text-soft">{c.detail}</dd></div>)}</dl>
        </div>
      </section>

      <section aria-labelledby="questions" className="section pt-0">
        <div className="shell">
          <h2 id="questions" className="text-h2">Common questions</h2>
          <div className="mt-8 grid gap-x-14 gap-y-9 lg:grid-cols-3">{s.faq.map((f) => <div key={f.q}><h3 className="text-h3">{f.q}</h3><p className="mt-3 text-soft">{f.a}</p></div>)}</div>
        </div>
      </section>

      <Contact service={s.slug} title="Tell us about your project" message={message} />

      <section aria-labelledby="related" className="section pt-0">
        <div className="shell">
          <h2 id="related" className="text-h2">Works well with</h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-3">
            {s.related.map((slug) => {
              const r = getService(slug)!;
              return (
                <li key={slug} className="tile rim group relative isolate h-52 overflow-hidden rounded-3xl lg:h-64">
                  <Image src={art[slug]} alt="" fill sizes="(min-width: 40rem) 28rem, 100vw" className="art -z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/30 to-transparent" />
                  <h3 className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-h3"><Link href={`/services/${slug}`} prefetch={false} className="after:absolute after:-inset-96 after:z-[2]">{r.title}</Link><ArrowUpRight className="size-6 shrink-0 text-ice" aria-hidden="true" /></h3>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
