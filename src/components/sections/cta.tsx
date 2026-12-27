import Image from "next/image";
import close from "@/art/closeup.webp";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/whatsapp";

export function Cta({ title = "Have an idea? Let's build it together.", text = "Tell us what you need in a few lines. Rough notes are fine.", message }: { title?: string; text?: string; message?: string }) {
  return (
    <section aria-labelledby="cta-title" className="section pt-0">
      <div className="shell">
        <div className="rim relative isolate overflow-hidden rounded-[2rem] bg-electric px-6 py-14 sm:p-16 lg:px-20 lg:py-24">
          <Image src={close} alt="" fill sizes="(min-width: 64rem) 80rem, 160vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-night/90 via-night/60 to-transparent max-lg:bg-night/65" />
          <h2 id="cta-title" className="text-h2 max-w-[14ch]">{title}</h2>
          <p className="mt-4 max-w-[44ch] text-lead text-[#dfe4ff]">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Start a Project</ButtonLink>
            <ButtonLink href={whatsappUrl(message)} variant="secondary"><WhatsAppIcon />Chat on WhatsApp</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
