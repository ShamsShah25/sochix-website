"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site-nav";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => { document.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
        className="-mr-2 grid size-11 place-items-center rounded-md hover:bg-ink/5">
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <LazyMotion features={domAnimation} strict>
        <AnimatePresence>
          {open && (
            <m.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: reduce ? 0 : -8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}
              className="absolute inset-x-0 top-full border-b border-ink/10 bg-paper shadow-lg shadow-ink/10">
              <ul className="shell py-3">
                {nav.map((n) => (
                  <li key={n.href} className="border-b border-ink/10 last:border-0"><a href={n.href} onClick={() => setOpen(false)} className="flex min-h-13 items-center text-lg font-semibold">{n.label}</a></li>
                ))}
              </ul>
            </m.nav>
          )}
        </AnimatePresence>
      </LazyMotion>
    </div>
  );
}
