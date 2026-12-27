"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import tall from "@/art/hero-tall.webp";
import wide from "@/art/hero.webp";
import type { Shot } from "./hero-scene";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

/** True when 3D would run on a graphics chip. Some browsers draw it on the main processor instead, which freezes the page. */
function canRender() {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const chip = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(chip);
}

/**
 * The finished render shows straight away, everywhere. When the page is idle, the live scene takes over in the same pose.
 * It stays a still image with reduced motion, data saving, little memory or no graphics chip.
 */
export function HeroStage() {
  const box = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState<Shot | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const forced = process.env.NEXT_PUBLIC_FORCE_3D === "1";
    if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wideScreen = matchMedia("(min-width: 64rem)");
    let done = false;
    const start = () => { if (!done && (forced || canRender())) setShot(wideScreen.matches ? "wide" : "tall"); done = true; };
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 400));
    const begin = () => idle(() => start());
    const onSwitch = () => setShot((s) => (s ? (wideScreen.matches ? "wide" : "tall") : s));
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
    wideScreen.addEventListener("change", onSwitch);
    let inView = true;
    const update = () => setActive(inView && !document.hidden);
    const watch = new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); });
    watch.observe(box.current!);
    document.addEventListener("visibilitychange", update);
    return () => { done = true; window.removeEventListener("load", begin); wideScreen.removeEventListener("change", onSwitch); watch.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  const still = `object-cover transition-opacity duration-700 ${ready ? "opacity-0" : ""}`;
  return (
    <div ref={box} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className={`settle absolute inset-0 bg-cover bg-center lg:bg-[72%_50%] ${ready ? "bg-[url(/plate-tall.webp)] lg:bg-[url(/plate.webp)]" : ""}`}>
        <Image src={wide} alt="" fill sizes="(min-width: 64rem) 100vw, 1px" loading="eager" fetchPriority="high" className={`${still} object-[72%_50%] max-lg:hidden`} />
        <Image src={tall} alt="" fill sizes="(min-width: 64rem) 1px, 100vw" loading="eager" fetchPriority="high" className={`${still} lg:hidden`} />
        {shot && <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}><HeroScene shot={shot} active={active} onReady={() => setReady(true)} onSlow={() => { if (process.env.NEXT_PUBLIC_FORCE_3D !== "1") { setReady(false); setShot(null); } }} /></div>}
      </div>
      <div className="unveil absolute inset-0 bg-night" />
    </div>
  );
}
