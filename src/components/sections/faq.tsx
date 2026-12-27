import { Plus } from "lucide-react";
import { faq } from "@/content/faq";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
        <h2 id="faq-title" className="text-h2 max-w-[12ch]">Questions people ask first</h2>
        <div className="border-t border-ink/20">
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-ink/20">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl font-semibold">{f.q}</h3>
                <Plus className="size-6 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-[62ch] pb-7 text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
