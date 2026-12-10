// Navigation: et gitter med 2 m felter over hele kortet (bygninger og vand spærrer),
// A*-stifinding i et udsnit til korte ture, og rutesøgning på vejnettet til lange ture.
import { ROAD, roadWidth, WATER_KINDS } from './ground.js';

const CS = 2;
const WIN = 720;            // største udsnit (i felter) til A*
const DIRECT = 450;         // op til denne afstand prøves en direkte sti først

export function buildNav(M, data, buildings) {
  const GW = Math.ceil(M.w / CS), GH = Math.ceil(M.h / CS);
  const grid = new Uint8Array(GW * GH);   // 0 = fri, 1 = bygning, 2 = vand eller uden for kortet

  // ---------- Rasterisér bygninger og vand, én stribe ad gangen ----------
  {
    const SH = 512;
    const c = document.createElement('canvas');
    c.width = GW; c.height = SH;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const poly = (p) => { ctx.beginPath(); ctx.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); ctx.closePath(); ctx.fill(); };
    const zRange = (p) => { let a = Infinity, b = -Infinity; for (let i = 1; i < p.length; i += 2) { if (p[i] < a) a = p[i]; if (p[i] > b) b = p[i]; } return [a, b]; };
    const items = [];
    const add = (p, kind) => { const [a, b] = zRange(p); items.push({ p, kind, a, b }); };
    for (const p of data.sea) add(p, 'water');
    for (const p of data.islands) add(p, 'land');
    for (const a of data.areas) if (WATER_KINDS.has(a.k)) add(a.p, 'water');
    for (const r of data.roads) if (r.br && ROAD[r.k]) add(r.p, 'bridge:' + (roadWidth(r) + 3));
    for (const b of buildings) add(b.p, 'building');
    for (let s0 = 0; s0 < GH; s0 += SH) {
      const za = M.z0 + s0 * CS - 4, zb = M.z0 + (s0 + SH) * CS + 4;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, GW, SH);
      ctx.setTransform(1 / CS, 0, 0, 1 / CS, -M.x0 / CS, -M.z0 / CS - s0);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const it of items) {
        if (it.b < za || it.a > zb) continue;
        if (it.kind === 'water') { ctx.fillStyle = '#0000ff'; poly(it.p); }
        else if (it.kind === 'land') { ctx.fillStyle = '#000000'; poly(it.p); }
        else if (it.kind === 'building') { ctx.fillStyle = '#ff0000'; poly(it.p); }
        else {
          ctx.strokeStyle = '#000000'; ctx.lineWidth = parseFloat(it.kind.slice(7));
          ctx.beginPath(); ctx.moveTo(it.p[0], it.p[1]); for (let i = 2; i < it.p.length; i += 2) ctx.lineTo(it.p[i], it.p[i + 1]); ctx.stroke();
        }
      }
      const rows = Math.min(SH, GH - s0);
      const img = ctx.getImageData(0, 0, GW, rows).data;
      for (let i = 0, n = GW * rows, o = s0 * GW; i < n; i++) grid[o + i] = img[i * 4] > 90 ? 1 : img[i * 4 + 2] > 90 ? 2 : 0;
    }
    // uden for de fliser der er bygget kan man ikke gå
    const tc = M.T / CS;
    for (let tz = 0; tz < M.nz; tz++) for (let tx = 0; tx < M.nx; tx++) {
      if (M.active(tx, tz)) continue;
      for (let z = tz * tc; z < (tz + 1) * tc; z++) grid.fill(2, z * GW + tx * tc, z * GW + (tx + 1) * tc);
    }
  }

  const cx = (x) => Math.floor((x - M.x0) / CS), cz = (z) => Math.floor((z - M.z0) / CS);
  const wx = (i) => (i + 0.5) * CS + M.x0, wz = (i) => (i + 0.5) * CS + M.z0;
  const inside = (ix, iz) => ix >= 0 && iz >= 0 && ix < GW && iz < GH;
  function isBlocked(x, z) {
    const ix = cx(x), iz = cz(z);
    return !inside(ix, iz) || grid[iz * GW + ix] !== 0;
  }
  function nearestFree(x, z) {
    if (!isBlocked(x, z)) return [x, z];
    const ix = cx(x), iz = cz(z);
    for (let r = 1; r < 60; r++) {
      let best = null, bd = Infinity;
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const nx = ix + dx, nz = iz + dz;
        if (!inside(nx, nz) || grid[nz * GW + nx]) continue;
        const d = (wx(nx) - x) ** 2 + (wz(nz) - z) ** 2;
        if (d < bd) { bd = d; best = [wx(nx), wz(nz)]; }
      }
      if (best) return best;
    }
    return [x, z];
  }
  // ---------- Præcise sigtelinjer ----------
  // Hver bygnings vægge ligger i et groft gitter, så en sigtelinje kun skal prøves mod væggene i nærheden.
  // Det er nøjagtigt (ikke afhængigt af 2 m felterne), så man hverken kan se eller skyde gennem hjørner og tynde huse.
  const EC = 16, edgeList = [], edgeCells = new Map();
  const ekey = (ix, iz) => (ix + 4096) * 8192 + iz + 4096;
  for (const b of buildings) {
    const p = b.p, n = p.length;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n, x1 = p[i], z1 = p[i + 1], x2 = p[j], z2 = p[j + 1];
      const id = edgeList.length / 4;
      edgeList.push(x1, z1, x2, z2);
      const ca = Math.floor(Math.min(x1, x2) / EC), cb = Math.floor(Math.max(x1, x2) / EC), cc = Math.floor(Math.min(z1, z2) / EC), cd = Math.floor(Math.max(z1, z2) / EC);
      for (let iz = cc; iz <= cd; iz++) for (let ix = ca; ix <= cb; ix++) {
        const k = ekey(ix, iz);
        let arr = edgeCells.get(k);
        if (!arr) edgeCells.set(k, (arr = []));
        arr.push(id);
      }
    }
  }
  const edges = new Float32Array(edgeList), estamp = new Uint32Array(edges.length / 4);
  let egen = 0;
  // Hvor langt (0..1) kommer man fra a mod b, før man rammer en væg? 1 = fri bane.
  // skipA/skipB: meter i hver ende der ikke tælles, så en soldat tæt op ad en mur ikke blændes af sin egen mur.
  function rayHit(ax, az, bx, bz, skipA = 1, skipB = 1) {
    const rx = bx - ax, rz = bz - az, len = Math.hypot(rx, rz);
    if (len < 1e-4) return 1;
    const t0 = skipA / len, t1 = 1 - skipB / len;
    if (t0 >= t1) return 1;
    egen++;
    let best = 1;
    const ca = Math.floor(Math.min(ax, bx) / EC), cb = Math.floor(Math.max(ax, bx) / EC), cc = Math.floor(Math.min(az, bz) / EC), cd = Math.floor(Math.max(az, bz) / EC);
    const reach = EC * 0.75;
    for (let iz = cc; iz <= cd; iz++) for (let ix = ca; ix <= cb; ix++) {
      // spring felter over, der ligger for langt fra linjen
      const mx = (ix + 0.5) * EC - ax, mz = (iz + 0.5) * EC - az;
      const tt = Math.max(0, Math.min(1, (mx * rx + mz * rz) / (len * len)));
      if (Math.abs(mx - rx * tt) > reach || Math.abs(mz - rz * tt) > reach) continue;
      const arr = edgeCells.get(ekey(ix, iz));
      if (!arr) continue;
      for (const id of arr) {
        if (estamp[id] === egen) continue;
        estamp[id] = egen;
        const o = id * 4, qx = edges[o] - ax, qz = edges[o + 1] - az, sx = edges[o + 2] - edges[o], sz = edges[o + 3] - edges[o + 1];
        const den = rx * sz - rz * sx;
        if (Math.abs(den) < 1e-9) continue;
        const t = (qx * sz - qz * sx) / den;
        if (t <= t0 || t >= t1 || t >= best) continue;
        const u = (qx * rz - qz * rx) / den;
        if (u >= 0 && u <= 1) best = t;
      }
    }
    return best;
  }
  const los = (ax, az, bx, bz) => rayHit(ax, az, bx, bz) >= 1;
  function clearWide(ax, az, bx, bz) {
    const d = Math.hypot(bx - ax, bz - az);
    if (d < 0.01) return true;
    const n = Math.ceil(d / 0.7), px = (-(bz - az) / d) * 0.7, pz = ((bx - ax) / d) * 0.7;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      if (isBlocked(x, z) || isBlocked(x + px, z + pz) || isBlocked(x - px, z - pz)) return false;
    }
    return true;
  }

  // ---------- A* i et udsnit af gitteret ----------
  const CAP = WIN * WIN;
  const g = new Float32Array(CAP), f = new Float32Array(CAP);
  const from = new Int32Array(CAP), seen = new Uint32Array(CAP), closed = new Uint32Array(CAP);
  let gen = 0;
  let key = f;
  const heap = [];
  const push = (i) => {
    heap.push(i);
    let k = heap.length - 1;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (key[heap[p]] <= key[heap[k]]) break;
      [heap[p], heap[k]] = [heap[k], heap[p]];
      k = p;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let k = 0;
      for (;;) {
        const l = k * 2 + 1, r = l + 1;
        let m = k;
        if (l < heap.length && key[heap[l]] < key[heap[m]]) m = l;
        if (r < heap.length && key[heap[r]] < key[heap[m]]) m = r;
        if (m === k) break;
        [heap[m], heap[k]] = [heap[k], heap[m]];
        k = m;
      }
    }
    return top;
  };
  const DIRS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];

  function astar(sx, sz, tx, tz) {
    [sx, sz] = nearestFree(sx, sz);
    [tx, tz] = nearestFree(tx, tz);
    const six = cx(sx), siz = cz(sz), tix = cx(tx), tiz = cz(tz);
    if (six === tix && siz === tiz) return [[tx, tz]];
    const PAD = 70;
    const ox = Math.max(0, Math.min(six, tix) - PAD), oz = Math.max(0, Math.min(siz, tiz) - PAD);
    const W = Math.min(GW - 1, Math.max(six, tix) + PAD) - ox + 1, H = Math.min(GH - 1, Math.max(siz, tiz) + PAD) - oz + 1;
    if (W > WIN || H > WIN) return null;
    const s = (siz - oz) * W + (six - ox), t = (tiz - oz) * W + (tix - ox);
    const lx = tix - ox, lz = tiz - oz;
    const h = (i) => { const dx = Math.abs((i % W) - lx), dz = Math.abs(((i / W) | 0) - lz); return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz); };
    gen++;
    key = f;
    heap.length = 0;
    g[s] = 0; f[s] = h(s); seen[s] = gen; from[s] = -1;
    push(s);
    while (heap.length) {
      const cur = pop();
      if (closed[cur] === gen) continue;
      closed[cur] = gen;
      if (cur === t) break;
      const ix = cur % W, iz = (cur / W) | 0;
      for (const [dx, dz, cost] of DIRS) {
        const nx = ix + dx, nz = iz + dz;
        if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
        const ni = nz * W + nx;
        if (closed[ni] === gen || grid[(nz + oz) * GW + nx + ox]) continue;
        if (dx && dz && (grid[(iz + oz) * GW + nx + ox] || grid[(nz + oz) * GW + ix + ox])) continue;
        const ng = g[cur] + cost;
        if (seen[ni] !== gen || ng < g[ni]) { seen[ni] = gen; g[ni] = ng; f[ni] = ng + h(ni); from[ni] = cur; push(ni); }
      }
    }
    if (closed[t] !== gen) return null;
    const pts = [];
    for (let c = t; c !== -1; c = from[c]) pts.push([wx((c % W) + ox), wz(((c / W) | 0) + oz)]);
    pts.reverse();
    pts[0] = [sx, sz];
    pts[pts.length - 1] = [tx, tz];
    const out = [];
    let i = 0;
    while (i < pts.length - 1) {
      let j = i + 1;
      while (j + 1 < pts.length && clearWide(pts[i][0], pts[i][1], pts[j + 1][0], pts[j + 1][1])) j++;
      out.push(pts[j]);
      i = j;
    }
    return out;
  }

  // ---------- Vejnettet som graf ----------
  const nodeId = new Map(), NX = [], NZ = [], adj = [];
  const node = (x, z) => {
    const k = x + ',' + z;
    let id = nodeId.get(k);
    if (id === undefined) { id = NX.length; nodeId.set(k, id); NX.push(x); NZ.push(z); adj.push([]); }
    return id;
  };
  for (const r of data.roads) {
    if (!ROAD[r.k] || r.tn) continue;
    let prev = -1;
    for (let i = 0; i < r.p.length; i += 2) {
      const x = r.p[i], z = r.p[i + 1];
      if (isBlocked(x, z) && !r.br) { prev = -1; continue; }
      const id = node(x, z);
      if (prev >= 0 && prev !== id) {
        const d = Math.hypot(NX[prev] - x, NZ[prev] - z);
        adj[prev].push(id, d); adj[id].push(prev, d);
      }
      prev = id;
    }
  }
  const NN = NX.length;
  const HC = 100, hash = new Map();
  for (let i = 0; i < NN; i++) {
    if (!adj[i].length) continue;
    const k = Math.floor(NX[i] / HC) * 100003 + Math.floor(NZ[i] / HC);
    let a = hash.get(k);
    if (!a) hash.set(k, (a = []));
    a.push(i);
  }
  function nearestNode(x, z, tx, tz) {
    let best = -1, bs = Infinity;
    const hx = Math.floor(x / HC), hz = Math.floor(z / HC);
    for (let r = 0; r <= 4; r++) {
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const a = hash.get((hx + dx) * 100003 + hz + dz);
        if (!a) continue;
        for (const i of a) {
          const s = Math.hypot(NX[i] - x, NZ[i] - z) + 0.3 * Math.hypot(NX[i] - tx, NZ[i] - tz);
          if (s < bs) { bs = s; best = i; }
        }
      }
      if (best >= 0 && r >= 1) break;
    }
    return best;
  }
  const rg = new Float32Array(NN), rf = new Float32Array(NN), rfrom = new Int32Array(NN), rseen = new Uint32Array(NN), rclosed = new Uint32Array(NN);
  let rgen = 0;
  function route(a, b) {
    rgen++;
    key = rf;
    heap.length = 0;
    rg[a] = 0; rf[a] = Math.hypot(NX[a] - NX[b], NZ[a] - NZ[b]); rseen[a] = rgen; rfrom[a] = -1;
    push(a);
    while (heap.length) {
      const cur = pop();
      if (rclosed[cur] === rgen) continue;
      rclosed[cur] = rgen;
      if (cur === b) break;
      const e = adj[cur];
      for (let i = 0; i < e.length; i += 2) {
        const n = e[i];
        if (rclosed[n] === rgen) continue;
        const ng = rg[cur] + e[i + 1];
        if (rseen[n] !== rgen || ng < rg[n]) { rseen[n] = rgen; rg[n] = ng; rf[n] = ng + Math.hypot(NX[n] - NX[b], NZ[n] - NZ[b]); rfrom[n] = cur; push(n); }
      }
    }
    if (rclosed[b] !== rgen) return null;
    const out = [];
    for (let c = b; c !== -1; c = rfrom[c]) out.push(c);
    return out.reverse();
  }

  // opts = { cache: Map (deles af en hel ordre), lane: sideforskydning i meter langs vejen, road: følg vejnettet også på korte ture }
  function findPath(sx, sz, tx, tz, opts = {}) {
    [sx, sz] = nearestFree(sx, sz);
    [tx, tz] = nearestFree(tx, tz);
    const far = Math.hypot(tx - sx, tz - sz) > (opts.road ? 70 : DIRECT);      // road: køretøjer holder sig til vejene
    if (!far) { const p = astar(sx, sz, tx, tz); if (p) return p; }
    const a = nearestNode(sx, sz, tx, tz), b = nearestNode(tx, tz, sx, sz);
    if (a < 0 || b < 0) return null;
    const ck = a + '>' + b;
    let r = opts.cache?.get(ck);
    if (r === undefined) { r = route(a, b); opts.cache?.set(ck, r); }
    if (!r) return null;
    const p1 = astar(sx, sz, NX[r[0]], NZ[r[0]]);
    const last = r[r.length - 1];
    const p2 = astar(NX[last], NZ[last], tx, tz);
    if (!p1 || !p2) return null;
    const lane = opts.lane ?? 0, mid = [];
    let px = p1[p1.length - 1][0], pz = p1[p1.length - 1][1];
    for (let i = 1; i < r.length - 1; i++) {
      let x = NX[r[i]], z = NZ[r[i]];
      if (Math.hypot(x - px, z - pz) < 3) continue;
      if (lane) {
        const dx = NX[r[i + 1]] - NX[r[i - 1]], dz = NZ[r[i + 1]] - NZ[r[i - 1]], l = Math.hypot(dx, dz) || 1;
        const ox = x - (dz / l) * lane, oz = z + (dx / l) * lane;
        if (!isBlocked(ox, oz)) { x = ox; z = oz; }
      }
      mid.push([x, z]);
      px = x; pz = z;
    }
    return [...p1, ...mid, ...p2];
  }

  return { isBlocked, nearestFree, los, rayHit, findPath, stats: () => ({ cells: GW * GH, roadNodes: NN }) };
}
