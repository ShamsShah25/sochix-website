import Image, { type StaticImageData } from "next/image";
import { Bot, Code2, Globe, Megaphone, ShieldCheck, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, type ServiceSlug } from "@/content/services";
import { Tilt } from "@/components/ui/tilt";
import web from "@/art/web-development.webp";
import mobile from "@/art/mobile-app-development.webp";
import agents from "@/art/agentic-ai.webp";
import automation from "@/art/ai-automation.webp";
import security from "@/art/cybersecurity.webp";
import software from "@/art/software-development.webp";
import marketing from "@/art/digital-marketing.webp";

const look: Record<ServiceSlug, { icon: LucideIcon; art: StaticImageData; card: string }> = {
  "web-development": { icon: Globe, art: web, card: "bg-electric text-white lg:col-span-7" },
  "mobile-app-development": { icon: Smartphone, art: mobile, card: "bg-white text-ink lg:col-span-5" },
  "agentic-ai": { icon: Bot, art: agents, card: "bg-ink text-white lg:col-span-5" },
  "ai-automation": { icon: Workflow, art: automation, card: "bg-[#bdeef8] text-ink lg:col-span-7" },
  cybersecurity: { icon: ShieldCheck, art: security, card: "bg-white text-ink lg:col-span-4" },
  "software-development": { icon: Code2, art: software, card: "bg-[#ddd3ff] text-ink lg:col-span-4" },
  "digital-marketing": { icon: Megaphone, art: marketing, card: "bg-[#5a2fe0] text-white md:col-span-2 lg:col-span-4" },
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="shell">
        <SectionHeading id="services-title" title="Seven services, one team">
          From your first website to AI agents that handle daily work, SochiX covers the whole build for businesses in Pakistan and internationally. Take one service, or combine several in one project.
        </SectionHeading>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {services.map((s) => {
            const { icon: Icon, art, card } = look[s.slug];
            return (
              <Tilt key={s.slug} id={s.slug} className={`flex h-full flex-col rounded-2xl ${card}`}>
                <Image src={art} alt="" sizes="(min-width: 64rem) 44rem, (min-width: 48rem) 24rem, 100vw" className="card-art h-56 w-full object-contain sm:h-64 lg:h-72" />
                <div className="flex grow flex-col p-6 pt-4 sm:p-8 sm:pt-5">
                  <h3 className="flex items-center gap-3 text-h3"><Icon className="size-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />{s.title}</h3>
                  <p className="mt-3 max-w-[52ch] opacity-90">{s.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-1.5 pt-6 text-[0.9375rem] font-medium">
                    {s.capabilities.map((c) => <li key={c} className="capability">{c}</li>)}
                  </ul>
                </div>
              </Tilt>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
