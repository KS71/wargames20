// Fælles hjælpefunktioner. Alle polygoner er flade arrays [x0, z0, x1, z1, ...] i meter.



export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function polyArea(p) {
  let s = 0;
  for (let i = 0, n = p.length; i < n; i += 2) {
    const j = (i + 2) % n;
    s += p[i] * p[j + 1] - p[j] * p[i + 1];
  }
  return s / 2;
}

export function pointInPoly(p, x, y) {
  let c = false;
  for (let i = 0, n = p.length, j = n - 2; i < n; j = i, i += 2) {
    if (p[i + 1] > y !== p[j + 1] > y && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) c = !c;
  }
  return c;
}

export function polyBounds(p) {
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < p.length; i += 2) {
    if (p[i] < x0) x0 = p[i];
    if (p[i] > x1) x1 = p[i];
    if (p[i + 1] < z0) z0 = p[i + 1];
    if (p[i + 1] > z1) z1 = p[i + 1];
  }
  return { x0, z0, x1, z1 };
}

// Mindste omsluttende rektangel. u er den lange akse, v den korte.
export function obb(p) {
  let best = null;
  const n = p.length;
  for (let i = 0; i < n; i += 2) {
    const j = (i + 2) % n;
    let ux = p[j] - p[i], uz = p[j + 1] - p[i + 1];
    const len = Math.hypot(ux, uz);
    if (len < 0.5) continue;
    ux /= len; uz /= len;
    const vx = -uz, vz = ux;
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (let k = 0; k < n; k += 2) {
      const a = p[k] * ux + p[k + 1] * uz, b = p[k] * vx + p[k + 1] * vz;
      if (a < u0) u0 = a;
      if (a > u1) u1 = a;
      if (b < v0) v0 = b;
      if (b > v1) v1 = b;
    }
    const area = (u1 - u0) * (v1 - v0);
    if (!best || area < best.area) best = { area, ux, uz, vx, vz, u0, u1, v0, v1 };
  }
  if (!best) best = { area: 1, ux: 1, uz: 0, vx: 0, vz: 1, u0: p[0] - 0.5, u1: p[0] + 0.5, v0: p[1] - 0.5, v1: p[1] + 0.5 };
  let { ux, uz, vx, vz, u0, u1, v0, v1 } = best;
  let hu = (u1 - u0) / 2, hv = (v1 - v0) / 2;
  const mu = (u0 + u1) / 2, mv = (v0 + v1) / 2;
  const cx = ux * mu + vx * mv, cz = uz * mu + vz * mv;
  if (hv > hu) { [ux, uz, vx, vz] = [vx, vz, -ux, -uz]; [hu, hv] = [hv, hu]; }
  return { cx, cz, ux, uz, vx, vz, hu, hv };
}

// Forskyder en linje sidelæns med d meter.
export function offsetLine(p, d) {
  const out = [];
  const n = p.length / 2;
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let dx = p[b * 2] - p[a * 2], dz = p[b * 2 + 1] - p[a * 2 + 1];
    const l = Math.hypot(dx, dz) || 1;
    dx /= l; dz /= l;
    out.push(p[i * 2] - dz * d, p[i * 2 + 1] + dx * d);
  }
  return out;
}

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------- Kortets ramme og fliser ----------
// Vender kortdata (y mod nord) til verdenskoordinater (z mod syd) og beskriver flisegitteret.
export function initMap(data) {
  const flip = (p) => { for (let i = 1; i < p.length; i += 2) p[i] = -p[i]; };
  for (const k of ['buildings', 'roads', 'areas', 'lines']) for (const o of data[k]) flip(o.p);
  for (const k of ['boundary', 'sea', 'islands']) for (const p of data[k]) flip(p);
  flip(data.trees);
  const [X0, Y0, X1, Y1] = data.bounds, T = data.tile, nx = data.nx, nz = data.ny;
  const M = { x0: X0, z0: -Y1, x1: X1, z1: -Y0, w: X1 - X0, h: Y1 - Y0, T, nx, nz, boundary: data.boundary };
  M.cx = (M.x0 + M.x1) / 2; M.cz = (M.z0 + M.z1) / 2;
  // data.active er lagt ud med række 0 mod syd; her er række 0 mod nord
  M.active = (tx, tz) => tx >= 0 && tz >= 0 && tx < nx && tz < nz && data.active.charCodeAt((nz - 1 - tz) * nx + tx) === 49;
  M.activeAt = (x, z) => M.active(Math.floor((x - M.x0) / T), Math.floor((z - M.z0) / T));
  M.inKommune = (x, z) => { for (const b of data.boundary) if (pointInPoly(b, x, z)) return true; return false; };
  return M;
}
