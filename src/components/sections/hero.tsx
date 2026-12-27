import { HeroVisual } from "@/components/hero-visual";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="shell grid items-center gap-8 pb-14 pt-9 sm:pt-14 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pb-24 lg:pt-16">
      <div>
        <h1 id="hero-title" className="text-display max-w-[13ch]">Technology That Moves Your Business Forward.</h1>
        <p className="mt-4 max-w-[46ch] text-lead text-slate sm:mt-6">We build intelligent digital products, AI solutions, and software that help businesses innovate, automate, and grow.</p>
        <div className="mt-6 flex gap-3 sm:mt-8">
          <ButtonLink href="#contact" className="max-sm:grow max-sm:px-3">Start a Project</ButtonLink>
          <ButtonLink href="#services" variant="secondary" className="max-sm:grow max-sm:px-3">Explore Services</ButtonLink>
        </div>
      </div>
      <HeroVisual />
    </section>
  );
}
