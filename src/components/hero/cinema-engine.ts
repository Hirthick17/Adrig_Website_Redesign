/* =============================================================================
   ADRIG — Industry City cinema engine
   -----------------------------------------------------------------------------
   Ported as-is from the approved hero.html / assets/adrig-hero/cinema.js.
   Not a video, not WebGL: an authored 3D city with a real perspective camera,
   rendered to a 2D canvas, where `t` (0..1) is the timeline. Every building is
   drawn from coordinates — nothing generated, so nothing to go wrong.

   Eight industry districts on a city grid, the ADRIG tower at the centre, data
   arcs carrying packets between the tower and every district.

   Design language: white glass massing, precision edges, one blue. The buildings are
   white — their volume comes from a vertical falloff on each pane and from real per-face
   luminance, not from tinting the walls. The saturated blue is spent on exactly one object:
   the ADRIG mark, mounted proud of the tower's upper facade and lit. Nothing else blooms.
   ============================================================================= */

import { MARK_ASPECT, MARK_OUTLINES } from "./adrig-mark";

type V3 = { x: number; y: number; z: number };
type Prim = {
  /** 0 quad · 1 line · 2 dot · 3 polyline · 4 text · 5 filled polygon (any vertex count) */
  k: 0 | 1 | 2 | 3 | 4 | 5;
  p: V3[];
  f?: string | null;
  s?: string | null;
  w?: number;
  r?: number;
  t?: string;
  sz?: number;
  /** Ready-made rgba stops, top → bottom in screen space, in place of a flat fill.
      Two stops read as a lit surface; three give glass its sky band, body and floor bounce. */
  grad?: string[];
  /** Pre-mixed [wide, mid] halo colours stroked under the crisp line, so an edge stays
      legible against the white massing. Built once — never allocated in the paint loop. */
  glow?: [string, string];
  /** [colour, blur] for a true canvas bloom around this prim. Reserved for the mark —
      shadowBlur is the one genuinely expensive call in the paint loop. */
  bloom?: [string, number];
  /** Depth bias subtracted from the sort key, in world units — the painter's-algorithm
      equivalent of a polygon offset. Only the facade mark uses one. */
  zb?: number;
  _sp?: { x: number; y: number; z: number; s: number }[];
  _z?: number;
};
type District = { x: number; z: number; label: string; type: string; rise: number };
type CamFrame = { eye: V3; tgt: V3; fov: number };

function V(x: number, y: number, z: number): V3 {
  return { x, y, z };
}
function sub(a: V3, b: V3): V3 {
  return V(a.x - b.x, a.y - b.y, a.z - b.z);
}
function dot(a: V3, b: V3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}
function cross(a: V3, b: V3): V3 {
  return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
}
function norm(a: V3): V3 {
  const l = Math.sqrt(dot(a, a)) || 1;
  return V(a.x / l, a.y / l, a.z / l);
}
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
function lerpV(a: V3, b: V3, t: number): V3 {
  return V(lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t));
}
function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}
function range(t: number, a: number, b: number): number {
  return clamp((t - a) / (b - a), 0, 1);
}
function ease(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const BG = "#F7F9FC";
const INK = "11,18,32";
const BLUE = "14,92,238";
const BLUEL = "91,145,245";
/* The mark's own gradient, sampled off public/logo.jpg: #153f91 → #0d4fd7 → #1463ff. */
const MARK_DEEP = "21,63,145";
const MARK_LIT = "20,99,255";
/* Silhouette and border edges — medium ADRIG blue so all block outlines stay in the
   same blue family as the glass glow and never create a dark/black contrast. */
const EDGE_INK = "100,152,228";
/* The cool the glass falls off toward at its base, where it stops reflecting open sky. */
const GLASS_DEEP = "158,176,204";
function rgba(c: string, a: number): string {
  return "rgba(" + c + "," + (a < 0 ? 0 : a > 1 ? 1 : a).toFixed(3) + ")";
}
/** Lightens ("+" delta) or darkens a "r,g,b" triple toward white/black by `delta` (0..1). */
function shade(c: string, delta: number): string {
  const [r, g, b] = c.split(",").map(Number);
  const target = delta >= 0 ? 255 : 0;
  const k = Math.abs(delta);
  const f = (v: number) => Math.round(v + (target - v) * k);
  return f(r) + "," + f(g) + "," + f(b);
}
/** Blends two "r,g,b" triples, `k` of the way from `c` to `target`. */
function mix(c: string, target: string, k: number): string {
  const a = c.split(",").map(Number);
  const b = target.split(",").map(Number);
  return a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",");
}

const PATH: { t: number; eye: V3; tgt: V3; fov: number }[] = [
  { t: 0.0, eye: V(0, 128, 340), tgt: V(0, 8, 0), fov: 33 },
  { t: 0.13, eye: V(-12, 84, 226), tgt: V(0, 14, 0), fov: 37 },
  { t: 0.34, eye: V(-116, 66, 146), tgt: V(-14, 24, 0), fov: 46 },
  { t: 0.5, eye: V(92, 52, 104), tgt: V(0, 30, 0), fov: 48 },
  { t: 0.63, eye: V(-80, 46, 92), tgt: V(0, 32, 0), fov: 48 },
  { t: 0.79, eye: V(-46, 62, 152), tgt: V(0, 22, 0), fov: 42 },
  { t: 1.0, eye: V(12, 76, 202), tgt: V(0, 18, 0), fov: 38 },
];

function camAt(t: number): CamFrame {
  let i = 0;
  while (i < PATH.length - 2 && t > PATH[i + 1].t) i++;
  const a = PATH[i],
    b = PATH[i + 1];
  const k = ease(range(t, a.t, b.t));
  return { eye: lerpV(a.eye, b.eye, k), tgt: lerpV(a.tgt, b.tgt, k), fov: lerp(a.fov, b.fov, k) };
}

const S = 62;
/* Transport folded into Logistics as one department (the warehouse district
   now carries its own delivery truck) — the (0,S) grid parcel that used to
   hold the separate terminal building is left as open pavement. */
