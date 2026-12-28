import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import cutout from "@/art/founder-cutout.webp";
import { Depth } from "@/components/depth";
import { founder } from "@/content/site";

const links = [
  { label: "View my portfolio", href: founder.portfolio },
  { label: "Connect on LinkedIn", href: founder.linkedin },
];

export function Founder({ full = false }: { full?: boolean }) {
  return (
    <section aria-labelledby="founder-title" className="section overflow-hidden">
      <div className="shell">
        <Depth className="rim relative isolate overflow-hidden rounded-[2rem] bg-[radial-gradient(60%_90%_at_72%_45%,#2433d6_0%,#101a63_42%,#080d26_80%)] lg:min-h-[39rem]">
          <svg viewBox="0 0 90 100" aria-hidden="true" className="layer absolute -right-[6%] top-[-6%] -z-10 h-[112%] opacity-40 max-lg:opacity-25 [--z:18] max-lg:-right-1/3 max-lg:h-3/5"><path d="M32 100L51.62 66.17L35.62 38.58L0 100ZM90 0L58 0L47.75 17.67L63.75 45.25Z" fill="#3a49ff" /><path d="M90 100L76.75 100L18.75 0L32 0ZM58 100L71.25 100L54.38 70.91L47.75 82.33ZM13.25 0L0 0L26.25 45.25L32.87 33.83Z" fill="#19c9ea" /></svg>
          <div className="relative z-[1] p-6 pt-8 sm:p-10 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[56%] lg:flex-col lg:justify-between lg:p-14">
            <div>
              <h2 id="founder-title" className="text-h1 max-w-[9ch]">{founder.name}</h2>
              <p className="mt-3 text-lead font-medium text-ice">{founder.role}</p>
            </div>
            <div className="mt-6 max-w-[46ch] lg:mt-0">
              <p className="text-lead text-[#dfe4ff]">{full ? founder.bio : founder.intro}</p>
              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-1">
                {links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white">{l.label}<ArrowUpRight className="size-5" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                ))}
              </div>
            </div>
          </div>
          <Image src={cutout} alt={`${founder.name}, founder of SochiX, in a white shirt, blue tie and sunglasses`} sizes="(min-width: 64rem) 42rem, 100vw"
            className="layer relative mx-auto -mb-1 w-full max-w-[27rem] drop-shadow-[0_24px_50px_rgb(3_6_30/0.65)] [--z:-26] lg:absolute lg:bottom-0 lg:right-[2%] lg:mb-0 lg:w-[45%] lg:max-w-none" />
        </Depth>
      </div>
    </section>
  );
}
