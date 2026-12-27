import {
  BoxGeometry, CatmullRomCurve3, CylinderGeometry, ExtrudeGeometry, Group, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShadowMaterial, Shape,
  SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3, type BufferGeometry, type Object3D, type WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { weave } from "@/lib/weave";
import { createMark } from "./mark";
import { glossy, keyLight, PALETTE as C, studioLight } from "./studio";

/** The seven service objects. Used only by scripts/art to render still images, never shipped to visitors. */
type Vec = [number, number, number];
const put = (g: BufferGeometry, color: string, at: Vec = [0, 0, 0], turn: Vec = [0, 0, 0]) => {
  const m = new Mesh(g, glossy(color)); m.position.set(...at); m.rotation.set(...turn); m.castShadow = m.receiveShadow = true; return m;
};
const slab = (w: number, h: number, d: number, r: number, color: string, at?: Vec, turn?: Vec) => put(new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)), color, at, turn);
const disc = (r: number, d: number, color: string, at?: Vec) => { const m = put(new CylinderGeometry(r, r, d, 64), color, at, [Math.PI / 2, 0, 0]); return m; };
/** A plate with properly rounded corners in its face, whatever its thickness. */
function plate(w: number, h: number, d: number, r: number, color: string, at?: Vec, turn?: Vec) {
  const s = new Shape(), x = -w / 2, y = -h / 2, b = Math.min(0.9, d / 3); r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y).lineTo(x + w - r, y).absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false).lineTo(x + w, y + h - r).absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
    .lineTo(x + r, y + h).absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false).lineTo(x, y + r).absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  const g = new ExtrudeGeometry(s, { depth: d - 2 * b, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 4, curveSegments: 20 }); g.translate(0, 0, -d / 2 + b);
  return put(g, color, at, turn);
}
/** Raised line drawing: a stroked path turned into a solid. Coordinates are y-up, centred by the caller. */
function line(points: [number, number][], width: number, d: number, color: string, at?: Vec) {
  const flat = points.map((p) => new Vector2(...p));
  const outline = new Group();
  flat.forEach((p, i) => {
    outline.add(put(new CylinderGeometry(width / 2, width / 2, d, 24), color, [p.x, p.y, 0], [Math.PI / 2, 0, 0]));
    const q = flat[i + 1]; if (!q) return;
    outline.add(put(new BoxGeometry(p.distanceTo(q), width, d), color, [(p.x + q.x) / 2, (p.y + q.y) / 2, 0], [0, 0, Math.atan2(q.y - p.y, q.x - p.x)]));
  });
  if (at) outline.position.set(...at); return outline;
}
const tube = (points: Vec[], r: number, color: string) => put(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p)), false, "catmullrom", 0.35), 400, r, 20), color);
const check = (size: number, color: string, at: Vec) => line([[-0.42 * size, 0], [-0.1 * size, -0.32 * size], [0.45 * size, 0.34 * size]], size * 0.2, 3, color, at);
function mark(size: number, at: Vec, bar: string, strands: string) {
  const g = new Group(), m = createMark({ bar: glossy(bar), strands: glossy(strands) });
  m.position.y = -50; g.add(m); g.scale.set(size / 100, size / 100, size / 160); g.position.set(...at); return g;
}
function group(at: Vec, turn: Vec, ...items: Object3D[]) { const g = new Group(); g.add(...items); g.position.set(...at); g.rotation.set(...turn); return g; }

type Art = { items: Object3D[]; look: Vec; from: Vec; fov: number; shadow: string; strength: number };
const front = { look: [0, 40, 0] as Vec, from: [0, 78, 330] as Vec, fov: 20, shadow: "#1a2470", strength: 0.24 };

