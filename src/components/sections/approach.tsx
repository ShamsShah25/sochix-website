import { SectionHeading } from "@/components/ui/section-heading";
import { approach } from "@/content/approach";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section bg-white">
      <div className="shell">
        <SectionHeading id="approach-title" title="Our approach" />
        <ol className="mt-6 grid grid-cols-2 gap-x-5 gap-y-7 sm:mt-8 lg:grid-cols-4">
          {approach.map((step, i) => (
            <li key={step.title} className="reveal border-t-2 border-ink pt-3">
              <p className="text-[0.9375rem] font-semibold text-electric" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-h3">{step.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-slate sm:text-base">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
