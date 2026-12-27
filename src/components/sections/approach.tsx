import Image from "next/image";
import gates from "@/art/approach.webp";
import { SectionHeading } from "@/components/ui/section-heading";
import { approach } from "@/content/approach";

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="section overflow-hidden">
      <div className="shell"><SectionHeading id="approach-title" title="One clear path from idea to launch" /></div>
      <div className="melt-y relative -mb-6 mt-2 h-60 sm:h-80 lg:-mb-16 lg:h-[30rem]">
        <Image src={gates} alt="" fill sizes="(min-width: 64rem) 100vw, 180vw" className="pan object-cover" />
      </div>
      <ol className="shell relative grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
        {approach.map((step, i) => (
          <li key={step.title}>
            <h3 className="text-h3"><span className="mr-2 text-ice">{i + 1}</span>{step.title}</h3>
            <p className="mt-1.5 max-w-[26ch] text-soft">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
