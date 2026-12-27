import { BufferGeometry, Float32BufferAttribute, Group, Mesh, type Material } from "three";
import { glossy, PALETTE } from "./studio";

/** The logo as a solid object. Same proportions as public/brand: 100 high, 90 wide, centred, standing on y = 0. */
const H = 100, W = 90, LEAN = 58, BAR = 32, STRAND = 13.25, GAP = 5.5;
const BAR_DEPTH = 20, STRAND_DEPTH = 8;

/** Builds a leaning bar from level slices, so both ends are cut flat like the letter. `bend` moves each slice in z. */
function leaning(x0: number, x1: number, width: number, depth: number, round: number, bend: (v: number) => number) {
  const position: number[] = [], index: number[] = [], corner = 6, slices: [number, number][] = [];
  const bevel = 1.3;
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); slices.push([(bevel * (1 - Math.cos(a))) / H, bevel * (1 - Math.sin(a))]); }
  for (let i = 1; i < 80; i++) slices.push([0.013 + (i / 80) * 0.974, 0]);
  for (let i = 4; i >= 0; i--) { const a = (i / 4) * (Math.PI / 2); slices.push([1 - (bevel * (1 - Math.cos(a))) / H, bevel * (1 - Math.sin(a))]); }
  const ring = 4 * (corner + 1);
  for (const [v, inset] of slices) {
    const cx = x0 + (x1 - x0) * v + width / 2 - W / 2, z = bend(v), hw = width / 2 - inset, hd = depth / 2 - inset, r = Math.max(0.05, round - inset);
    for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= corner; i++) {
      const a = ((a0 + i / corner) * Math.PI) / 2;
      position.push(cx + sx * (hw - r) + r * Math.cos(a), v * H, z + sz * (hd - r) + r * Math.sin(a));
    }
  }
  for (let s = 0; s < slices.length - 1; s++) for (let j = 0; j < ring; j++) {
    const a = s * ring + j, b = s * ring + ((j + 1) % ring), c = a + ring, d = b + ring;
    index.push(a, c, b, b, c, d);
  }
  for (const [s, up] of [[0, false], [slices.length - 1, true]] as const) for (let j = 1; j < ring - 1; j++) {
    const o = s * ring; if (up) index.push(o, o + j + 1, o + j); else index.push(o, o + j, o + j + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(position, 3)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

export function createMark(options: { bar?: Material; strands?: Material } = {}) {
  const group = new Group(), bar = options.bar ?? glossy(PALETTE.electric), strands = options.strands ?? glossy(PALETTE.cyan);
  const rise = BAR_DEPTH / 2 + STRAND_DEPTH / 2 + 1.5;
  // Rises to clear the bar in the middle and comes back to the bar's own plane at both ends.
  const arc = (side: 1 | -1, centre: number) => (v: number) => { const d = Math.min(1, Math.abs(v - centre) / 0.47); return side * rise * (0.5 + 0.5 * Math.cos(Math.PI * d)) ** 0.8; };
  const add = (g: BufferGeometry, m: Material) => { const mesh = new Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); };
  add(leaning(0, LEAN, BAR, BAR_DEPTH, 2.2, () => 0), bar);
  const inner = W - STRAND - GAP - STRAND, outer = W - STRAND;
  add(leaning(outer, outer - LEAN, STRAND, STRAND_DEPTH, 2.2, arc(1, 0.6)), strands);
  add(leaning(inner, inner - LEAN, STRAND, STRAND_DEPTH, 2.2, arc(-1, 0.42)), strands);
  return group;
}
