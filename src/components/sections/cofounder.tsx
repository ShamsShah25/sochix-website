import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import photo from "@/art/cofounder.webp";
import { cofounder } from "@/content/site";

const links = [
  { label: "View his portfolio", href: cofounder.portfolio },
  { label: "Connect on LinkedIn", href: cofounder.linkedin },
];

export function Cofounder() {
  return (
    <section aria-labelledby="cofounder-title" className="section pt-0">
      <div className="shell">
        <div className="rim reveal grid overflow-hidden rounded-[2rem] bg-linear-to-br from-[#18215c] to-deep lg:grid-cols-[0.8fr_1fr]">
          <Image src={photo} alt={`${cofounder.name}, co-founder of SochiX, in a black suit and round glasses`} sizes="(min-width: 64rem) 36rem, 100vw" className="aspect-square h-full w-full object-cover" />
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:p-14">
            <div>
              <h2 id="cofounder-title" className="text-h1">{cofounder.name}</h2>
              <p className="mt-3 text-lead font-medium text-ice">{cofounder.role}</p>
            </div>
            <div className="max-w-[46ch]">
              <p className="text-lead text-[#dfe4ff]">{cofounder.bio}</p>
              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-1">
                {links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white">{l.label}<ArrowUpRight className="size-5" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
