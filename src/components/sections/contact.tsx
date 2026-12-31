import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Contact({ service, title, text = "Rough notes are fine. We'll reply by email.", message, heading: H = "h2" }: { service?: string; title: string; text?: string; message?: string; heading?: "h1" | "h2" }) {
  const option = "rim flex min-h-20 items-center gap-4 rounded-2xl bg-white/[0.05] px-5 transition-colors hover:bg-white/10";
  return (
    <section id="contact" aria-labelledby="contact-title" className={H === "h1" ? "pb-20 lg:pb-32" : "section"}>
      <div className="shell grid gap-x-16 gap-y-9 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <H id="contact-title" className={H === "h1" ? "text-h1" : "text-h2"}>{title}</H>
          <p className="mt-4 max-w-[44ch] text-lead text-soft">{text}</p>
          <ul className="mt-8 grid max-w-lg gap-3">
            <li><a href={whatsappUrl(message)} target="_blank" rel="noopener" className={option}><WhatsAppIcon className="size-7 shrink-0 text-[#25d366]" /><span className="font-semibold">Chat on WhatsApp<span className="block font-normal text-soft">Opens a chat with our team</span></span></a></li>
            {site.email && <li><a href={`mailto:${site.email}`} className={option}><Mail className="size-7 shrink-0 text-ice" aria-hidden="true" /><span className="font-semibold">Send an email<span className="block font-normal text-soft">{site.email}</span></span></a></li>}
          </ul>
        </div>
        <ContactForm service={service} />
      </div>
    </section>
  );
}
