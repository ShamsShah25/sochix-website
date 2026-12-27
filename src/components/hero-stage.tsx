"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import still from "@/art/hero.webp";

/**
 * Shows a finished still straight away. When the page is idle, a live 3D version takes over in the same pose.
 * It stays a still for people who ask for reduced motion or data saving, and on devices without a graphics chip.
 */
export function HeroStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = canvas.current!, box = el.parentElement!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false, stop = () => {};

    const start = async () => {
      const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (!probe) return;
      // Some browsers draw 3D on the main processor when there's no graphics chip. That would freeze the page.
      const info = probe.getExtension("WEBGL_debug_renderer_info");
      const chip = String(probe.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : probe.RENDERER));
      if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(chip)) return;
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      const [{ createRenderer }, { createHeroStage }] = await Promise.all([import("@/three/studio"), import("@/three/hero-stage")]);
      if (stopped) return;
      const renderer = createRenderer(el), stage = createHeroStage(renderer);
      let frame = 0, visible = true, last = 0, time = 0, x = 0, y = 0, toX = 0, toY = 0, frames = 0, spent = 0;

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = box;
        renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 2));
        renderer.setSize(w, h, false); stage.size(w, h); stage.render();
      };
      const tick = (now: number) => {
        const took = now - last, dt = Math.min(0.05, took / 1000); last = now; time += dt;
        // Judge the first frames. Below about 25 a second, go back to the still image for good.
        if (frames < 24) { frames++; if (frames > 4) spent += took; if (frames === 24 && spent / 20 > 40) { setLive(false); stop(); return; } }
        // A slow turn of its own, plus the pointer. Both start from the still's pose.
        const ease = 1 - Math.exp(-dt * 3.5);
        x += (toX + Math.sin(time * 0.45) * 0.55 - x) * ease; y += (toY - y) * ease;
        stage.pose(x, y); stage.render();
        frame = requestAnimationFrame(tick);
      };
      const update = () => {
        cancelAnimationFrame(frame);
        if (visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
      };
      const onPointer = (e: PointerEvent) => { if (e.pointerType === "mouse") { toX = (e.clientX / innerWidth) * 2 - 1; toY = (e.clientY / innerHeight) * 2 - 1; } };
      const onLost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(frame); setLive(false); };
      const watchSize = new ResizeObserver(resize), watchView = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
      watchSize.observe(box); watchView.observe(box);
      document.addEventListener("visibilitychange", update);
      window.addEventListener("pointermove", onPointer, { passive: true });
      el.addEventListener("webglcontextlost", onLost);
      resize(); setLive(true);
      stop = () => {
        cancelAnimationFrame(frame); watchSize.disconnect(); watchView.disconnect();
        document.removeEventListener("visibilitychange", update); window.removeEventListener("pointermove", onPointer); el.removeEventListener("webglcontextlost", onLost);
        renderer.dispose();
      };
    };

    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 300));
    const begin = () => idle(() => { start().catch(() => setLive(false)); });
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
    return () => { stopped = true; window.removeEventListener("load", begin); stop(); };
  }, []);

  return (
    <div className="hero-stage" aria-hidden="true">
      <Image src={still} alt="" preload fetchPriority="high" sizes="(min-width: 64rem) 60vw, 36rem" className={`absolute inset-0 size-full transition-opacity duration-300 ${live ? "opacity-0" : ""}`} />
      <canvas ref={canvas} className={`absolute inset-0 size-full transition-opacity duration-300 ${live ? "" : "opacity-0"}`} />
    </div>
  );
}
