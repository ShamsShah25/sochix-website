import Image from "next/image";
import { Mark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { founder } from "@/content/site";
import { hasFounderPhoto } from "@/lib/structured-data";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-white">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <h2 id="about-title" className="text-h2 max-w-[14ch]">A new company with a clear job</h2>
          <div className="max-w-[58ch] space-y-5 text-lead text-slate">
            <p>We believe technology should solve real problems, simplify operations, and create meaningful opportunities. SochiX brings together software engineering, artificial intelligence, automation, and digital innovation to help businesses move forward.</p>
            <p>We&apos;re an emerging technology and AI solutions company, and we&apos;re at the start. That means you deal directly with the people building your project.</p>
          </div>
        </div>

        <article aria-labelledby="founder-title" className="mt-20 grid overflow-hidden rounded-2xl bg-paper shadow-[0_40px_80px_-40px_rgb(10_16_54/0.35)] lg:mt-28 lg:grid-cols-[5fr_7fr]">
          <div className="relative aspect-[4/5] max-h-[38rem] w-full bg-mist lg:aspect-auto lg:max-h-none lg:min-h-[34rem]">
            {hasFounderPhoto() ? (
              <Image src={founder.photo} alt={`Portrait of ${founder.name}, founder of SochiX`} fill sizes="(min-width: 64rem) 36rem, 100vw" className="object-cover object-[50%_25%]" />
            ) : (
              <div className="grid h-full place-items-center" aria-hidden="true"><Mark className="w-2/5" /></div>
            )}
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
            <h3 id="founder-title" className="text-h2">{founder.name}</h3>
            <p className="mt-2 text-lead font-semibold text-electric">{founder.role}</p>
            <p className="mt-8 max-w-[32ch] text-h3">{founder.intro}</p>
            <p className="mt-5 max-w-[58ch] text-slate">{founder.bio}</p>
            <div className="mt-9">
              <ButtonLink variant="secondary" href={founder.linkedin} target="_blank" rel="noopener" aria-label="Connect with Founder on LinkedIn (opens in a new tab)">Connect with Founder</ButtonLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
