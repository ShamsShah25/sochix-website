"use client";

import { X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand/logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/whatsapp";

const SHOW_AFTER = 1_800, INVITE_AFTER = 14_000, KEY = "sochix-whatsapp";
// Storage can be blocked. Then the invitation simply isn't shown by itself.
const seen = () => { try { return sessionStorage.getItem(KEY) !== null; } catch { return true; } };
const remember = () => { try { sessionStorage.setItem(KEY, "seen"); } catch { /* nothing to remember */ } };

/**
 * Floating button and welcome card. The card opens by itself at most once per browsing session, only on larger
 * screens, and never takes the keyboard focus when it does. The button always opens it again.
 */
export function WhatsAppWidget() {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const byHand = useRef(false);
  const reduce = useReducedMotion();

  const close = useCallback((refocus = true) => { remember(); setOpen(false); if (refocus && byHand.current) button.current?.focus(); byHand.current = false; }, []);

  useEffect(() => {
    const large = window.matchMedia("(min-width: 48rem)").matches;
    // On phones it also waits for some scrolling, so it never covers the main button on the first screen.
    const reveal = () => { if (large || window.scrollY > window.innerHeight * 0.4) { setShown(true); window.removeEventListener("scroll", reveal); } };
    const show = window.setTimeout(() => { window.addEventListener("scroll", reveal, { passive: true }); reveal(); }, SHOW_AFTER);
    const invite = window.setTimeout(() => {
      const typing = document.activeElement?.closest("form");
      if (!seen() && !typing && window.matchMedia("(min-width: 64rem)").matches) { remember(); setOpen(true); }
    }, INVITE_AFTER);
    return () => { window.clearTimeout(show); window.clearTimeout(invite); window.removeEventListener("scroll", reveal); };
  }, []);

  useEffect(() => {
    if (!open) return;
    if (byHand.current) closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!shown) return null;
  const move = (y: number) => (reduce ? {} : { y });
  return (
    <LazyMotion features={domAnimation} strict>
      <aside aria-label="WhatsApp" className="wa-fab pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {open && (
            <m.div key="card" id="whatsapp-card" role="dialog" aria-labelledby="whatsapp-title" initial={{ opacity: 0, ...move(18) }} animate={{ opacity: 1, ...move(0) }} exit={{ opacity: 0, ...move(10) }} transition={{ duration: reduce ? 0 : 0.28, ease: [0.2, 0.7, 0.2, 1] }}
              className="rim pointer-events-auto w-[min(21.5rem,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-raise shadow-2xl shadow-black/70">
              <div className="flex items-center gap-3 border-b border-white/10 bg-deep py-3 pl-5 pr-3">
                <span className="grid size-11 place-items-center rounded-full bg-night"><Mark light className="h-5" /></span>
                <p id="whatsapp-title" className="grow font-semibold leading-tight">SochiX<span className="block text-sm font-normal text-soft">on WhatsApp</span></p>
                <button ref={closeButton} type="button" onClick={() => close()} className="grid size-11 place-items-center rounded-full hover:bg-white/10"><X className="size-5" aria-hidden="true" /><span className="sr-only">Close</span></button>
              </div>
              <div className="p-5">
                <p className="text-lg font-medium leading-snug">Hello! Welcome to SochiX. How can we help you today?</p>
                <p className="mt-2 text-[0.9375rem] text-soft">Your message goes to our WhatsApp. We&apos;ll reply there as soon as we can.</p>
                <a href={whatsappUrl()} target="_blank" rel="noopener" onClick={() => close(false)} className="mt-5 flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#25d366] font-semibold text-night transition-colors hover:bg-[#4be183]"><WhatsAppIcon />Chat on WhatsApp</a>
              </div>
            </m.div>
          )}
        </AnimatePresence>
        <m.button ref={button} type="button" initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 320, damping: 22 }} whileHover={reduce ? undefined : { scale: 1.07 }}
          aria-expanded={open} aria-controls="whatsapp-card" onClick={() => { if (open) return close(); byHand.current = true; setOpen(true); }}
          className="pointer-events-auto grid size-14 place-items-center rounded-full bg-[#25d366] text-night shadow-[inset_0_1px_0_rgb(255_255_255/0.55),0_12px_36px_-6px_rgb(37_211_102/0.55)] sm:size-15">
          <WhatsAppIcon className="size-7" /><span className="sr-only">{open ? "Close WhatsApp card" : "Contact SochiX on WhatsApp"}</span>
        </m.button>
      </aside>
    </LazyMotion>
  );
}
