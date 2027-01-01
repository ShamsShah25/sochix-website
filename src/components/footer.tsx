import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { serviceLinks } from "@/content/service-links";
import { founder, site } from "@/content/site";
import { nav } from "@/content/site-nav";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  const link = "inline-flex min-h-9 items-center text-soft underline-offset-4 hover:text-white hover:underline";
  const title = "mb-2 font-semibold";
  const out = { target: "_blank", rel: "noopener" };
  return (
    <footer className="border-t border-white/10 bg-deep">
      <div className="shell grid gap-x-10 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.8fr_0.7fr_1fr] lg:py-20">
        <div><Logo light className="h-8" /><p className="mt-5 max-w-[26ch] text-lead text-soft">{site.tagline}</p><p className="mt-3 text-soft">Based in Pakistan, working worldwide.</p></div>
        <nav aria-label="Services"><h2 className={title}>Services</h2><ul className="gap-x-6 lg:columns-2 [&>li]:break-inside-avoid">{serviceLinks.map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`} prefetch={false}>{s.title}</Link></li>)}</ul></nav>
        <nav aria-label="Pages"><h2 className={title}>SochiX</h2><ul>{[...nav, { label: "Plan your project", href: "/start" }].map((n) => <li key={n.href}><Link className={link} href={n.href} prefetch={false}>{n.label}</Link></li>)}</ul></nav>
        <div><h2 className={title}>Get in touch</h2><ul>
          <li><a className={link} href={whatsappUrl()} {...out}>Chat on WhatsApp</a></li>
          {site.email && <li><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>}
          <li><a className={link} href={founder.linkedin} {...out}>Founder on LinkedIn</a></li>
          {site.social.map((s) => <li key={s.href}><a className={link} href={s.href} {...out}>{s.label}</a></li>)}
        </ul></div>
      </div>
      {/* Extra room at the bottom, so the WhatsApp button never covers these links. */}
      <div className="shell flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-white/10 pb-24 pt-5 text-[0.9375rem] text-soft lg:pb-6 lg:pr-32">
        <p className="grow">© {new Date().getFullYear()} SochiX. All rights reserved.</p>
        <Link className={link} href="/privacy-policy" prefetch={false}>Privacy Policy</Link>
        <Link className={link} href="/terms" prefetch={false}>Terms &amp; Conditions</Link>
      </div>
    </footer>
  );
}
