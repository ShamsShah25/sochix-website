import Image from "next/image";
import macro from "@/art/macro.webp";
import { ButtonLink } from "@/components/ui/button";

export function About() {
  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-hidden">
      <div className="melt-l absolute inset-y-0 right-0 -z-10 w-full opacity-45 lg:w-3/5 lg:opacity-100">
        <Image src={macro} alt="" fill sizes="(min-width: 64rem) 60vw, 150vw" className="parallax object-cover" />
      </div>
      <div className="shell section lg:py-44">
        <h2 id="about-title" className="reveal text-h2 max-w-[17ch]">Technology should solve real problems, not add new ones.</h2>
        <p className="reveal mt-6 max-w-[46ch] text-lead text-[#cdd4f6]">SochiX is an emerging technology company from Pakistan. We&apos;re a small team, so you talk directly to the people building your project, from the first call to launch.</p>
        <ButtonLink href="/about" variant="secondary" className="mt-8">About SochiX</ButtonLink>
      </div>
    </section>
  );
}