const DISTRICTS: District[] = [
  { x: -S, z: -S, label: "HEALTHCARE", type: "hospital", rise: 0.1 },
  { x: 0, z: -S, label: "FINANCE", type: "bank", rise: 0.13 },
  { x: S, z: -S, label: "DATA & CLOUD", type: "data", rise: 0.16 },
  { x: -S, z: 0, label: "MANUFACTURING", type: "factory", rise: 0.19 },
  { x: S, z: 0, label: "RETAIL", type: "retail", rise: 0.22 },
  { x: -S, z: S, label: "LOGISTICS & TRANSPORT", type: "warehouse", rise: 0.25 },
  { x: S, z: S, label: "ENERGY", type: "energy", rise: 0.31 },
];

function fog(z: number, a: number): number {
  return a * clamp(1 - (z - 250) / 700, 0.5, 1);
}

/** The same arced route every data-flow line and message bubble travels — one district, one curve. */
export function arcPoint(districtIndex: number, u: number): V3 {
  const Dt = DISTRICTS[districtIndex];
  const arc = 16 + (districtIndex % 3) * 4;
  const yy = lerp(36, 14, u) + Math.sin(u * Math.PI) * arc;
  return V(lerp(0, Dt.x, u), yy, lerp(0, Dt.z, u));
}

export function districtCount(): number {
  return DISTRICTS.length;
}
export function districtLabel(i: number): string {
  return DISTRICTS[i].label;
}

const FN: V3[] = [V(0, -1, 0), V(0, 1, 0), V(0, 0, -1), V(0, 0, 1), V(-1, 0, 0), V(1, 0, 0)];
const FT: number[][] = [
  [0, 1, 5, 4],
  [3, 2, 6, 7],
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [0, 4, 7, 3],
  [1, 5, 6, 2],
];

/* White glass. Every wall is white at its head and cools only slightly toward its foot —
   the volume is carried by that vertical falloff, not by tinting the walls blue. The four
   faces still sit a clear step apart from each other so the massing reads as a solid turning
   in space; the near-identical whites they replaced are what made the blocks read as folded card. */
const FACE_SHADE = [
  /* bottom */ "214,222,234",
  /* top    */ "255,255,255",
  /* front  */ "253,254,255",
  /* back   */ "231,238,248",
  /* left   */ "246,250,254",
  /* right  */ "238,244,251",
];
/** Per-face opacity. Glass is never quite opaque — the city behind bleeds through a few percent. */
const FACE_ALPHA = [0.98, 0.97, 0.96, 0.93, 0.95, 0.94];

