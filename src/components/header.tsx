import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ServicesMenu } from "@/components/services-menu";
import { ButtonLink } from "@/components/ui/button";
import { NavLink } from "@/components/nav-link";
import { SiteSearch } from "@/components/search/site-search";
import { nav } from "@/content/site-nav";

export function Header() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-40 border-b border-white/10">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="SochiX home" className="flex min-h-11 items-center rounded-sm"><Logo light className="h-6 sm:h-7" /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => n.href === "/services"
              ? <ServicesMenu key={n.href} />
              : <li key={n.href}><NavLink href={n.href}>{n.label}</NavLink></li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <SiteSearch />
          <ButtonLink href="/start" className="!min-h-11 !px-4 text-[0.9375rem] !gap-0 whitespace-pre sm:!px-5">Start<span className="max-[24rem]:hidden"> a Project</span></ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
