import { Weave } from "@/components/brand/weave";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="shell relative z-10 pt-14 sm:pt-20 lg:pb-[17.5rem] lg:pt-24">
        <h1 id="hero-title" className="text-display max-w-[13ch]">Building the Future with Technology &amp; Intelligence.</h1>
        <p className="mt-7 max-w-[46ch] text-lead text-slate">
          At SochiX, we transform ideas into powerful digital products through software engineering, intelligent AI solutions, automation, and modern technology.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#contact">Start a Project</ButtonLink>
          <ButtonLink href="#services" variant="secondary">Explore Our Services</ButtonLink>
        </div>
      </div>
      <div className="hero-band"><Weave className="hero-weave" /></div>
    </section>
  );
}
