/* =============================================================================
   ADRIG mark — scanned geometry
   -----------------------------------------------------------------------------
   The official mark (public/logo.jpg, 8400×8400 master) is two round-capped,
   constant-width polyline strokes. The numbers below were recovered from the
   raster itself, not eyeballed:

     1. blue mask  → 2 connected components (the caret, and the stem+bowl)
     2. per-row run centres → straight-segment centrelines and stroke width
     3. circle fit on the bowl's terminal arc → the cap centre / radius
     4. Powell optimisation of every vertex + the stroke width against the
        mask, maximising intersection-over-union

   Final agreement with the master raster: IoU 0.9705, with the whole residual
   sitting in a 1px rim along the silhouette (i.e. threshold/anti-alias noise,
   not structure). The bowl's hook vertex at [5513,4700] is the detail that
   carries it — modelling that stroke as a single straight run instead costs
   ~7 IoU points.

   Master-space coordinates: x right, y DOWN, 0..8400.
   ============================================================================= */

/** Stroke width of the mark in master units. */
const MASTER_STROKE = 485;

/** Centreline vertices in master units. Path 1 = caret. Path 2 = stem, bar, bowl. */
const MASTER_PATHS: [number, number][][] = [
  [
    [2061, 6017], // caret — bottom left terminal
    [3102, 4193], // caret — apex
    [4173, 6019], // caret — bottom right terminal
  ],
  [
    [4160, 2375], // stem — top terminal
    [3626, 3320], // stem — elbow
    [5201, 6021], // stem — foot, turns into the baseline bar
    [6286, 6021], // bar — right end, turns up into the bowl
    [5513, 4700], // bowl — hook vertex
    [5183, 4491], // bowl — terminal
  ],
];

export type MarkPoint = { u: number; v: number };

/* --- normalise: centre on the silhouette bbox, height 1, +v up ------------- */

const HALF = MASTER_STROKE / 2;

let minX = Infinity,
  maxX = -Infinity,
  minY = Infinity,
  maxY = -Infinity;
for (const path of MASTER_PATHS) {
  for (const [x, y] of path) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
}
// The silhouette is the centreline box grown by the cap radius on every side.
minX -= HALF;
maxX += HALF;
minY -= HALF;
maxY += HALF;

const CX = (minX + maxX) / 2;
const CY = (minY + maxY) / 2;
const SCALE = 1 / (maxY - minY);

/** Silhouette width ÷ height. Multiply a chosen height by this to get the width. */
export const MARK_ASPECT = (maxX - minX) / (maxY - minY);

/** Half the stroke width, in the same normalised units (mark height = 1). */
export const MARK_HALF_WIDTH = HALF * SCALE;

/** The two centrelines, normalised: origin at the silhouette centre, +v up, height 1. */
export const MARK_PATHS: MarkPoint[][] = MASTER_PATHS.map((path) =>
  path.map(([x, y]) => ({ u: (x - CX) * SCALE, v: (CY - y) * SCALE }))
);

/* --- stroke → silhouette outline ------------------------------------------ */

function unit(x: number, y: number): MarkPoint {
  const l = Math.hypot(x, y) || 1;
  return { u: x / l, v: y / l };
}

const TAU = Math.PI * 2;
/** Shortest signed sweep from a0 to a1, in (-π, π]. `%` in JS is a remainder, not a
    modulo, so the wrap has to be corrected by hand or corners rotate the long way. */
function shortestSweep(a0: number, a1: number): number {
  let d = (a1 - a0) % TAU;
  if (d > Math.PI) d -= TAU;
  else if (d < -Math.PI) d += TAU;
  return d;
}

/**
 * Expands a centreline into the closed polygon that bounds the drawn stroke —
 * round joins on the convex side of every corner, a miter on the concave side,
 * and a round cap at each end. Walks the left flank out, caps, and the right
 * flank back.
 *
 * Every corner in the mark turns by at most ~120°, so the concave miter never
 * exceeds ~2× the half width and needs no bevel fallback.
 */
export function strokeOutline(pts: MarkPoint[], hw: number, arcStep = Math.PI / 12): MarkPoint[] {
  /** Segments needed to hold `arcStep` angular resolution across a sweep. */
  const stepsFor = (sweep: number) => Math.max(2, Math.ceil(Math.abs(sweep) / arcStep));
  const n = pts.length;
  const dir: MarkPoint[] = [];
  for (let i = 0; i < n - 1; i++) dir.push(unit(pts[i + 1].u - pts[i].u, pts[i + 1].v - pts[i].v));

  /** Left-hand normal of a direction (90° counter-clockwise). */
  const leftOf = (d: MarkPoint): MarkPoint => ({ u: -d.v, v: d.u });

  const flank = (sgn: number): MarkPoint[] => {
    const out: MarkPoint[] = [];
    const n0 = leftOf(dir[0]);
    out.push({ u: pts[0].u + sgn * hw * n0.u, v: pts[0].v + sgn * hw * n0.v });

    for (let i = 1; i < n - 1; i++) {
      const a = dir[i - 1],
        b = dir[i],
        P = pts[i];
      const cross = a.u * b.v - a.v * b.u;
      const na = leftOf(a),
        nb = leftOf(b);
      // This flank is on the outside of the turn → round it. Otherwise miter.
      const convex = sgn > 0 ? cross < 0 : cross > 0;
      if (convex) {
        const a0 = Math.atan2(sgn * na.v, sgn * na.u);
        const a1 = Math.atan2(sgn * nb.v, sgn * nb.u);
        const sweep = shortestSweep(a0, a1);
        const steps = stepsFor(sweep);
        for (let s = 0; s <= steps; s++) {
          const ang = a0 + (sweep * s) / steps;
          out.push({ u: P.u + hw * Math.cos(ang), v: P.v + hw * Math.sin(ang) });
        }
      } else {
        const m = unit(sgn * (na.u + nb.u), sgn * (na.v + nb.v));
        const k = hw / Math.max(1e-6, m.u * sgn * na.u + m.v * sgn * na.v);
        out.push({ u: P.u + m.u * k, v: P.v + m.v * k });
      }
    }

    const nl = leftOf(dir[n - 2]);
    out.push({ u: pts[n - 1].u + sgn * hw * nl.u, v: pts[n - 1].v + sgn * hw * nl.v });
    return out;
  };

  /** Half-circle from `from` swept clockwise around P — left offset to right offset. */
  const cap = (P: MarkPoint, from: MarkPoint): MarkPoint[] => {
    const steps = stepsFor(Math.PI);
    const a0 = Math.atan2(from.v, from.u);
    const res: MarkPoint[] = [];
    for (let s = 1; s < steps; s++) {
      const ang = a0 - (Math.PI * s) / steps;
      res.push({ u: P.u + hw * Math.cos(ang), v: P.v + hw * Math.sin(ang) });
    }
    return res;
  };

  const left = flank(1);
  const right = flank(-1);
  const nLast = leftOf(dir[n - 2]);
  const nFirst = leftOf(dir[0]);

  return left
    .concat(cap(pts[n - 1], nLast))
    .concat(right.reverse())
    .concat(cap(pts[0], { u: -nFirst.u, v: -nFirst.v }));
}

/** The mark's silhouettes, built once. Index 0 = caret, index 1 = stem/bar/bowl. */
export const MARK_OUTLINES: MarkPoint[][] = MARK_PATHS.map((p) =>
  strokeOutline(p, MARK_HALF_WIDTH)
);
