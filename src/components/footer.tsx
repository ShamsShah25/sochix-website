import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";

export function Footer() {
  const link = "inline-block py-1.5 text-[0.9375rem] leading-snug text-white/75 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="border-t border-white/15 bg-ink text-white">
      <div className="shell grid gap-x-14 gap-y-7 py-10 lg:grid-cols-[1fr_1.08fr] lg:py-14">
        <div>
          <Logo light className="h-6" />
          <p className="mt-3 max-w-[40ch] text-[0.9375rem] text-white/75">{site.tagline} Based in Pakistan, working worldwide.</p>
        </div>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-[2fr_1fr]">
          <nav aria-label="Services">
            <ul className="grid grid-cols-2 gap-x-5">
              {services.map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`} prefetch={false}>{s.title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Company">
            <ul className="grid grid-cols-2 gap-x-5 sm:grid-cols-1">
              <li><a className={link} href={founder.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
              {site.social.map((s) => <li key={s.href}><a className={link} href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
              <li><Link className={link} href="/privacy" prefetch={false}>Privacy policy</Link></li>
            </ul>
          </nav>
        </div>
      </div>
      <p className="shell pb-8 text-[0.875rem] text-white/70">© {new Date().getFullYear()} SochiX. All rights reserved.</p>
    </footer>
  );
}
