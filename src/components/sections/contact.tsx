import Image from "next/image";
import art from "@/art/contact.webp";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section overflow-hidden bg-electric text-white">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <SectionHeading id="contact-title" title="Have an Idea? Let's Build It Together." light>
            Tell us what you want to build or fix. Rough notes are fine.
          </SectionHeading>
          {site.email && (
            <p className="mt-8 text-lead">Prefer email?<br /><a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4 hover:no-underline">{site.email}</a></p>
          )}
          <Image src={art} alt="" sizes="30rem" className="-ml-16 mt-6 hidden h-auto w-[30rem] max-w-none lg:block" />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
