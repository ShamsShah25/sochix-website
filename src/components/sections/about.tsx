import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { founder } from "@/content/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
        <div className="reveal">
          <h2 id="about-title" className="text-h2">About SochiX</h2>
          <p className="mt-4 max-w-[52ch] text-lead">We believe technology should solve real problems, simplify operations, and create meaningful opportunities.</p>
          <p className="mt-3 max-w-[56ch] text-slate">SochiX is an emerging technology company from Pakistan. We&apos;re a young, small team, so you talk directly to the people building your project, from the first call to launch.</p>
        </div>
        <article aria-labelledby="founder-title" className="reveal flex items-center gap-5 self-start rounded-lg bg-white p-4 ring-1 ring-ink/10 sm:gap-8 sm:p-6">
          <div className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-md bg-mist sm:w-44">
            <Image src={founder.photo} alt={`${founder.name}, founder of SochiX`} fill sizes="(min-width: 40rem) 11rem, 7rem" className="object-cover object-[50%_20%]" />
          </div>
          <div>
            <h3 id="founder-title" className="text-h3">{founder.name}</h3>
            <p className="text-[0.9375rem] font-semibold text-electric">{founder.role}</p>
            <p className="mt-2 max-w-[36ch] text-[0.9375rem] text-slate sm:mt-3 sm:text-base">{founder.intro}</p>
            <a href={founder.linkedin} target="_blank" rel="noopener" aria-label="Connect with the founder on LinkedIn (opens in a new tab)" className="mt-2 inline-flex min-h-8 items-center gap-1 text-[0.9375rem] font-semibold underline-offset-4 hover:underline sm:mt-3">
              LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
