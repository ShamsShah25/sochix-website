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
        <ol className="mt-14 grid gap-y-12 lg:mt-20 lg:grid-cols-4 lg:gap-y-0">
          {approach.map((step, i) => (
            <li key={step.title} className="relative pl-24 lg:pl-0">
              {/* Strands gather step by step: loose at the start, one solid band at delivery. */}
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-14 max-lg:-bottom-12 lg:relative lg:h-28 lg:w-full">
                {weave.intelligenceColors.map((c, k) => {
                  const gap = [15, 10, 6.5, 4][i], next = [10, 6.5, 4, 4][i];
                  const o = k - 3;
                  return (
                    <span key={c}>
                      <svg className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 112" preserveAspectRatio="none" fill="none">
                        <path d={`M0 ${56 + o * gap}H62C82 ${56 + o * gap} 82 ${56 + o * next} 100 ${56 + o * next}`} stroke={c} strokeWidth="4.5" vectorEffect="non-scaling-stroke" />
                      </svg>
                      <span className="absolute inset-y-0 w-[3px] lg:hidden" style={{ background: c, left: `${28 + o * [8, 6, 4.5, 3][i]}px` }} />
                    </span>
                  );
                })}
              </div>
              <div className="lg:mt-8 lg:pr-8">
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
