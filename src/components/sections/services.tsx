import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceTile } from "@/components/ui/service-tile";
import { services } from "@/content/services";

/** Two wide, three narrow, two wide: seven tiles without a gap or an orphan. */
const layout = ["lg:col-span-7 lg:h-[33rem]", "lg:col-span-5 lg:h-[33rem]", "lg:col-span-4 lg:h-[27rem]", "lg:col-span-4 lg:h-[27rem]", "lg:col-span-4 lg:h-[27rem]", "lg:col-span-5 lg:h-[33rem]", "sm:max-lg:col-span-2 lg:col-span-7 lg:h-[33rem]"];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section pt-16 lg:pt-24">
      <div className="shell">
        <SectionHeading id="services-title" title="Seven ways we move a business forward">Pick the one you need, or let us connect several.</SectionHeading>
        <ul className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {services.map((s, i) => <ServiceTile key={s.slug} service={s} className={`h-[19rem] sm:h-[25rem] ${layout[i]}`} sizes="(min-width: 64rem) 52rem, (min-width: 40rem) 60vw, 130vw" />)}
        </ul>
      </div>
    </section>
  );
}
