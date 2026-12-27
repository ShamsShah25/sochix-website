import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Orbit } from "@/components/orbit";
import { art } from "@/content/art";
import type { Service } from "@/content/services";

export function ServiceTile({ service: s, className = "", sizes, heading: H = "h3" }: { service: Service; className?: string; sizes: string; heading?: "h2" | "h3" }) {
  return (
    <li data-orbit-area className={`tile rim group reveal flex flex-col overflow-hidden rounded-[1.75rem] bg-deep ${className}`}>
      <Orbit slug={s.slug} still={art[s.slug]} alt={s.imageAlt} sizes={sizes} className="art relative min-h-0 grow [mask:linear-gradient(#000_72%,transparent)]" />
      <div className="relative -mt-8 flex items-end justify-between gap-5 p-5 pt-0 sm:p-7 sm:pt-0">
        <div>
          <H className="text-h3"><Link href={`/services/${s.slug}`} prefetch={false} className="after:absolute after:-inset-[60rem] after:z-[2]">{s.title}</Link></H>
          <p className="mt-1.5 max-w-[40ch] leading-snug text-soft">{s.description}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-electric"><ArrowUpRight className="size-5" aria-hidden="true" /></span>
      </div>
    </li>
  );
}