export const art: Record<string, () => Art> = {
  "web-development": () => ({
    ...front, shadow: "#060b52", strength: 0.42,
    items: [
      group([-42, 47, -34], [0, 0.42, 0], plate(104, 70, 5, 6, "#5d68ff"), plate(44, 5, 3, 2, "#c9ceff", [-22, 25, 3])),
      group([6, 43, 4], [0, -0.36, 0],
        plate(138, 84, 6, 7, C.white), plate(138, 13, 7, 6, C.ink, [0, 35.5, 0.4]), disc(2.1, 2, C.cyan, [-61, 35.5, 4]), disc(2.1, 2, "#8b93c9", [-54, 35.5, 4]), disc(2.1, 2, "#8b93c9", [-47, 35.5, 4]),
        plate(50, 7.5, 4, 2, C.ink, [-34, 14, 4]), plate(38, 7.5, 4, 2, C.ink, [-40, 3, 4]), plate(54, 3.6, 3, 1.5, "#cdd4f2", [-32, -9, 3.6]), plate(27, 11, 6, 3, C.electric, [-45.5, -24, 6]),
        plate(50, 58, 4, 5, C.mist, [34, -6, 3.6]), mark(42, [34, -6, 14], C.electric, C.cyan)),
      group([84, 26, 40], [0, -0.55, 0], plate(34, 34, 7, 8, C.cyan), check(20, C.white, [0, 1, 5])),
    ],
  }),
  "mobile-app-development": () => ({
    ...front, from: [0, 82, 330], fov: 20.5,
    items: [
      group([-27, 47, -14], [0, 0.4, 0.0], plate(48, 94, 7, 10, "#c5cdf1"), plate(43, 89, 7.4, 8, C.white, [0, 0, 0.5]), plate(30, 6, 3, 2, C.ink, [-3, 32, 4.5]), plate(36, 26, 5, 5, C.cyan, [0, 12, 5]), plate(36, 7, 3, 3, C.mist, [0, -10, 4.5]), plate(24, 7, 3, 3, C.mist, [-6, -21, 4.5])),
      group([24, 47, 16], [0, -0.42, 0], plate(48, 94, 7, 10, C.ink), plate(43, 89, 7.4, 8, C.electric, [0, 0, 0.5]), plate(15, 4, 3, 2, C.ink, [0, 39, 4.5]), disc(6, 4, C.white, [-12, 25, 5]), plate(18, 4, 3, 1.5, C.white, [7, 28, 4.5]), plate(12, 4, 3, 1.5, "#a9b0ff", [4, 21, 4.5]),
        plate(46, 19, 6, 6, C.white, [5, 3, 15]), plate(22, 4, 3, 1.5, C.ink, [1, 6, 18.5]), plate(14, 4, 3, 1.5, "#b9c2ea", [-3, -1, 18.5]), plate(9, 9, 3, 3, C.cyan, [19, 3, 18.5]),
        plate(37, 13, 5, 6, C.cyan, [0, -21, 6]), plate(22, 4, 3, 2, "#a9b0ff", [0, -36, 4.5])),
    ],
  }),
  "agentic-ai": () => {
    const sat = (at: Vec, turn: number, icon: Object3D) => group(at, [0, turn, 0], plate(32, 26, 7, 6, "#26337f"), icon);
    return { ...front, look: [0, 42, 0], from: [0, 90, 380], fov: 21, shadow: "#000000", strength: 0.5, items: [
      put(new SphereGeometry(27, 64, 48), C.electric, [0, 46, 0]), mark(27, [0, 46, 27], C.white, C.cyan),
      put(new TorusGeometry(46, 1.5, 20, 160), C.cyan, [0, 46, 0], [1.78, 0.26, 0]), put(new TorusGeometry(58, 1.1, 20, 160), C.violet, [0, 46, 0], [1.9, -0.28, 0]),
      put(new SphereGeometry(4.6, 32, 24), C.cyan, [42, 31, 14]), put(new SphereGeometry(3.6, 32, 24), C.violet, [-56, 33, 6]),
      sat([-78, 68, -8], 0.4, new Group().add(plate(18, 3.4, 3, 1.4, C.cyan, [0, 4, 4]), plate(12, 3.4, 3, 1.4, C.white, [-3, -4, 4]))),
      sat([80, 72, -10], -0.4, line([[-9, -5], [-3, 2], [2, -2], [9, 6]], 3, 3, C.cyan, [0, 0, 4])),
      sat([-82, 18, 14], 0.4, new Group().add(...[6, 0, -6].map((y) => plate(17, 4, 3, 1.6, y ? C.cyan : C.white, [0, y, 4])))),
      sat([82, 20, 14], -0.4, check(15, C.white, [0, 0, 4])),
    ] };
  },
  "ai-automation": () => {
    const coin = (at: Vec) => group(at, [0, -0.25, 0], disc(13, 7, C.white), check(13, C.electric, [0, 0, 4]));
    return { look: [12, 36, 0], from: [-26, 112, 470], fov: 17.4, shadow: "#0c5a70", strength: 0.26, items: [
      tube([[-84, 38, 0], [-40, 38, 0], [6, 38, 0]], 2.1, C.ink), tube([[0, 38, 0], [34, 40, 0], [44, 64, 0], [66, 66, 0], [119, 66, 0]], 2.1, C.ink), tube([[0, 38, 0], [34, 36, 0], [44, 16, 0], [66, 15, 0], [119, 15, 0]], 2.1, C.ink),
      put(new SphereGeometry(5, 32, 24), C.electric, [-66, 38, 0]), put(new SphereGeometry(5, 32, 24), C.electric, [39, 53, 0]), put(new SphereGeometry(5, 32, 24), C.electric, [39, 26, 0]),
      group([-104, 38, 0], [0, 0.3, 0], plate(44, 34, 9, 6, C.white), line([[-15, 8], [0, -4], [15, 8]], 3, 3, C.electric, [0, 0, 5])),
      slab(50, 54, 30, 9, C.ink, [-20, 38, 0]), mark(34, [-20, 38, 18], C.white, C.cyan),
      group([82, 66, 0], [0, -0.1, 0], plate(48, 29, 12, 6, C.electric), disc(4.6, 4, C.white, [-12, 4, 7]), plate(14, 6, 4, 3, C.white, [-12, -6, 7]), plate(16, 3.6, 3, 1.5, C.white, [10, 4, 6.6]), plate(11, 3.6, 3, 1.5, C.cyan, [7.5, -4, 6.6])),
      group([82, 15, 0], [0, -0.1, 0], plate(48, 29, 12, 6, C.violet), ...[8, 13, 10, 18].map((h, i) => plate(5, h, 5, 1.4, i === 3 ? C.cyan : C.white, [-13 + i * 9, h / 2 - 9.5, 7]))),
      coin([130, 66, 0]), coin([130, 15, 0]),
    ] };
  },
  cybersecurity: () => {
    const shield = (k: number, d: number, color: string, z: number) => {
      const s = new Shape(); s.moveTo(0, 46 * k).bezierCurveTo(12 * k, 38 * k, 26 * k, 34 * k, 38 * k, 34 * k).lineTo(38 * k, 2 * k).bezierCurveTo(38 * k, -24 * k, 18 * k, -40 * k, 0, -48 * k).bezierCurveTo(-18 * k, -40 * k, -38 * k, -24 * k, -38 * k, 2 * k).lineTo(-38 * k, 34 * k).bezierCurveTo(-26 * k, 34 * k, -12 * k, 38 * k, 0, 46 * k);
      const g = new ExtrudeGeometry(s, { depth: d, bevelSize: 2, bevelThickness: 2, bevelSegments: 6, curveSegments: 32 }); g.translate(0, 0, -d / 2); return put(g, color, [0, 0, z]);
    };
    return { ...front, look: [0, 47, 0], items: [
      group([0, 50, 0], [0, -0.42, 0], shield(1, 12, C.electric, 0), shield(0.76, 5, "#4d5aff", 7), line([[-15, -2], [-4, -14], [18, 13]], 8, 7, C.white, [0, 0, 13])),
      put(new TorusGeometry(56, 2.6, 24, 180), C.cyan, [0, 47, 0], [1.8, 0.22, 0]),
      put(new SphereGeometry(6, 32, 24), C.violet, [52, 36, 14]), slab(19, 19, 19, 4, C.mist, [-68, 9.5, 20], [0, 0.5, 0]), slab(13, 13, 13, 3, C.ink, [70, 6.5, 18], [0, 0.3, 0]),
    ] };
  },
  "software-development": () => {
    const layer = (y: number, color: string, ...on: Object3D[]) => group([0, y, 0], [-Math.PI / 2, 0, Math.PI / 4], plate(74, 74, 10, 12, color), ...on);
    return { look: [0, 33, 0], from: [0, 190, 300], fov: 19, shadow: "#3a2380", strength: 0.28, items: [
      layer(6, C.ink), layer(29, C.violet, ...[-20, 0, 20].map((x) => disc(4, 3, C.cyan, [x, -27, 6]))),
      layer(54, C.white), group([0, 61, 0], [-Math.PI / 2, 0, 0], line([[-17, 12], [-31, 0], [-17, -12]], 6, 6, C.electric), line([[17, 12], [31, 0], [17, -12]], 6, 6, C.electric), line([[6, 15], [-6, -15]], 6, 6, C.cyan)),
    ] };
  },
  "digital-marketing": () => ({
    ...front, look: [4, 44, 0], from: [4, 82, 370], fov: 19.5, shadow: "#1b0a66", strength: 0.42,
    items: [group([0, 0, 0], [0, 0.34, 0],
      plate(132, 23, 11, 11.5, C.white, [0, 78, 12]), group([-51, 79, 18], [0, 0, 0], put(new TorusGeometry(4.6, 1.4, 16, 48), C.ink), line([[3.6, -3.6], [7, -7]], 2.8, 2.8, C.ink)), plate(50, 5, 3, 2, C.ink, [-10, 78, 18]), plate(23, 15, 6, 7.5, C.cyan, [50, 78, 17.5]),
      plate(124, 27, 8, 6, C.white, [4, 46, 6]), plate(16, 16, 5, 4, C.electric, [-43, 46, 11]), plate(56, 5, 3, 2, C.electric, [0, 50, 11]), plate(72, 4, 3, 1.6, "#cdd4f2", [8, 41, 11]),
      plate(124, 25, 8, 6, "#a58bff", [4, 15, -4]), plate(16, 14, 4, 4, "#c9b8ff", [-43, 15, 1]), plate(50, 4.4, 3, 1.6, "#e2d8ff", [-3, 15, 1])),
      group([66, 24, 40], [0, -0.35, 0], ...[14, 24, 38].map((h, i) => plate(11, h, 11, 3, [C.cyan, "#6fe0f4", C.white][i], [-15 + i * 15, h / 2 - 24, 0])))],
  }),
  contact: () => {
    const m = createMark({ bar: glossy(C.white), strands: glossy(C.cyan) }); m.rotation.y = 0.62;
    return { look: [10, 47, 0], from: [0, 84, 330], fov: 21, shadow: "#070d63", strength: 0.45, items: [m] };
  },
  // Seven loose strands that gather, step by step, into one solid bar.
  approach: () => {
    const gaps = [15, 10, 6.4, 3.4], items: Object3D[] = [];
    weave.intelligenceColors.forEach((color, k) => {
      const o = 3 - k, points: Vec[] = [];
      for (let i = 0; i <= 240; i++) {
        const x = i / 60, step = Math.min(3, Math.floor(x)), into = Math.min(1, Math.max(0, (x - step - 0.55) / 0.45)), ease = into * into * (3 - 2 * into);
        const gap = gaps[step] + ((gaps[step + 1] ?? gaps[3]) - gaps[step]) * ease;
        points.push([(x - 2) * 152, o * gap, Math.cos(o + x * 1.4) * gap * 0.55]);
      }
      const strand = tube(points, 2.7, color); strand.castShadow = strand.receiveShadow = false; items.push(strand);
    });
    return { look: [0, 0, 0], from: [0, 60, 1400], fov: 4.42, shadow: "#000000", strength: 0, items };
  },
};

export function renderArt(renderer: WebGLRenderer, name: string, width: number, height: number) {
  const a = art[name](), scene = new Scene();
  scene.environment = studioLight(renderer);
  scene.add(...a.items);
  const floor = new Mesh(new PlaneGeometry(1400, 1400), new ShadowMaterial({ color: a.shadow, opacity: a.strength }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  keyLight(scene, -60, 210, 130, 190, 12).shadow.mapSize.set(2048, 2048);
  const camera = new PerspectiveCamera(a.fov, width / height, 10, 1500);
  camera.position.set(...a.from); camera.lookAt(...a.look);
  renderer.render(scene, camera);
}
