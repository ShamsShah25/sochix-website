import { Bot, Code2, Globe, Megaphone, ShieldCheck, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, type ServiceSlug } from "@/content/services";
import { ServiceVisual } from "@/components/sections/service-visuals";

const look: Record<ServiceSlug, { icon: LucideIcon; card: string }> = {
  "web-development": { icon: Globe, card: "bg-electric text-white lg:col-span-7" },
  "mobile-app-development": { icon: Smartphone, card: "bg-white text-ink lg:col-span-5" },
  "agentic-ai": { icon: Bot, card: "bg-ink text-white lg:col-span-5" },
  "ai-automation": { icon: Workflow, card: "bg-[#bdeef8] text-ink lg:col-span-7" },
  cybersecurity: { icon: ShieldCheck, card: "bg-white text-ink lg:col-span-4" },
  "software-development": { icon: Code2, card: "bg-[#ddd3ff] text-ink lg:col-span-4" },
  "digital-marketing": { icon: Megaphone, card: "bg-[#5a2fe0] text-white md:col-span-2 lg:col-span-4" },
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="shell">
        <SectionHeading id="services-title" title="Seven services, one team">
          From your first website to AI agents that handle daily work, SochiX covers the whole build for businesses in Pakistan and internationally. Take one service, or let us weave several together.
        </SectionHeading>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {services.map((s) => {
            const { icon: Icon, card } = look[s.slug];
            return (
              <li key={s.slug} id={s.slug} className={`service-card group flex flex-col overflow-hidden rounded-lg ${card}`}>
                <ServiceVisual slug={s.slug} />
                <div className="flex grow flex-col p-6 sm:p-8">
                  <h3 className="flex items-center gap-3 text-h3"><Icon className="size-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />{s.title}</h3>
                  <p className="mt-3 max-w-[52ch] opacity-90">{s.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-1.5 pt-6 text-[0.9375rem] font-medium">
                    {s.capabilities.map((c) => <li key={c} className="capability">{c}</li>)}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
