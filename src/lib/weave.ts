/**
 * Geometry for the SochiX weave: two ribbons, technology and intelligence, of seven strands each
 * (one per service) that cross over and under each other to form the X.
 */
const N = 7, SPACING = 31, THETA = (60 * Math.PI) / 180, ARM = 365, RADIUS = 230, FAR = 2600;
const cos = Math.cos(THETA), sin = Math.sin(THETA);
const f = (n: number) => +n.toFixed(1);

function strand(k: number, mirror: 1 | -1) {
  const o = (k - (N - 1) / 2) * SPACING;
  const m = [-sin, -cos]; // unit normal towards the bend's centre
  const at = (t: number) => [t * cos + o * m[0], -t * sin + o * m[1]];
  const top = at(FAR), bend = at(-ARM), r = RADIUS - o;
  const q = [-ARM * cos + RADIUS * m[0], ARM * sin + RADIUS * m[1]];
  const p = ([x, y]: number[]) => `${f(x * mirror)} ${f(y)}`;
  // Drawn from the foot upwards, so the animation runs in from the page edges.
  return `M${p([-FAR, q[1] + r])}L${p([q[0], q[1] + r])}A${f(r)} ${f(r)} 0 0 ${mirror === 1 ? 0 : 1} ${p(bend)}L${p(top)}`;
}

/** Short pieces of the first ribbon that pass over the second. */
function bridges() {
  const out: { k: number; gap: string; d: string }[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if ((i + j) % 2) continue;
    const a = (i - 3) * SPACING, b = (j - 3) * SPACING;
    // Crossing of the lines at normal offsets a (ribbon one) and b (its mirror image).
    const x = (b - a) / (2 * sin), y = -(a + b) / (2 * cos);
    const piece = (h: number) => `M${f(x - h * cos)} ${f(y + h * sin)}L${f(x + h * cos)} ${f(y - h * sin)}`;
    out.push({ k: i, gap: piece(16), d: piece(20) }); // The colour runs a little past the gap, so no seam shows.
  }
  return out;
}

export const weave = {
  technology: Array.from({ length: N }, (_, k) => strand(k, 1)),
  intelligence: Array.from({ length: N }, (_, k) => strand(k, -1)),
  bridges: bridges(),
  technologyColors: ["#0a1036", "#111b63", "#1a2695", "#2230c8", "#2a38ff", "#4655ff", "#6472ff"],
  intelligenceColors: ["#19c9ea", "#35b3ef", "#4a9df4", "#5a85f8", "#686ffb", "#725dfd", "#7b4dff"],
};
