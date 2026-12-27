import { HeroStage } from "@/components/three/hero-stage";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[max(38rem,100svh)] flex-col justify-end overflow-hidden lg:justify-center">
      <div className="absolute inset-x-0 top-0 -z-10 h-[65%] lg:h-full">
        <HeroStage />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-night to-transparent lg:h-1/4" />
      </div>
      <div className="shell pb-10 pt-[min(45svh,25rem)] sm:pt-[min(52svh,34rem)] sm:pb-16 lg:pb-12 lg:pt-28">
        <h1 id="hero-title" className="rise text-display"><span className="block lg:max-w-[8ch]">Building Intelligence.</span> <span className="block lg:max-w-[12ch]">Engineering the&nbsp;Future.</span></h1>
        <p className="rise mt-5 max-w-[46ch] lg:max-w-[33ch] xl:max-w-[46ch] text-lead text-[#cdd4f6] [animation-delay:80ms] lg:mt-7">We transform ambitious ideas into intelligent digital products through software engineering, AI, automation, and cybersecurity.</p>
        <div className="rise mt-7 flex flex-col gap-3 [animation-delay:160ms] sm:flex-row lg:mt-9">
          <ButtonLink href="/contact">Start a Project</ButtonLink>
          <ButtonLink href="#services" variant="secondary">Explore Our Capabilities</ButtonLink>
        </div>
      </div>
    </section>
  );
}
