import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/contact";
import { ButtonLink } from "@/components/ui/button";
import { ServicePanel } from "@/components/ui/panels";
import { Photo } from "@/components/ui/photo";
import { getService, services } from "@/content/services";
import { serviceData, toJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.metaTitle, description: s.metaDescription, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "SochiX", locale: "en_US", url, title: `${s.metaTitle} | SochiX`, description: s.metaDescription, images: ["/opengraph-image.png"] },
    twitter: { card: "summary_large_image", title: `${s.metaTitle} | SochiX`, description: s.metaDescription, images: ["/opengraph-image.png"] },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(serviceData(s)) }} />
      <div className="shell pb-14 pt-5 lg:pb-20">
        <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-slate">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{s.title}</li>
          </ol>
        </nav>
        <div className="mt-3 grid items-center gap-8 lg:mt-6 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
          <div>
            <h1 className="text-display !text-[clamp(2rem,1.5rem+2.4vw,3.5rem)]">{s.heading}</h1>
            <p className="mt-4 max-w-[52ch] text-lead text-slate sm:mt-6">{s.intro[0]}</p>
            <ButtonLink href="#contact" className="mt-6 max-sm:w-full">Start a Project</ButtonLink>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-mist ring-1 ring-ink/10">
            <Photo name={s.slug} alt={s.imageAlt} sizes="(min-width: 64rem) 40rem, 100vw" priority />
            <ServicePanel slug={s.slug} />
          </div>
        </div>
      </div>

      <section aria-labelledby="included" className="section bg-white">
        <div className="shell grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.08fr]">
          <div>
            <h2 id="included" className="text-h2">What&apos;s included</h2>
            <p className="mt-3 max-w-[52ch] text-slate">{s.intro[1]}</p>
            <h3 className="mt-8 text-h3">A good fit if</h3>
            <ul className="mt-3 max-w-[52ch] list-disc space-y-2 pl-5 text-slate marker:text-electric">{s.goodFit.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
          <dl className="border-t border-ink/15">
            {s.capabilities.map((c) => (
              <div key={c.name} className="border-b border-ink/15 py-4"><dt className="text-h3">{c.name}</dt><dd className="mt-0.5 text-slate">{c.detail}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="questions" className="section">
        <div className="shell">
          <h2 id="questions" className="text-h2">Common questions</h2>
          <div className="mt-6 grid gap-x-14 gap-y-7 sm:mt-8 lg:grid-cols-2">
            {s.faq.map((f) => <div key={f.q}><h3 className="text-h3">{f.q}</h3><p className="mt-2 max-w-[62ch] text-slate">{f.a}</p></div>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="related" className="section bg-white">
        <div className="shell">
          <h2 id="related" className="text-h2">Works well with</h2>
          <ul className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-5">
            {s.related.map((slug) => {
              const r = getService(slug)!;
              return (
                <li key={slug} className="group relative rounded-lg p-5 ring-1 ring-ink/12 transition-shadow hover:ring-ink/40">
                  <h3 className="flex items-start justify-between gap-3 text-h3">
                    <Link href={`/services/${slug}`} prefetch={false} className="after:absolute after:inset-0">{r.title}</Link>
                    <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-electric" aria-hidden="true" />
                  </h3>
                  <p className="mt-1.5 text-slate">{r.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Contact service={s.slug} title="Tell us about your project" />
    </>
  );
}
