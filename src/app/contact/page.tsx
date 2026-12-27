import { JsonLd } from "@/components/json-ld";
import { Contact } from "@/components/sections/contact";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { pageMetadata } from "@/lib/page-metadata";
import { pageData } from "@/lib/structured-data";

const description = "Tell SochiX about your project by form, WhatsApp or email. Choose a service, describe what you need, and we'll reply with questions and next steps.";
export const metadata = pageMetadata({ path: "/contact", title: "Contact Us and Start a Project", description, image: "contact" });

export default function ContactPage() {
  return (
    <div className="relative isolate pt-28 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[44rem] before:bg-[radial-gradient(55%_75%_at_22%_10%,#1c29b8,transparent)] lg:pt-40">
      <JsonLd data={pageData("ContactPage", "/contact", "Contact", description)} />
      <div className="shell mb-5"><Breadcrumb trail={[{ name: "Contact" }]} /></div>
      <Contact heading="h1" title="Let's talk about your project" text="Rough notes are fine. Use the form and we'll reply by email, or message us on WhatsApp." />
    </div>
  );
}
