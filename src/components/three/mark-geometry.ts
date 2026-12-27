import { BufferGeometry, Float32BufferAttribute } from "three";

/** The logo as a solid object, 5 units high, standing on y = 0. The Blender renders use the same numbers. */
const S = 0.05, H = 100, W = 90, LEAN = 58, STRAND = 13.25, GAP = 5.5, BAR_DEPTH = 20, STRAND_DEPTH = 8;

/** A leaning bar built from level slices, so both ends are cut flat like the letter. `bend` moves each slice in z. */
function leaning(x0: number, x1: number, width: number, depth: number, round: number, bend: (v: number) => number) {
  const position: number[] = [], index: number[] = [], corner = 6, bevel = 1.3, slices: [number, number][] = [];
  const cap = (i: number) => { const a = (i / 4) * (Math.PI / 2); return [(bevel * (1 - Math.cos(a))) / H, bevel * (1 - Math.sin(a))] as const; };
  for (let i = 0; i <= 4; i++) slices.push([...cap(i)]);
  for (let i = 1; i < 80; i++) slices.push([0.013 + (i / 80) * 0.974, 0]);
  for (let i = 4; i >= 0; i--) slices.push([1 - cap(i)[0], cap(i)[1]]);
  const ring = 4 * (corner + 1);
  for (const [v, inset] of slices) {
    const cx = x0 + (x1 - x0) * v + width / 2 - W / 2, z = bend(v), hw = width / 2 - inset, hd = depth / 2 - inset, r = Math.max(0.05, round - inset);
    for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= corner; i++) {
      const a = ((a0 + i / corner) * Math.PI) / 2;
      position.push((cx + sx * (hw - r) + r * Math.cos(a)) * S, v * H * S, (z + sz * (hd - r) + r * Math.sin(a)) * S);
    }
  }
  for (let s = 0; s < slices.length - 1; s++) for (let j = 0; j < ring; j++) {
    const a = s * ring + j, b = s * ring + ((j + 1) % ring), c = a + ring, d = b + ring;
    index.push(a, c, b, b, c, d);
  }
  const top = (slices.length - 1) * ring;
  for (let j = 1; j < ring - 1; j++) index.push(0, j, j + 1, top, top + j + 1, top + j);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(position, 3)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

export function markGeometry() {
  const rise = BAR_DEPTH / 2 + STRAND_DEPTH / 2 + 1.5, outer = W - STRAND, inner = W - STRAND * 2 - GAP;
  // Rises to clear the bar in the middle and returns to the bar's own plane at both ends.
  const arc = (side: 1 | -1, centre: number) => (v: number) => side * rise * (0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, Math.abs(v - centre) / 0.47))) ** 0.8;
  return {
    bar: leaning(0, LEAN, 32, BAR_DEPTH, 2.2, () => 0),
    front: leaning(outer, outer - LEAN, STRAND, STRAND_DEPTH, 2.2, arc(1, 0.6)),
    back: leaning(inner, inner - LEAN, STRAND, STRAND_DEPTH, 2.2, arc(-1, 0.42)),
  };
}
