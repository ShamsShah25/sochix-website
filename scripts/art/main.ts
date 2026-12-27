import { createHeroStage } from "@/three/hero-stage";
import { renderArt } from "@/three/objects";
import { createRenderer } from "@/three/studio";

const canvas = document.querySelector("canvas")!;
const renderer = createRenderer(canvas);
const shoot = (w: number, h: number, draw: () => void) => { renderer.setPixelRatio(1); renderer.setSize(w, h); draw(); return canvas.toDataURL("image/png"); };
declare global { interface Window { hero: (w: number, h: number, x?: number, y?: number) => string; service: (name: string, w: number, h: number) => string } }
window.hero = (w, h, x = 0, y = 0) => shoot(w, h, () => { const s = createHeroStage(renderer); s.size(w, h); s.pose(x, y); s.render(); });
window.service = (name, w, h) => shoot(w, h, () => renderArt(renderer, name, w, h));
document.title = "ready";
