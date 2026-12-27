import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/content/services";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-white">
      <div className="shell">
        <SectionHeading id="services-title" title="What we do">Seven services, one team, for businesses in Pakistan and worldwide.</SectionHeading>
        <ul className="mt-7 grid gap-x-5 gap-y-8 sm:mt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-12">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} className={i < 3 ? "lg:col-span-4" : "lg:col-span-3"}
              sizes={`(min-width: 64rem) ${i < 3 ? "26rem" : "19rem"}, (min-width: 40rem) 50vw, 100vw`} />
          ))}
        </ul>
      </div>
    </section>
  );
}
