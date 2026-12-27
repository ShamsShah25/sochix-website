import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ButtonLink } from "@/components/ui/button";
import { nav } from "@/content/site-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
      <div className="shell flex h-16 items-center justify-between gap-6">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a plain anchor keeps in-page scrolling native */}
        <a href="/#home" aria-label="SochiX home" className="flex min-h-11 items-center rounded-sm"><Logo className="h-6 sm:h-[1.625rem]" /></a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => <li key={n.href}><a href={n.href} className="nav-link inline-flex min-h-11 items-center text-[0.9375rem] font-medium">{n.label}</a></li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-1.5">
          <ButtonLink href="#contact" className="!min-h-10 !px-4 text-[0.9375rem]">Let&apos;s Talk</ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
