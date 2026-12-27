import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Orbit } from "@/components/orbit";
import { Cta } from "@/components/sections/cta";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { art } from "@/content/art";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/page-metadata";
import { servicesData } from "@/lib/structured-data";

const description = "Web and mobile development, agentic AI, business automation, cybersecurity, software and digital marketing. See what SochiX offers and the tools we use.";
export const metadata = pageMetadata({ path: "/services", title: "Technology Services in Pakistan & Worldwide", description, image: "services" });

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesData(description)} />
      <div className="shell pb-10 pt-28 lg:pb-16 lg:pt-40">
        <Breadcrumb trail={[{ name: "Services" }]} />
        <h1 className="rise mt-5 text-h1 max-w-[15ch]">Everything a modern business runs on</h1>
        <p className="rise mt-6 max-w-[54ch] text-lead text-soft">Seven services from one team. Start with a single project and add the rest when you need it.</p>
      </div>
      <ul className="shell pb-20 lg:pb-32">
        {services.map((s, i) => (
          <li key={s.slug} data-orbit-area className="group relative grid items-center gap-x-16 gap-y-6 border-t border-white/12 py-10 lg:grid-cols-2 lg:py-16">
            <div className={`tile rim relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[3/2] ${i % 2 ? "lg:order-2" : ""}`}><Orbit slug={s.slug} still={art[s.slug]} alt={s.imageAlt} sizes="(min-width: 64rem) 42rem, 110vw" className="art absolute inset-0" preload={i === 0} /></div>
            <div>
              <h2 className="text-h2"><Link href={`/services/${s.slug}`} prefetch={false} className="after:absolute after:inset-0 after:z-[4]">{s.title}</Link></h2>
              <p className="mt-4 max-w-[52ch] text-lead text-soft">{s.intro[0]}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">{s.capabilities.map((c) => <li key={c.name} className="border-l-2 border-electric pl-3 font-medium">{c.name}</li>)}</ul>
              <p className="mt-6 text-soft">Built with {s.stack.slice(0, 4).join(", ")} and more.</p>
              <p aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-ice">See the service<ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></p>
            </div>
          </li>
        ))}
      </ul>
      <Cta title="Not sure which one you need?" text="Describe the problem. We'll suggest the simplest thing that solves it." />
    </>
  );
}
