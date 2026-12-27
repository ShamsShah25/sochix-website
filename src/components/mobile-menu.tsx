"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { serviceLinks } from "@/content/service-links";
import { nav } from "@/content/site-nav";
import { whatsappUrl } from "@/lib/whatsapp";

export function MobileMenu() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [services, setServices] = useState(false);
  const open = openOn === path;
  const button = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenOn(null); button.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => setOpenOn(null);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpenOn(open ? null : path)} className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-white/10">
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <LazyMotion features={domAnimation} strict>
        <AnimatePresence>
          {open && (
            <m.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: reduce ? 0 : -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }}
              className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-night">
              <ul className="shell pb-10 pt-3">
                {nav.map((n) => (
                  <li key={n.href} className="border-b border-white/12">
                    <div className="flex items-center">
                      <Link href={n.href} onClick={close} className="flex min-h-16 grow items-center text-2xl font-semibold tracking-tight">{n.label}</Link>
                      {n.href === "/services" && (
                        <button type="button" aria-expanded={services} aria-controls="mobile-services" onClick={() => setServices(!services)} className="grid size-12 place-items-center rounded-full bg-white/8">
                          <ChevronDown className={`size-5 transition-transform ${services ? "rotate-180" : ""}`} aria-hidden="true" /><span className="sr-only">Show all services</span>
                        </button>
                      )}
                    </div>
                    {n.href === "/services" && services && (
                      <ul id="mobile-services" className="pb-4">
                        {serviceLinks.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} onClick={close} className="flex min-h-12 items-center text-lg text-soft hover:text-white">{s.title}</Link></li>)}
                      </ul>
                    )}
                  </li>
                ))}
                <li className="pt-7"><a href={whatsappUrl()} target="_blank" rel="noopener" className="flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#25d366] font-semibold text-night"><WhatsAppIcon />Chat on WhatsApp</a></li>
              </ul>
            </m.nav>
          )}
        </AnimatePresence>
      </LazyMotion>
    </div>
  );
}