export class Cinema {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  t = 0;
  labels: Record<string, { x: number; y: number; vis: boolean; s: number }> = {};
  private _prims: Prim[] = [];
  /** Narrow viewport: fewer districts, fewer particles, no edge halos. Set each build. */
  private _compact = false;
  private _onResize: () => void;
  private _ro?: ResizeObserver;
  W = 0;
  H = 0;
  dpr = 1;
  cssW = 0;
  cssH = 0;
  private _cw = 0;
  private _ch = 0;
  eye: V3 = V(0, 0, 0);
  fwd: V3 = V(0, 0, -1);
  right: V3 = V(1, 0, 0);
  up: V3 = V(0, 1, 0);
  focal = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("2D canvas context unavailable");
    this.ctx = ctx;
    this._onResize = this.resize.bind(this);
    window.addEventListener("resize", this._onResize, { passive: true });
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(this._onResize);
      this._ro.observe(canvas);
    }
    this.resize();
  }

  resize(): void {
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(r.width * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.W = w;
    this.H = h;
    this.dpr = dpr;
    this.cssW = r.width;
    this.cssH = r.height;
    this._cw = this.canvas.clientWidth;
    this._ch = this.canvas.clientHeight;
    this.render(this.t);
  }

  private _proj(p: V3): { x: number; y: number; z: number; s: number } | null {
    const v = sub(p, this.eye);
    const z = dot(v, this.fwd);
    if (z < 1) return null;
    const s = this.focal / z;
    return { x: this.W / 2 + dot(v, this.right) * s, y: this.H / 2 - dot(v, this.up) * s, z, s };
  }

  private _quad(a: V3, b: V3, c: V3, d: V3, f: string | null, s: string | null, w?: number): void {
    this._prims.push({ k: 0, p: [a, b, c, d], f, s, w: w || 1 });
  }
  /** Same as _quad, but filled with a soft screen-space vertical gradient instead of a flat colour —
      the difference between a face reading as lit surface vs. flat folded paper. */
  private _quadGrad(
    a: V3,
    b: V3,
    c: V3,
    d: V3,
    grad: string[],
    s: string | null,
    w?: number,
    glow?: [string, string]
  ): void {
    this._prims.push({ k: 0, p: [a, b, c, d], grad, s, w: w || 1, glow });
  }
  private _line(a: V3, b: V3, s: string, w?: number, glow?: [string, string]): void {
    this._prims.push({ k: 1, p: [a, b], s, w: w || 1, glow });
  }
  /** Filled polygon of any vertex count — the mark's faces, which quads can't express. */
  private _shape(pts: V3[], grad: string[], bloom?: [string, number]): void {
    this._prims.push({ k: 5, p: pts, grad, s: null, bloom });
  }
  private _dot(p: V3, r: number, f: string): void {
    this._prims.push({ k: 2, p: [p], r, f });
  }
  private _poly(pts: V3[], s: string, w?: number, glow?: [string, string], bloom?: [string, number]): void {
    this._prims.push({ k: 3, p: pts, s, w: w || 1, glow, bloom });
  }
  private _text(p: V3, str: string, size: number, f: string): void {
    this._prims.push({ k: 4, p: [p], t: str, sz: size, f });
  }

  /**
   * Halo pair for a building silhouette, or undefined when the frame can't afford it.
   * Two extra strokes per visible face is fine for a few dozen solids on desktop and
   * is the first thing to go on a phone, where the district count is already halved.
   */
  private _edgeGlow(a: number, tone = 0): [string, string] | undefined {
    if (this._compact || a < 0.12) return undefined;
    // All glass buildings carry a visible blue halo; the tower gets 2× for hierarchy.
    if (tone <= 0) return [rgba(BLUE, 0.07 * a), rgba(BLUE, 0.17 * a)];
    return [rgba(BLUE, 0.14 * tone * a), rgba(BLUE, 0.28 * tone * a)];
  }

  /**
   * One glass block.
   *
   * `tone` 0 is a district block; 1 is the ADRIG tower, whose edges carry roughly 2.5× the
   * blue so the core reads as the lit object in the city rather than one more massing.
   *
   * The material is four things working together, and removing any one of them is what
   * previously left the blocks looking like folded paper: a three-stop pane gradient
   * (sky at the head, body tone, city bounce at the foot), a real sky reflection banded
   * across the top third, sub-unity opacity so the scene bleeds through a few percent,
   * and blue light — not grey ink — on every silhouette, corner and cornice.
   */
  private _solid(c: V3, s: V3, a: number, edge?: number | null, tone = 0): void {
    const sx = s.x / 2,
      sz = s.z / 2,
      by = c.y - s.y / 2;

    // Ambient occlusion shadow — keep very low so multiple buildings per district
    // don’t stack into visible dark smudges on the ground.
    this._quad(
      V(c.x - sx - 1.8, by + 0.04, c.z - sz - 1.8),
      V(c.x + sx + 1.8, by + 0.04, c.z - sz - 1.8),
      V(c.x + sx + 1.8, by + 0.04, c.z + sz + 1.8),
      V(c.x - sx - 1.8, by + 0.04, c.z + sz + 1.8),
      rgba(INK, 0.03 * a),
      null,
      0
    );

    const x = s.x / 2,
      y = s.y / 2,
      z = s.z / 2;
    const P: V3[] = [
      V(c.x - x, c.y - y, c.z - z),
      V(c.x + x, c.y - y, c.z - z),
      V(c.x + x, c.y + y, c.z - z),
      V(c.x - x, c.y + y, c.z - z),
      V(c.x - x, c.y - y, c.z + z),
      V(c.x + x, c.y - y, c.z + z),
      V(c.x + x, c.y + y, c.z + z),
      V(c.x - x, c.y + y, c.z + z),
    ];
    const e = rgba(EDGE_INK, (edge == null ? 0.2 + tone * 0.14 : edge) * a);
    const eGlow = this._edgeGlow(a, tone);
    for (let i = 0; i < 6; i++) {
      const n = FN[i];
      const fc = V(c.x + n.x * x, c.y + n.y * y, c.z + n.z * z);
      if (dot(n, sub(this.eye, fc)) <= 0) continue;
      const corners: [V3, V3, V3, V3] = [P[FT[i][0]], P[FT[i][1]], P[FT[i][2]], P[FT[i][3]]];
      const base = FACE_SHADE[i];
      if (i >= 2) {
        // Single-pass glassmorphism. The earlier two-pass approach (main gradient 0.90
        // + secondary sky-reflection overlay 0.72) composited to ~97 % opaque white at
        // the building head — overwriting the glass entirely. One pass keeps the look
        // transparent and avoids the overwriting artefact.
        // grad[0] = building top in screen space = sky catchlight.
        // grad[3] = building sill = depth tint.
        const glassEdge = rgba("210,228,255", (0.42 + tone * 0.20) * a);
        this._quadGrad(
          corners[0],
          corners[1],
          corners[2],
          corners[3],
          [
            rgba("255,255,255", 0.70 * a),   // head: sky catchlight
            rgba("225,238,255", 0.36 * a),   // upper body: lit glass
            rgba("210,230,255", 0.14 * a),   // lower body: clear glass
            rgba("185,210,245", 0.28 * a),   // sill: base tint
          ],
          glassEdge,
          1.3,
          eGlow
        );
      } else {
        // Roof and soffit stay flat — they are cladding, not glazing.
        this._quad(corners[0], corners[1], corners[2], corners[3], rgba(base, a), e, 1.2);
      }
    }
    // Vertical corner mullions — bright white core, blue glow on all glass buildings.
    const topY = c.y + y;
    const botY = c.y - y;
    const cornerGlow: [string, string] | undefined = this._compact
      ? undefined
      : tone > 0
      ? [rgba(BLUE, 0.12 * tone * a), rgba(BLUE, 0.26 * tone * a)]
      : [rgba(BLUE, 0.05 * a), rgba(BLUE, 0.14 * a)];
    const corners3D = [
      [V(c.x - x, botY, c.z - z), V(c.x - x, topY, c.z - z)],
      [V(c.x + x, botY, c.z - z), V(c.x + x, topY, c.z - z)],
      [V(c.x - x, botY, c.z + z), V(c.x - x, topY, c.z + z)],
      [V(c.x + x, botY, c.z + z), V(c.x + x, topY, c.z + z)],
    ];
    for (const [bot, top] of corners3D) {
      const fb = V(bot.x - c.x, 0, bot.z - c.z);
      if (dot(fb, sub(this.eye, c)) > 0)
        this._line(bot, top, rgba("255,255,255", (0.88 + tone * 0.12) * a), 1.8, cornerGlow);
    }
    // Cornice — bright lid gives each glass block a sharp, architectural top edge.
    const cor = tone > 0 ? shade(BLUEL, 0.85) : "255,255,255";
    this._line(P[3], P[2], rgba(cor, (0.88 + tone * 0.12) * a), 1.8, cornerGlow);
    this._line(P[7], P[6], rgba(cor, 0.50 * a), 1.5);
    this._line(P[3], P[7], rgba(cor, 0.58 * a), 1.5);
    this._line(P[2], P[6], rgba(cor, 0.50 * a), 1.5);
  }

  private _mass(cx: number, cz: number, w: number, d: number, h: number, a: number, floors?: number): void {
    this._solid(V(cx, h / 2, cz), V(w, h, d), a);
    const n = floors == null ? Math.max(3, Math.round(h / 4.5)) : floors;
    const frontZ = this.eye.z > cz ? 1 : -1;
    const sideX = this.eye.x > cx ? 1 : -1;
    const faceZ = cz + frontZ * (d / 2 + 0.08);
    const faceX = cx + sideX * (w / 2 + 0.08);

    // Spandrels and mullions are drawn in light, not ink: a bright hairline with a pale
    // shadow under it reads as the joint between two panes of glass, where a dark line on a
    // pale wall only ever reads as pencil on paper.
    for (let f = 1; f < n; f++) {
      const y = f * (h / n);
      this._line(V(cx - w / 2 + 0.8, y, faceZ), V(cx + w / 2 - 0.8, y, faceZ), rgba("255,255,255", 0.6 * a), 1.1);
      this._line(V(cx - w / 2 + 0.8, y - 0.22, faceZ), V(cx + w / 2 - 0.8, y - 0.22, faceZ), rgba(EDGE_INK, 0.12 * a), 1);
      this._line(V(faceX, y, cz - d / 2 + 0.8), V(faceX, y, cz + d / 2 - 0.8), rgba("255,255,255", 0.4 * a), 1.1);
    }

    // Vertical window-bay mullions on front face — the defining mark of a real curtain wall
    const cols = Math.max(2, Math.round(w / 5));
    for (let c2 = 1; c2 < cols; c2++) {
      const wx = cx - w / 2 + c2 * (w / cols);
      this._line(V(wx, 0.5, faceZ), V(wx, h - 0.5, faceZ), rgba("255,255,255", 0.42 * a), 1);
    }

    // Lit bays — upper-floor panes that have caught the light, tinted rather than glowing.
    if (h > 14 && n > 3) {
      const winY0 = h * 0.45;
      const winY1 = h * 0.85;
      for (let c2 = 0; c2 < cols - 1; c2++) {
        const wx0 = cx - w / 2 + c2 * (w / cols) + 1;
        const wx1 = wx0 + w / cols - 2;
        this._quadGrad(
          V(wx0, winY0, faceZ), V(wx1, winY0, faceZ),
          V(wx1, winY1, faceZ), V(wx0, winY1, faceZ),
          [rgba(BLUEL, 0.11 * a), rgba(BLUEL, 0.035 * a)],
          null, 0
        );
      }
    }
  }

  private _district(D: District, a: number, live: number): void {
    const x = D.x,
      z = D.z;
    let i: number;

    this._quad(
      V(x - 24, 0.12, z - 24),
      V(x + 24, 0.12, z - 24),
      V(x + 24, 0.12, z + 24),
      V(x - 24, 0.12, z + 24),
      rgba("220,232,250", 0.28 * a),
      rgba("190,215,245", 0.16 * a),
      1.0
    );

    switch (D.type) {
      case "hospital": {
        this._mass(x - 6, z, 20, 16, 26, a);
        this._mass(x + 10, z + 4, 10, 12, 15, a);
        const hz = this.eye.z > z ? 1 : -1;
        this._line(V(x - 6, 20, z + hz * 8.15), V(x - 6, 15, z + hz * 8.15), rgba(BLUE, 0.9 * a), 3);
        this._line(V(x - 8.5, 17.5, z + hz * 8.15), V(x - 3.5, 17.5, z + hz * 8.15), rgba(BLUE, 0.9 * a), 3);
        break;
      }
      case "bank": {
        this._mass(x, z, 28, 20, 4, a, 1);
        this._solid(V(x, 14, z), V(20, 16, 14), a);
        const bz = this.eye.z > z ? 1 : -1;
        for (i = 0; i < 5; i++)
          this._line(V(x - 8 + i * 4, 4.4, z + bz * 7.15), V(x - 8 + i * 4, 20, z + bz * 7.15), rgba("210,228,255", 0.68 * a), 2.2);
        this._solid(V(x, 22.9, z), V(23, 1.8, 17), a);
        break;
      }
      case "data": {
        for (i = 0; i < 4; i++) {
          const dx = x - 9 + (i % 2) * 18,
            dz = z - 9 + Math.floor(i / 2) * 18;
          const hh = 20 + (i % 3) * 7;
          this._mass(dx, dz, 11, 11, hh, a, Math.round(hh / 3.4));
          this._dot(V(dx, hh + 2, dz), 1.5, rgba(BLUE, (0.35 + 0.5 * live) * a));
        }
        break;
      }
      case "factory": {
        this._mass(x - 2, z, 30, 18, 12, a, 2);
        for (i = 0; i < 4; i++) {
          const sx = x - 15 + i * 7.6;
          this._quadGrad(
            V(sx, 12, z - 9),
            V(sx + 3.8, 17.6, z - 9),
            V(sx + 3.8, 17.6, z + 9),
            V(sx, 12, z + 9),
            [rgba("255,255,255", 0.88 * a), rgba("225,240,255", 0.32 * a), rgba("195,218,248", 0.42 * a)],
            rgba("210,228,255", 0.58 * a),
            1.4
          );
          this._quadGrad(
            V(sx + 3.8, 17.6, z - 9),
            V(sx + 7.6, 12, z - 9),
            V(sx + 7.6, 12, z + 9),
            V(sx + 3.8, 17.6, z + 9),
            [rgba("255,255,255", 0.92 * a), rgba("230,242,255", 0.36 * a), rgba("200,222,250", 0.40 * a)],
            rgba("210,228,255", 0.58 * a),
            1.4
          );
        }
        this._solid(V(x + 15, 13, z - 6), V(5, 26, 5), a);
        break;
      }
      case "retail": {
        this._mass(x, z - 3, 28, 14, 11, a, 2);
        this._quad(
          V(x - 15, 12.4, z + 4),
          V(x + 15, 12.4, z + 4),
          V(x + 15, 12.4, z + 11),
          V(x - 15, 12.4, z + 11),
          rgba(BLUE, 0.13 * a),
          rgba(BLUE, 0.4 * a),
          1.2
        );
        for (i = 0; i < 3; i++)
          this._line(V(x - 9 + i * 9, 0.3, z + 10.6), V(x - 9 + i * 9, 12.4, z + 10.6), rgba("200,225,255", 0.65 * a), 1.8);
        break;
      }
      case "warehouse": {
        this._mass(x - 3, z, 32, 20, 11, a, 1);
        const wz = this.eye.z > z ? 1 : -1;
        for (i = 0; i < 4; i++) {
          const bx = x - 15 + i * 8;
          this._quadGrad(
            V(bx, 0.35, z + wz * 10.12),
            V(bx + 5, 0.35, z + wz * 10.12),
            V(bx + 5, 6, z + wz * 10.12),
            V(bx, 6, z + wz * 10.12),
            [rgba("255,255,255", 0.86 * a), rgba("222,236,255", 0.30 * a), rgba("195,218,248", 0.42 * a)],
            rgba("210,228,255", 0.58 * a),
            1.4
          );
        }
        break;
      }
      case "energy": {
        for (i = 0; i < 6; i++) {
          const ry = i * 4.4,
            wA = (15 - i * 1.5) / 2,
            wB = (15 - (i + 1) * 1.5) / 2;
          this._quadGrad(
            V(x - 8 - wA, ry, z - 8 - wA),
            V(x - 8 + wA, ry, z - 8 - wA),
            V(x - 8 + wB, ry + 4.4, z - 8 - wB),
            V(x - 8 - wB, ry + 4.4, z - 8 - wB),
            [rgba("255,255,255", 0.88 * a), rgba("225,240,255", 0.30 * a), rgba("195,218,248", 0.42 * a)],
            rgba("210,228,255", 0.55 * a),
            1.4
          );
          this._quadGrad(
            V(x - 8 + wA, ry, z - 8 - wA),
            V(x - 8 + wA, ry, z - 8 + wA),
            V(x - 8 + wB, ry + 4.4, z - 8 + wB),
            V(x - 8 + wB, ry + 4.4, z - 8 - wB),
            [rgba("255,255,255", 0.92 * a), rgba("230,242,255", 0.34 * a), rgba("200,222,250", 0.40 * a)],
            rgba("210,228,255", 0.55 * a),
            1.4
          );
        }
        this._solid(V(x + 10, 5, z + 7), V(13, 10, 13), a);
        this._solid(V(x + 10, 10.6, z + 7), V(14, 1.4, 14), a);
        break;
      }
    }

    this._text(V(x, 30, z + 26), D.label, 11, rgba(INK, 0.32 * a));
  }

  /**
   * The ADRIG mark as real geometry, mounted proud of the tower's upper facade —
   * the way a building actually wears its identity, and the way the Avengers tower
   * wears its A: not a finial balanced on the roof, but a sign that belongs to the
   * shaft, standing clear of the glass and lit from within.
   *
   * It is not a sprite and not a decal: the silhouette from adrig-mark.ts is expanded to
   * a polygon, given a back plane, and closed with side walls, so the camera's swing
   * across the story turns it and reveals its thickness the way it does the buildings'.
   *
   * The sign spans the top two setbacks and overhangs the narrowest of them, so it never
   * needs the shaft to be wider than it is. The authored camera path stays inside ±42° of
   * azimuth, so the facade chosen below is always +Z in practice — the pick is written out
   * in full only so a re-authored path cannot silently mount the sign on a hidden wall.
   */
  private _mark(a: number, live: number, reveal: number): void {
    if (a <= 0.01 || reveal <= 0.002) return;
    const first = this._prims.length;

    /** Sized off the facade it is mounted on: 89% of the 16.2-wide setback at y 37–44,
        which leaves it overhanging the 12.6-wide setback above — the sign belongs to the
        shaft's shoulders rather than being tucked inside one floor of it. */
    const W = 14.4;
    const H = W / MARK_ASPECT;
    const cy = 43.2;
    /** Distance from the tower axis to the sign's back plane. Setback 3's glass is at
        8.1 and setback 4's at 6.3, so the sign clears both and reads as mounted, not inlaid. */
    const back = 8.7;
    const front = back + 1.8;

    const FACES: { n: V3; r: V3 }[] = [
      { n: V(0, 0, 1), r: V(1, 0, 0) },
      { n: V(0, 0, -1), r: V(-1, 0, 0) },
      { n: V(1, 0, 0), r: V(0, 0, -1) },
      { n: V(-1, 0, 0), r: V(0, 0, 1) },
    ];
    let best = FACES[0],
      bestD = -Infinity;
    for (const f of FACES) {
      const d = f.n.x * this.eye.x + f.n.z * this.eye.z;
      if (d > bestD) {
        bestD = d;
        best = f;
      }
    }
    const N = best.n,
      R = best.r;
    /** Sign-local (u across, v up, depth out) → world. */
    const at = (u: number, v: number, depth: number): V3 =>
      V(R.x * u + N.x * depth, cy + v, R.z * u + N.z * depth);

    // The rim traces the letterform on first, then the faces fill in behind it — the
    // company revealing itself on the building, rather than simply being present.
    const draw = clamp(reveal * 1.45, 0, 1);
    const solid = ease(range(reveal, 0.4, 1));

    // ── Hollywood glass sign face ─────────────────────────────────────────────
    // Four-stop vertical gradient: overhead specular at the very top → bright
    // electric-blue lit body → deep ADRIG navy at the waist → near-black base.
    // This is how a polished extruded letter looks under a hard overhead key light:
    // brilliant catchlight at top, full-saturation hue in the middle two-thirds,
    // dark undercut at the base for weight and depth.
    const faceTop    = rgba("255,255,255",        0.95 * a * solid); // overhead specular
    const faceLitHi  = rgba("80,160,255",         0.90 * a * solid); // lit upper body
    const faceBody   = rgba(MARK_LIT,             1.00 * a * solid); // #1463ff electric blue core
    const faceBase   = rgba(MARK_DEEP,            0.92 * a * solid); // deep navy base — weight
    const face: string[] = [faceTop, faceLitHi, faceBody, faceBase];

    // Deep navy wall — reads as a real machined extrusion, not a coloured shadow.
    const wall = rgba("4,18,52",                  0.95 * a * solid);

    // Two-tier halo: a wide soft outer corona + a tight bright inner ring.
    const halo: [string, string] = [
      rgba("80,160,255",  (0.28 + live * 0.18) * a),  // wide soft corona
      rgba("180,220,255", (0.42 + live * 0.22) * a),  // tight bright inner
    ];

    // Crisp emissive rim — very bright at full live so it reads as a self-lit neon edge.
    const rim = rgba("220,240,255", (0.96 + live * 0.04) * a * draw);

    // Bloom: much larger radius and stronger colour for Hollywood presence.
    // The wide pass creates the surrounding aura; the mark stays readable because
    // the solid face colour is opaque underneath it.
    const bloom: [string, number] | undefined = this._compact
      ? [rgba(MARK_LIT, (0.60 + live * 0.25) * a), 12 + live * 10]
      : [rgba("120,180,255", (0.70 + live * 0.30) * a), 24 + live * 22];


    for (let o = 0; o < MARK_OUTLINES.length; o++) {
      const path = MARK_OUTLINES[o];
      const n = path.length;
      const fp: V3[] = new Array(n);
      const bp: V3[] = new Array(n);
      for (let i = 0; i < n; i++) {
        fp[i] = at(path[i].u * H, path[i].v * H, front);
        bp[i] = at(path[i].u * H, path[i].v * H, back);
      }

      if (solid > 0.01) {
        // Side walls first — only the ones turned toward the camera. The silhouette is
        // wound clockwise in (u,v), so the outward normal is to the right of travel.
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          const du = path[j].u - path[i].u;
          const dv = path[j].v - path[i].v;
          const mid = at(
            ((path[i].u + path[j].u) / 2) * H,
            ((path[i].v + path[j].v) / 2) * H,
            (front + back) / 2
          );
          // In-plane normal (dv, -du), lifted into world space through the sign's basis.
          const wn = V(R.x * dv, -du, R.z * dv);
          if (dot(wn, sub(this.eye, mid)) <= 0) continue;
          this._quad(bp[i], bp[j], fp[j], fp[i], wall, null, 0);
        }
        this._shape(fp, face, bloom);
      }

      // Emissive rim, lifted a hair off the face so the sort can never bury it, and cut
      // back to `draw` while the mark is still writing itself onto the building.
      const lip: V3[] = new Array(n + 1);
      for (let i = 0; i < n; i++) lip[i] = at(path[i].u * H, path[i].v * H, front + 0.05);
      lip[n] = lip[0];
      const keep = Math.max(2, Math.round((n + 1) * draw));
      this._poly(keep >= n + 1 ? lip : lip.slice(0, keep), rim, 1.6, halo, bloom);
    }

    // The sign is mounted on the shaft, so its centroid depth sits inside the shaft's own
    // spread — a sorted painter would let the near setback faces close over it. Biasing the
    // whole sign forward by more than the shaft's half-depth settles that without moving any
    // geometry; 10 units is comfortably clear of the tower and nowhere near the ~45 that
    // separates it from the closest district, which must still occlude it.
    for (let i = first; i < this._prims.length; i++) this._prims[i].zb = 10;
  }

  private _tower(a: number, live: number, reveal: number): void {
    let i: number;
    // Wide podium base — two stepped slabs
    this._solid(V(0, 2, 0), V(52, 4, 52), a, null, 1);
    this._solid(V(0, 6.5, 0), V(40, 5, 40), a, null, 1);

    let y = 11,
      w = 27;
    const fz = this.eye.z > 0 ? 1 : -1;
    // A charge climbing the shaft: each cornice lights as the wave reaches it, so the
    // tower's edges read as switching on in sequence rather than sitting permanently lit.
    const wave = (this.t * 0.75) % 1.35;
    for (i = 0; i < 5; i++) {
      const h = 9.4 - i * 0.7;
      this._solid(V(0, y + h / 2, 0), V(w, h, w), a, null, 1);
      // Vertical mullions on front face — light on glass, matching the district curtain walls
      for (let m = 1; m < 4; m++) {
        const mx = -w / 2 + m * (w / 4);
        this._line(
          V(mx, y + 0.6, fz * (w / 2 + 0.08)),
          V(mx, y + h - 0.6, fz * (w / 2 + 0.08)),
          rgba("255,255,255", 0.5 * a),
          1.2
        );
      }
      // Lit floor band — thin bright stripe at each setback cornice, brightest as the charge passes
      const near = Math.max(0, 1 - Math.abs(wave - i / 5) * 5.5) * live;
      this._line(
        V(-w / 2, y + h, fz * (w / 2 + 0.05)),
        V(w / 2, y + h, fz * (w / 2 + 0.05)),
        rgba("225,238,255", (0.75 + live * 0.25) * a),
        1.8 + near * 1.4,
        this._compact ? undefined : [rgba(BLUE, (0.1 + near * 0.3) * a), rgba(BLUE, (0.2 + near * 0.4) * a)]
      );
      y += h;
      w -= 3.6;
    }

    // Mechanical crown cap, and the mast that now tops the tower — the mark has moved
    // down onto the facade, so the summit keeps the beacon instead.
    this._solid(V(0, y + 1.5, 0), V(w + 6, 3, w + 6), a, null, 1);
    this._line(
      V(0, y + 3, 0),
      V(0, y + 11, 0),
      rgba(EDGE_INK, 0.5 * a),
      1.6,
      this._compact ? undefined : [rgba(BLUE, 0.08 * a), rgba(BLUE, 0.16 * a)]
    );
    this._dot(V(0, y + 11, 0), 2, rgba(BLUE, (0.45 + live * 0.5) * a));

    this._mark(a, live, reveal);
    // Rising particle column removed — the animated arc paths from districts carry
    // the data-flow story; centre-column dots were visually competing with the mark.
  }

  private _build(t: number): void {
    let i: number, j: number;
    this._prims.length = 0;
    this._compact = this.cssW <= 820;
    const districtVisible = (index: number) =>
      !this._compact || index === 0 || index === 3 || index === 6;

    const gridIn = ease(range(t, 0.0, 0.16));
    const reach = 92 + gridIn * 120;
    for (i = -14; i <= 14; i++) {
      const c = i * 15.5;
      if (Math.abs(c) > reach) continue;
      const fade = 1 - Math.abs(c) / (reach + 1);
      const al = 0.075 * fade * (0.55 + gridIn * 0.45);
      this._line(V(c, 0, -reach), V(c, 0, reach), rgba(INK, al), 1);
      this._line(V(-reach, 0, c), V(reach, 0, c), rgba(INK, al), 1);
    }
    const roadIn = ease(range(t, 0.06, 0.24));
    if (roadIn > 0.01) {
      [-31, 31].forEach((o) => {
        this._quad(V(-96, 0.06, o - 5), V(96, 0.06, o - 5), V(96, 0.06, o + 5), V(-96, 0.06, o + 5), rgba(INK, 0.035 * roadIn), null, 0);
        this._quad(V(o - 5, 0.06, -96), V(o + 5, 0.06, -96), V(o + 5, 0.06, 96), V(o - 5, 0.06, 96), rgba(INK, 0.035 * roadIn), null, 0);
      });
    }

    const appr = ease(range(t, 0.005, 0.2));
    if (appr > 0.001 && appr < 0.999) {
      const lanes = [
        { a: V(-150, 0.5, -31), b: V(0, 0.5, -31) },
        { a: V(150, 0.5, 31), b: V(0, 0.5, 31) },
        { a: V(-31, 0.5, 150), b: V(-31, 0.5, 0) },
        { a: V(31, 0.5, -150), b: V(31, 0.5, 0) },
      ];
      for (i = 0; i < lanes.length; i++) {
        const L = lanes[i];
        const k = clamp(appr * 1.35 - i * 0.06, 0, 1);
        if (k <= 0) continue;
        const head = lerpV(L.a, L.b, easeOut(k));
        const tail = lerpV(L.a, L.b, easeOut(Math.max(0, k - 0.24)));
        this._line(tail, head, rgba(BLUE, 0.55 * (1 - appr * 0.35)), 2.2);
        this._dot(head, 2.4, rgba(BLUE, 0.9 * (1 - appr * 0.3)));
      }
      const land = ease(range(t, 0.12, 0.2));
      if (land > 0.01) {
        const rr2 = 34 * land;
        this._line(V(-rr2, 0.5, 0), V(rr2, 0.5, 0), rgba(BLUE, 0.3 * land), 1.6);
        this._line(V(0, 0.5, -rr2), V(0, 0.5, rr2), rgba(BLUE, 0.3 * land), 1.6);
      }
    }

    const conA = ease(range(t, 0.03, 0.2)) * (1 - ease(range(t, 0.28, 0.42)));
    if (conA > 0.01) {
      const R = 88;
      const sq = [V(-R, 0.2, -R), V(R, 0.2, -R), V(R, 0.2, R), V(-R, 0.2, R)];
      for (i = 0; i < 4; i++) {
        const A = sq[i],
          B = sq[(i + 1) % 4];
        const fr = clamp(ease(range(t, 0.03, 0.2)) * 4 - i, 0, 1);
        if (fr > 0) this._line(A, lerpV(A, B, easeOut(fr)), rgba(BLUE, 0.28 * conA), 1.2);
      }
      this._line(V(-14, 0.2, 0), V(14, 0.2, 0), rgba(INK, 0.2 * conA), 1);
      this._line(V(0, 0.2, -14), V(0, 0.2, 14), rgba(INK, 0.2 * conA), 1);
    }

    const live = ease(range(t, 0.56, 0.72));
    for (i = 0; i < DISTRICTS.length; i++) {
      if (!districtVisible(i)) continue;
      const D = DISTRICTS[i];
      const r = ease(range(t, D.rise, D.rise + 0.18));
      if (r <= 0.002) continue;
      this._district(D, clamp(r * 2.6, 0, 1), live);
    }

    const towerIn = ease(range(t, 0.26, 0.46));
    // The company reveal is its own beat: the shaft finishes first, then the mark writes
    // itself onto the facade just as the districts start reporting in.
    // Delay mark reveal until the camera-bias shift is 85 %+ complete (t ≈ 0.70).
    // This ensures the ADRIG mark appears at one stable screen position only — the
    // final right-side composition — instead of appearing centre-screen and then
    // visually "jumping" right as the camera drifts.
    const markIn = ease(range(t, 0.70, 0.82));
    if (towerIn > 0.002) this._tower(clamp(towerIn * 2.6, 0, 1), live, markIn);

    // Before ADRIG activates, every district owns only a short, interrupted route. These
    // fragments make the operational disconnect readable without adding decorative noise.
    const fragmented = ease(range(t, 0.16, 0.3)) * (1 - ease(range(t, 0.48, 0.58)));
    if (fragmented > 0.002) {
      for (i = 0; i < DISTRICTS.length; i++) {
        if (!districtVisible(i)) continue;
        for (j = 0; j < 3; j++) {
          const outer = 0.98 - j * 0.075;
          this._line(arcPoint(i, outer), arcPoint(i, outer - 0.035), rgba(INK, 0.16 * fragmented), 1.2);
        }
        this._dot(arcPoint(i, 0.72), 1.7, rgba(BLUE, 0.42 * fragmented));
      }
    }

    const flow = ease(range(t, 0.5, 0.7));
    if (flow > 0.002) {
      for (i = 0; i < DISTRICTS.length; i++) {
        if (!districtVisible(i)) continue;
        const seg = 26,
          pts: V3[] = [];
        // Built from each district toward the core, so the visual cause matches the story:
        // fragmented operations converge into intelligence, not the reverse.
        for (j = 0; j <= seg; j++) pts.push(arcPoint(i, 1 - j / seg));
        const grow = clamp(flow * 1.5 - i * 0.045, 0, 1);
        const keep = Math.max(2, Math.round(pts.length * easeOut(grow)));
        this._poly(pts.slice(0, keep), rgba(BLUEL, 0.4 * flow), 1.5);
      }
    }

    // Ambient motes. Held deliberately sparse and faint: at full strength they stop reading
    // as atmosphere and start reading as a particle field sitting on top of the architecture.
    const pin = ease(range(t, 0.02, 0.22));
    const particleCount = this._compact ? 12 : 22;
    for (i = 0; i < particleCount; i++) {
      const a2 = i * 2.399963,
        rr = 46 + (i % 11) * 16;
      this._dot(
        V(Math.cos(a2 + t * 0.4) * rr, 14 + ((i * 9.1) % 62) + Math.sin(t * 3 + i) * 2, Math.sin(a2 + t * 0.4) * rr),
        0.8,
        rgba(BLUEL, 0.2 * pin)
      );
    }
  }

  /**
   * `extraZoom` (0..1) is an additional slow dolly toward the tower, on top
   * of the authored camera path — driven by real elapsed seconds from
   * Hero.tsx (a continuous 0.2%-per-second creep), not by the story timeline,
   * so the shot keeps quietly tightening even once the city has finished assembling.
   */
  render(t: number, extraZoom = 0): void {
    this.t = t = clamp(t, 0, 1);

    if (this.canvas.clientWidth !== this._cw || this.canvas.clientHeight !== this._ch) {
      this._cw = this.canvas.clientWidth;
      this._ch = this.canvas.clientHeight;
      this.resize();
      return;
    }
    const ctx = this.ctx,
      W = this.W,
      H = this.H;
    if (!W || !H) return;

    const cam = camAt(t);

    const wide = this.cssW / this.cssH > 1.15;
    // The camera drifts the city out of the text column from the moment the mark starts
    // lighting on the tower, rather than at the very end — so the reveal happens in clear
    // air on the right instead of behind the scrim's white wash, and the move reads as one
    // slow push rather than a late lurch.
    const bias = ease(range(t, 0.46, 0.86));
    if (wide) {
      const dx = -72 * bias;
      cam.eye = V(cam.eye.x + dx, cam.eye.y, cam.eye.z);
      cam.tgt = V(cam.tgt.x + dx, cam.tgt.y, cam.tgt.z);
    } else {
      cam.eye = V(cam.eye.x, cam.eye.y * 1.06, cam.eye.z * (1 + 0.36 * bias));
    }

    if (extraZoom > 0) {
      cam.eye = lerpV(cam.eye, cam.tgt, clamp(extraZoom, 0, 0.4));
    }

    this.eye = cam.eye;
    this.fwd = norm(sub(cam.tgt, cam.eye));
    this.right = norm(cross(this.fwd, V(0, 1, 0)));
    this.up = cross(this.right, this.fwd);
    this.focal = H / 2 / Math.tan(((cam.fov * Math.PI) / 180) / 2);

    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);

    this._build(t);

    const list: Prim[] = [];
    for (let k = 0; k < this._prims.length; k++) {
      const pr = this._prims[k];
      const sp: { x: number; y: number; z: number; s: number }[] = [];
      let ok = true;
      let zc = 0;
      for (let m = 0; m < pr.p.length; m++) {
        const q = this._proj(pr.p[m]);
        if (!q) {
          ok = false;
          break;
        }
        sp.push(q);
        zc += q.z;
      }
      if (!ok) continue;
      pr._sp = sp;
      pr._z = zc / sp.length - (pr.zb || 0);
      list.push(pr);
    }
    list.sort((a, b) => (b._z as number) - (a._z as number));

    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let k = 0; k < list.length; k++) {
      const pr = list[k];
      const sp = pr._sp as { x: number; y: number; z: number; s: number }[];
      ctx.globalAlpha = fog(pr._z as number, 1);

      if (pr.k === 0 || pr.k === 5) {
        const count = pr.k === 0 ? 4 : sp.length;
        ctx.beginPath();
        ctx.moveTo(sp[0].x, sp[0].y);
        for (let n = 1; n < count; n++) ctx.lineTo(sp[n].x, sp[n].y);
        ctx.closePath();
        if (pr.grad) {
          // Gradient axis = the screen-space top-most to bottom-most corner,
          // whatever the face's winding order — robust to orientation. Stops are
          // spread evenly along it, so 2 reads as a lit surface and 3 as glass.
          let top = sp[0],
            bottom = sp[0];
          for (let n = 1; n < count; n++) {
            if (sp[n].y < top.y) top = sp[n];
            if (sp[n].y > bottom.y) bottom = sp[n];
          }
          const g = ctx.createLinearGradient(top.x, top.y, bottom.x, bottom.y);
          const last = pr.grad.length - 1;
          for (let n = 0; n <= last; n++) g.addColorStop(n / last, pr.grad[n]);
          ctx.fillStyle = g;
          this._bloomOn(pr);
          ctx.fill();
          this._bloomOff(pr);
        } else if (pr.f) {
          ctx.fillStyle = pr.f;
          this._bloomOn(pr);
          ctx.fill();
          this._bloomOff(pr);
        }
        if (pr.s) {
          this._strokeWithGlow(pr);
        }
      } else if (pr.k === 1) {
        ctx.beginPath();
        ctx.moveTo(sp[0].x, sp[0].y);
        ctx.lineTo(sp[1].x, sp[1].y);
        this._strokeWithGlow(pr);
      } else if (pr.k === 2) {
        ctx.beginPath();
        ctx.arc(sp[0].x, sp[0].y, Math.max(0.6, (pr.r as number) * sp[0].s) * this.dpr * 0.5, 0, 6.2832);
        ctx.fillStyle = pr.f as string;
        ctx.fill();
      } else if (pr.k === 3) {
        ctx.beginPath();
        ctx.moveTo(sp[0].x, sp[0].y);
        for (let o = 1; o < sp.length; o++) ctx.lineTo(sp[o].x, sp[o].y);
        this._strokeWithGlow(pr);
      } else {
        const fs = clamp((pr.sz as number) * sp[0].s * 0.42, 6.5, 12.5) * this.dpr;
        ctx.font = "600 " + fs.toFixed(1) + "px Inter, system-ui, sans-serif";
        ctx.fillStyle = pr.f as string;
        ctx.save();
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = (fs * 0.12).toFixed(1) + "px";
        ctx.fillText(pr.t as string, sp[0].x, sp[0].y);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    // Clear of the crown mast (which tops out at y=65) so the two never overlap.
    this._labelAt("core", V(0, 73, 0));
    this._labelAt("flow", V(-96, 34, 30));
  }

  /** Strokes the current path: two soft halo passes underneath when the prim carries a
      glow, then the crisp line. The halo colours are pre-mixed, so this allocates nothing. */
  private _strokeWithGlow(pr: Prim): void {
    const ctx = this.ctx;
    const w = (pr.w as number) * this.dpr;
    if (pr.glow) {
      ctx.strokeStyle = pr.glow[0];
      ctx.lineWidth = w * 4.2;
      ctx.stroke();
      ctx.strokeStyle = pr.glow[1];
      ctx.lineWidth = w * 2.1;
      ctx.stroke();
    }
    ctx.strokeStyle = pr.s as string;
    ctx.lineWidth = w;
    this._bloomOn(pr);
    ctx.stroke();
    this._bloomOff(pr);
  }

  /** Canvas shadow used as a bloom. Only the mark carries one — shadowBlur is the one
      genuinely costly call in the paint loop, so it is switched on and straight back off. */
  private _bloomOn(pr: Prim): void {
    if (!pr.bloom) return;
    this.ctx.shadowColor = pr.bloom[0];
    this.ctx.shadowBlur = pr.bloom[1] * this.dpr;
  }
  private _bloomOff(pr: Prim): void {
    if (!pr.bloom) return;
    this.ctx.shadowBlur = 0;
    this.ctx.shadowColor = "rgba(0,0,0,0)";
  }

  private _labelAt(id: string, p: V3): void {
    const q = this._proj(p);
    this.labels[id] = q
      ? { x: q.x / this.dpr, y: q.y / this.dpr, vis: true, s: clamp(q.s * 12, 0.7, 1.25) }
      : { x: 0, y: 0, vis: false, s: 1 };
  }

  /** Projects an arbitrary world point using this frame's already-computed camera — for DOM
      overlays (message bubbles) that need to track a moving point in the scene. Call after render(). */
  projectWorld(p: V3): { x: number; y: number; vis: boolean; scale: number } | null {
    const q = this._proj(p);
    if (!q) return null;
    return { x: q.x / this.dpr, y: q.y / this.dpr, vis: q.z > 0, scale: clamp(q.s * 10, 0.35, 2.2) };
  }

  destroy(): void {
    window.removeEventListener("resize", this._onResize);
    this._ro?.disconnect();
  }
}
