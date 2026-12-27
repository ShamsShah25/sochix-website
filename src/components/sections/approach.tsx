import Image from "next/image";
import art from "@/art/approach.webp";
import { SectionHeading } from "@/components/ui/section-heading";
import { approach } from "@/content/approach";
import { weave } from "@/lib/weave";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section overflow-hidden bg-ink text-white">
      <div className="shell">
        <SectionHeading id="approach-title" title="Our approach" light>
          Every project follows the same four steps, whether it&apos;s a one-page website or a custom platform.
        </SectionHeading>
        <Image src={art} alt="" sizes="82rem" className="mt-16 hidden h-auto w-full lg:block" />
        <ol className="mt-14 grid gap-y-12 lg:mt-2 lg:grid-cols-4 lg:gap-y-0">
          {approach.map((step, i) => (
            <li key={step.title} className="relative pl-24 lg:pl-0">
              {/* On small screens the strands run down the side: loose at the start, one band at delivery. */}
              <div aria-hidden="true" className="absolute inset-y-0 -bottom-12 left-0 w-14 lg:hidden">
                {weave.intelligenceColors.map((c, k) => (
                  <span key={c} className="absolute inset-y-0 w-1 rounded-full" style={{ background: `linear-gradient(90deg, color-mix(in oklab, ${c}, white 35%), ${c} 45%, color-mix(in oklab, ${c}, black 45%))`, left: `${26 + (k - 3) * [8, 6, 4.8, 3.6][i]}px` }} />
                ))}
              </div>
              <div className="lg:mt-4 lg:pr-8">
                <p className="text-lead font-semibold text-cyan" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-h3">{step.title}</h3>
                <p className="mt-2 max-w-[30ch] text-white/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
