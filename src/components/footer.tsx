import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";

export function Footer() {
  const link = "inline-flex min-h-9 items-center text-white/80 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1.6fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-[38ch] text-white/80">A technology and AI solutions company from Pakistan, working with clients at home and abroad.</p>
          <p className="mt-4 font-semibold">{site.tagline}</p>
        </div>
        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="font-semibold">Services</h2>
          <ul className="mt-3 grid gap-x-8 sm:max-md:grid-cols-2 lg:grid-cols-2">
            {services.map((s) => <li key={s.slug}><a className={link} href={`/#${s.slug}`}>{s.title}</a></li>)}
          </ul>
        </nav>
        <nav aria-labelledby="footer-connect">
          <h2 id="footer-connect" className="font-semibold">Connect</h2>
          <ul className="mt-3">
            {site.email && <li><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>}
            <li><a className={link} href={founder.linkedin} target="_blank" rel="noopener">Founder on LinkedIn</a></li>
            {site.social.map((s) => <li key={s.href}><a className={link} href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
            <li><Link className={link} href="/#contact">Contact form</Link></li>
          </ul>
        </nav>
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/15 py-6 text-[0.9375rem] text-white/80">
        <p>© {new Date().getFullYear()} SochiX. All rights reserved.</p>
        <Link className={link} href="/privacy" prefetch={false}>Privacy policy</Link>
      </div>
    </footer>
  );
}
