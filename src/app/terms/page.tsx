import { JsonLd } from "@/components/json-ld";
import { LegalContact, LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { pageData } from "@/lib/structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

const description = "The general terms for working with SochiX: how projects start, payment and delivery, changes, who owns the work, confidentiality and responsibility.";
export const metadata = pageMetadata({ path: "/terms", title: "Terms & Conditions", description, image: "home" });

export default function Terms() {
  return (
    <>
      <JsonLd data={pageData("WebPage", "/terms", "Terms & Conditions", description)} />
      <LegalPage title="Terms & Conditions" updated="27 December 2026" intro="The general rules for using this website and working with SochiX. Your written project agreement adds the details." sections={[
        { title: "About these terms", text: "These terms apply to this website and to services provided by SochiX, a technology company based in Pakistan. If your written project agreement says something different, the project agreement applies." },
        { title: "How a project starts", text: "A message through this website, WhatsApp or email is an enquiry, not a contract. A project starts when both sides have agreed in writing on the scope, price, timing and payment schedule." },
        { title: "Payment", text: "Prices, currency, payment stages and any deposit are set out in the project agreement. Costs from other companies, such as domains, hosting, app store accounts, software licences and advertising, are paid by the client unless we agree otherwise in writing." },
        { title: "Delivery", text: "We work to the dates in the project agreement. They depend on receiving content, access and feedback on time. If something is likely to be late, we tell you and agree a new date." },
        { title: "Changes", text: "You can ask for changes at any time. If a change adds work, we confirm the extra cost and time in writing before starting on it." },
        { title: "Who owns the work", text: <><p>Unless the project agreement says otherwise, the work we create for your project becomes yours once it is paid for in full. Open-source software, fonts, stock images and other third-party material stay under their own licences.</p><p>You confirm that you have the right to use any content you give us. The SochiX name, logo and this website&apos;s design and images belong to SochiX.</p></> },
        { title: "Security testing", text: "We only test systems that you own or have written permission to test, within a scope and time agreed in writing." },
        { title: "Confidentiality", text: "Each side keeps the other's private business information confidential and uses it only for the project." },
        { title: "Responsibility", text: "We carry out our work with reasonable care and skill. We don't guarantee search positions, sales, app store approval or that a system can never be attacked. Neither side is responsible for delays or failures caused by events or services outside its reasonable control. Nothing here limits rights that the law doesn't allow us to limit." },
        { title: "Ending a project", text: "Either side can end a project in writing, as described in the project agreement. Work completed up to that point is paid for and handed over." },
        { title: "Law", text: "These terms follow the laws of Pakistan. We'd always rather solve a disagreement by talking first." },
        { title: "Questions", text: <LegalContact email={site.email} whatsapp={whatsappUrl("Hello SochiX Team! I have a question about your terms.")}>Is something here unclear?</LegalContact> },
      ]} />
    </>
  );
}
