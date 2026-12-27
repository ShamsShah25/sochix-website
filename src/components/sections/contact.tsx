import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/content/site";

export function Contact({ service, title = "Have an Idea? Let's Build It Together." }: { service?: string; title?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-ink text-white">
      <div className="shell grid gap-x-14 gap-y-7 lg:grid-cols-[1fr_1.08fr]">
        <div>
          <SectionHeading id="contact-title" title={title} light>Rough notes are fine. We&apos;ll reply by email.</SectionHeading>
          {site.email && <p className="mt-4 sm:mt-6"><a href={`mailto:${site.email}`} className="inline-flex min-h-8 items-center font-semibold underline underline-offset-4 hover:no-underline">{site.email}</a></p>}
        </div>
        <ContactForm service={service} />
      </div>
    </section>
  );
}
