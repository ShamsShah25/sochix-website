"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ORBIT_FRAMES, TURNABLE } from "@/content/art";

type Props = { slug: string; still: StaticImageData; alt: string; sizes: string; className?: string; preload?: boolean; /** Loads when idle and reacts to the whole page, instead of waiting for the pointer to arrive. */ eager?: boolean };

const MIDDLE = (ORBIT_FRAMES - 1) / 2;

/**
 * A 3D object you can turn. The camera angles are rendered in advance, so glass and metal look right on every
 * device without 3D graphics support. A mouse turns it by moving. A finger turns it by dragging sideways.
 */
export function Orbit({ slug, still, alt, sizes, className = "", preload = false, eager = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = box.current!, view = canvas.current!;
    const area: HTMLElement = eager ? el : (el.closest<HTMLElement>("[data-orbit-area]") ?? el);
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (save || !TURNABLE.includes(slug) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!eager && !mouse) return;
    let frames: HTMLImageElement[] | null = null, stopped = false, raf = 0, at = MIDDLE, to = MIDDLE, drawn = -1, grab: { x: number; at: number } | null = null;

    // Blends the two nearest angles, so eleven frames read as one smooth turn.
    const draw = () => {
      if (!frames || Math.abs(at - drawn) < 0.01) return;
      drawn = at;
      const ctx = view.getContext("2d")!, low = Math.floor(at), mix = at - low;
      ctx.globalAlpha = 1; ctx.drawImage(frames[low], 0, 0);
      if (mix > 0.01 && frames[low + 1]) { ctx.globalAlpha = mix; ctx.drawImage(frames[low + 1], 0, 0); }
    };
    const tick = () => {
      at += (to - at) * 0.14; draw();
      raf = Math.abs(to - at) > 0.02 ? requestAnimationFrame(tick) : 0;
    };
    const aim = (n: number) => { to = Math.min(ORBIT_FRAMES - 1, Math.max(0, n)); if (frames && !raf) raf = requestAnimationFrame(tick); };
    let loading = false;
    const load = async () => {
      if (loading) return;
      loading = true;
      const list = Array.from({ length: ORBIT_FRAMES }, (_, i) => { const img = new window.Image(); img.src = `/orbit/${slug}/${String(i).padStart(2, "0")}.webp`; return img; });
      try { await Promise.all(list.map((i) => i.decode())); } catch { return; }
      if (stopped) return;
      frames = list; view.width = list[0].naturalWidth; view.height = list[0].naturalHeight;
      draw(); setLive(true); aim(to);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        const r = eager ? { left: 0, width: innerWidth } : area.getBoundingClientRect();
        aim(((e.clientX - r.left) / r.width) * (ORBIT_FRAMES - 1));
        if (!eager) { const b = area.getBoundingClientRect(); area.style.setProperty("--x", `${e.clientX - b.left}px`); area.style.setProperty("--y", `${e.clientY - b.top}px`); }
      } else if (grab) aim(grab.at - ((e.clientX - grab.x) / el.clientWidth) * ORBIT_FRAMES * 1.4);
    };
    const onDown = (e: PointerEvent) => { if (e.pointerType !== "mouse") { load(); grab = { x: e.clientX, at: to }; } };
    const onUp = () => { grab = null; };
    const onLeave = (e: PointerEvent) => { if (e.pointerType === "mouse") aim(MIDDLE); };
    const target: HTMLElement | Window = eager && mouse ? window : area;
    target.addEventListener("pointermove", onMove as EventListener, { passive: true });
    area.addEventListener("pointerenter", load); area.addEventListener("pointerleave", onLeave);
    if (eager) { el.addEventListener("pointerdown", onDown); window.addEventListener("pointerup", onUp); window.addEventListener("pointercancel", onUp); }
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 600));
    const begin = () => { if (eager && mouse) idle(() => load()); };
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
    return () => {
      stopped = true; cancelAnimationFrame(raf); window.removeEventListener("load", begin);
      target.removeEventListener("pointermove", onMove as EventListener); area.removeEventListener("pointerenter", load); area.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
    };
  }, [slug, eager]);

  return (
    <div ref={box} className={`${className} ${eager ? "touch-pan-y" : ""}`}>
      <Image src={still} alt={alt} fill sizes={sizes} preload={preload} fetchPriority={preload ? "high" : undefined} placeholder="blur" className="object-cover" />
      <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${live ? "" : "opacity-0"}`} />
    </div>
  );
}
