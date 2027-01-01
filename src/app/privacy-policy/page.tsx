import { JsonLd } from "@/components/json-ld";
import { LegalContact, LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { pageData } from "@/lib/structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

const description = "What SochiX collects through this website's contact form and WhatsApp links, why we collect it, where it is kept, and how to have your details removed.";
export const metadata = pageMetadata({ path: "/privacy-policy", title: "Privacy Policy", description, image: "home" });

export default function Privacy() {
  return (
    <>
      <JsonLd data={pageData("WebPage", "/privacy-policy", "Privacy Policy", description)} />
      <LegalPage title="Privacy Policy" updated="1 January 2027" intro="We collect only what we need to reply to you. Here is exactly what that means." sections={[
        { title: "What we collect", text: "When you send the contact form or the project planner, we store your name, email address, company (if you give it), the service you chose and your message. We also store a scrambled (hashed) form of your IP address, which we use only to stop spam. We don't store the IP address itself." },
        { title: "Why we collect it", text: "We use these details to reply to you and discuss your project. We don't sell them or use them for advertising." },
        { title: "WhatsApp", text: "The WhatsApp links open a chat with our business number in WhatsApp. Nothing is sent until you press send there. We then see your number, your profile name and what you write. WhatsApp is run by Meta and handles messages under its own privacy policy." },
        { title: "Where it's kept", text: "The website is hosted by Vercel, and form messages are stored in a Neon Postgres database in the United States. If email alerts are switched on, a copy of your message passes through our email provider. Vercel also keeps standard technical logs of visits to run and protect the site." },
        { title: "Cookies and storage", text: "This website doesn't set advertising or analytics cookies. Your browser remembers, until you close the tab, that you have already seen the WhatsApp card, so it doesn't open again by itself. Site search runs in your browser, and what you type there isn't sent to us." },
        { title: "Your choices", text: "You can ask us for a copy of your message, or to correct or delete it, at any time." },
        { title: "Contact", text: <LegalContact email={site.email} whatsapp={whatsappUrl("Hello SochiX Team! I have a question about my data.")}>Do you have a question about your data?</LegalContact> },
      ]} />
    </>
  );
}
