import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What SochiX collects through the contact form on this website, why, and how to have it removed.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy policy | SochiX" },
};

const sections: [string, string][] = [
  ["What we collect", "When you send the contact form, we store your name, email address, company (if you give it), the service you chose and your message. We also store a scrambled (hashed) form of your IP address, which we use only to stop spam. We don't store the IP address itself."],
  ["Why we collect it", "We use these details to reply to you and discuss your project. We don't sell them or use them for advertising."],
  ["Where it's kept", "The website is hosted by Vercel and messages are stored in a Neon Postgres database in the United States. If email notifications are switched on, a copy of your message passes through our email provider. Vercel also keeps standard technical logs of visits to run and protect the site."],
  ["Cookies", "This website doesn't set advertising or analytics cookies."],
  ["Your choices", "You can ask us for a copy of your message, or to correct or delete it, at any time."],
];

export default function Privacy() {
  return (
    <article className="section shell">
      <h1 className="text-h2">Privacy policy</h1>
      <p className="mt-4 text-slate">Last updated 27 December 2026</p>
      <div className="mt-12 max-w-[66ch] space-y-10">
        {sections.map(([title, text]) => (
          <section key={title}><h2 className="text-h3">{title}</h2><p className="mt-3 text-slate">{text}</p></section>
        ))}
        <section>
          <h2 className="text-h3">Contact</h2>
          <p className="mt-3 text-slate">
            {site.email ? <>Email <a className="font-semibold text-electric underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></> : <>Use the <Link className="font-semibold text-electric underline underline-offset-4" href="/#contact">contact form</Link></>} for any question about your data.
          </p>
        </section>
      </div>
    </article>
  );
}
