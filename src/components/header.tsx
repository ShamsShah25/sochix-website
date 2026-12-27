import { nav } from "@/content/site-nav";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { MobileMenu } from "@/components/mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a plain anchor keeps in-page scrolling native */}
        <a href="/#home" aria-label="SochiX home" className="flex rounded-sm"><Logo /></a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="nav-link inline-flex min-h-11 items-center font-medium">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/#contact" className="!min-h-11 !px-5 max-[359px]:hidden">Let&apos;s Talk</ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
