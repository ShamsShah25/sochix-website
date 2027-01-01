import { Plus } from "lucide-react";
import { services } from "@/content/services";

/** The first question of each service, so the answers are written only once. */
const questions = services.map((s) => s.faq[0]);

export function Questions() {
  return (
    <section aria-labelledby="faq-title" className="section">
      <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.5fr]">
        <div><h2 id="faq-title" className="text-h2">Questions people ask first</h2><p className="mt-4 max-w-[36ch] text-lead text-soft">Each service page answers more.</p></div>
        <div className="border-b border-white/15">
          {questions.map((f) => (
            <details key={f.q} name="home-faq" className="group border-t border-white/15">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold leading-snug hover:text-ice [&::-webkit-details-marker]:hidden">{f.q}<Plus className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" /></summary>
              <p className="max-w-[62ch] pb-6 text-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
