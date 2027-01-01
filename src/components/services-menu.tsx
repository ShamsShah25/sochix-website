"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { art } from "@/content/art";
import { serviceLinks } from "@/content/service-links";

/** "Services" is a normal link. The arrow beside it, or hovering, opens the list of all seven. */
export function ServicesMenu() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  // Remembering the page the menu was opened on closes it by itself after a link is followed.
  const open = openOn === path;
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenOn(null); button.current?.focus(); } };
    const outside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpenOn(null); };
    document.addEventListener("keydown", onKey); document.addEventListener("pointerdown", outside); document.addEventListener("focusin", outside);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); };
  }, [open]);

  const hover = (show: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenOn(show ? path : null), show ? 80 : 220);
  };

  return (
    <li ref={root} onPointerEnter={hover(true)} onPointerLeave={hover(false)} className={`flex items-center rounded-full transition-colors hover:bg-white/10 hover:text-white ${path.startsWith("/services") ? "bg-white/10 text-white" : "text-white/80"}`}>
      <Link href="/services" aria-current={path === "/services" ? "page" : undefined} className="inline-flex min-h-11 items-center rounded-full pl-4 pr-1 text-[0.9375rem] font-medium">Services</Link>
      <button ref={button} type="button" aria-expanded={open} aria-controls="services-menu" onClick={() => { window.clearTimeout(timer.current); setOpenOn(open ? null : path); }} className="grid h-11 w-9 place-items-center rounded-full">
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" /><span className="sr-only">All services</span>
      </button>
      {open && (
        <div id="services-menu" className="absolute inset-x-0 top-full pt-2">
          <div className="shell">
            <ul className="rim grid grid-cols-4 gap-2 rounded-3xl bg-deep p-3 shadow-2xl shadow-black/60">
              {serviceLinks.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center gap-4 rounded-2xl p-2.5 transition-colors hover:bg-white/8">
                    <Image src={art[s.slug]} alt="" sizes="96px" className="h-16 w-24 rounded-xl object-cover" />
                    <span className="font-semibold leading-snug">{s.title}</span>
                  </Link>
                </li>
              ))}
              <li><Link href="/services" className="flex h-full min-h-21 items-center rounded-2xl p-5 font-semibold text-ice transition-colors hover:bg-white/8">See all services</Link></li>
            </ul>
          </div>
        </div>
      )}
    </li>
  );
}
