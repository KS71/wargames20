// Maler jordoverfladen (hav, græs, veje, stier, baner, parkering) i et lærred.
// Samme maler bruges til det grove oversigtskort over hele kommunen og til de skarpe fliser tæt på.
import { obb, offsetLine } from './util.js';

export const ROAD = {
  motorway:       { w: 11,  c: '#4a4c51', rank: 9, edge: 1, lanesMark: 1, shoulder: 1.6 },
  trunk:          { w: 10,  c: '#4a4c51', rank: 9, edge: 1, lanesMark: 1, shoulder: 1.4 },
  motorway_link:  { w: 6,   c: '#4a4c51', rank: 8, edge: 1, shoulder: 1.2 },
  trunk_link:     { w: 6,   c: '#4a4c51', rank: 8, edge: 1, shoulder: 1.2 },
  primary:        { w: 8,   c: '#505257', rank: 7, side: 2.2, edge: 1, lanesMark: 1 },
  primary_link:   { w: 5.5, c: '#505257', rank: 6, side: 1.5 },
  secondary:      { w: 8,   c: '#525458', rank: 6, side: 2.2, lanesMark: 1 },
  secondary_link: { w: 5.5, c: '#525458', rank: 5, side: 1.5 },
  tertiary:       { w: 7.4, c: '#56585c', rank: 5, side: 2.2, lanesMark: 1 },
  tertiary_link:  { w: 5,   c: '#56585c', rank: 4, side: 1.5 },
  unclassified:   { w: 6.4, c: '#5a5c60', rank: 4, side: 1.8 },
  residential:    { w: 6,   c: '#5f6165', rank: 3, side: 1.8 },
  living_street:  { w: 5,   c: '#66676a', rank: 3, side: 0 },
  service:        { w: 3.6, c: '#68696c', rank: 2 },
  cycleway:       { w: 2.4, c: '#716c68', rank: 1 },
  footway:        { w: 1.8, c: '#b5ad9d', rank: 0 },
  pedestrian:     { w: 4,   c: '#b5ad9d', rank: 0 },
  steps:          { w: 1.8, c: '#9d988f', rank: 0 },
  path:           { w: 1.3, c: '#a79c7e', rank: 0 },
  track:          { w: 2.6, c: '#a79c7e', rank: 0 },
  bridleway:      { w: 1.6, c: '#a79c7e', rank: 0 },
};

export function roadWidth(r) {
  const s = ROAD[r.k];
  if (!s) return 0;
  if (r.lanes && s.rank >= 4) return r.lanes * 3.4 + 1;
  return s.w;
}

export const GRASS = '#72884f', SEA = '#47708a';
const AREA = {
  industrial: '#a9a498', commercial: '#aaa69d', retail: '#aaa69d', construction: '#a8a08c', brownfield: '#9d957f', railway: '#8f897d',
  forest: '#4f6a3b', wood: '#4f6a3b', scrub: '#627844', heath: '#7c8650', wetland: '#5f8068',
  grass: '#7e9955', grassland: '#84975a', meadow: '#84975a', recreation_ground: '#7c9754', park: '#7c9754',
  garden: '#7f9f52', cemetery: '#7c9a52', allotments: '#7d9450', greenfield: '#98a068', farmland: '#a8a56a', farmyard: '#a39c85',
  village_green: '#7e9955', golf_course: '#7fa058', pitch: '#68934d', playground: '#cdbd90', parking: '#6b6c6f', pedestrian: '#b6b1a6',
  sand: '#d8cb9c', beach: '#d8cb9c', dune: '#cfc596', water: '#4f7c94', basin: '#4f7c94', reservoir: '#4f7c94', marina: '#4f7c94',
};
export const WATER_KINDS = new Set(['water', 'basin', 'reservoir', 'marina']);
export const WOOD_KINDS = new Set(['forest', 'wood']);

function tracePoly(ctx, p) {
  ctx.beginPath();
  ctx.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
  ctx.closePath();
}
function traceLine(ctx, p) {
  ctx.beginPath();
  ctx.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
}

function paintRoad(ctx, r, stage, mpp) {
  const s = ROAD[r.k];
  const w = Math.max(roadWidth(r), mpp * 1.3);
  if (stage === 'casing') {
    if (mpp > 1.2) return;
    if (s.side) {
      traceLine(ctx, r.p);
      ctx.strokeStyle = '#a9a7a0'; ctx.lineWidth = w + 2 * s.side; ctx.stroke();
      ctx.strokeStyle = '#8b8b87'; ctx.lineWidth = w + 0.5; ctx.stroke();
    } else if (s.shoulder) {
      traceLine(ctx, r.p);
      ctx.strokeStyle = '#737168'; ctx.lineWidth = w + 2 * s.shoulder + 1.2; ctx.stroke();
      ctx.strokeStyle = '#5b5d60'; ctx.lineWidth = w + 2 * s.shoulder; ctx.stroke();
    } else if (s.rank === 2) {
      traceLine(ctx, r.p);
      ctx.strokeStyle = 'rgba(60,60,58,0.35)'; ctx.lineWidth = w + 0.5; ctx.stroke();
    }
    return;
  }
  if (stage === 'fill') {
    traceLine(ctx, r.p);
    ctx.strokeStyle = s.c; ctx.lineWidth = w; ctx.stroke();
    if (r.k === 'steps' && mpp < 0.4) {
      ctx.strokeStyle = 'rgba(70,68,62,0.6)'; ctx.lineWidth = w; ctx.setLineDash([0.3, 0.5]); ctx.stroke(); ctx.setLineDash([]);
    }
    return;
  }
  if (mpp > 0.6) return;                       // afmærkning kun på de skarpe fliser
  ctx.strokeStyle = 'rgba(240,240,232,0.85)';
  ctx.lineCap = 'butt';
  const lw = Math.max(0.28, mpp * 1.1);
  if (s.edge) {
    ctx.lineWidth = lw;
    for (const side of [-1, 1]) { traceLine(ctx, offsetLine(r.p, side * (w / 2 - 0.45))); ctx.stroke(); }
  }
  if (s.lanesMark) {
    const lanes = r.lanes || (r.ow ? 1 : 2);
    const lane = (w - 1) / lanes;
    ctx.lineWidth = lw;
    ctx.setLineDash([3, 6]);
    for (let i = 1; i < lanes; i++) { traceLine(ctx, offsetLine(r.p, -(w - 1) / 2 + i * lane)); ctx.stroke(); }
    ctx.setLineDash([]);
  }
  ctx.lineCap = 'round';
}

function paintRoads(ctx, roads, mpp) {
  const minRank = mpp > 4 ? 3 : mpp > 1.5 ? 1 : 0;
  const list = roads.filter((r) => ROAD[r.k] && !r.tn && ROAD[r.k].rank >= minRank);
  // mindre veje tegnes først, så større veje dækker over dem, hvor de mødes
  // (ellers stikker indkørsler og stier ud på kørebanen med deres runde ender)
  list.sort((a, b) => ROAD[a.k].rank - ROAD[b.k].rank);
  const flat = list.filter((r) => !r.br), bridges = list.filter((r) => r.br);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const r of flat) paintRoad(ctx, r, 'casing', mpp);
  for (const r of flat) paintRoad(ctx, r, 'fill', mpp);
  for (const r of flat) paintRoad(ctx, r, 'mark', mpp);
  for (const r of bridges) {
    const w = roadWidth(r) + 2 * (ROAD[r.k].side || ROAD[r.k].shoulder || 0.6);
    if (mpp < 1.2) {
      ctx.lineCap = 'butt';
      traceLine(ctx, r.p); ctx.strokeStyle = 'rgba(20,20,20,0.45)'; ctx.lineWidth = w + 3; ctx.stroke();
      traceLine(ctx, r.p); ctx.strokeStyle = '#9c9a94'; ctx.lineWidth = w + 1; ctx.stroke();
      ctx.lineCap = 'round';
    }
    paintRoad(ctx, r, 'casing', mpp); paintRoad(ctx, r, 'fill', mpp); paintRoad(ctx, r, 'mark', mpp);
  }
}

function paintPitch(ctx, p, mpp) {
  tracePoly(ctx, p); ctx.fillStyle = AREA.pitch; ctx.fill();
  if (mpp > 0.8) return;
  const o = obb(p);
  ctx.save();
  tracePoly(ctx, p); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  for (let u = -o.hu, i = 0; u < o.hu; u += 6, i++) {
    if (i % 2) continue;
    ctx.beginPath();
    for (const [du, dv] of [[u, -o.hv], [u + 6, -o.hv], [u + 6, o.hv], [u, o.hv]]) ctx.lineTo(o.cx + o.ux * du + o.vx * dv, o.cz + o.uz * du + o.vz * dv);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(245,245,238,0.9)'; ctx.lineWidth = Math.max(0.32, mpp * 1.1);
  const inset = 1.2, hu = o.hu - inset, hv = o.hv - inset;
  if (hu < 4 || hv < 3) return;
  const P = (du, dv) => [o.cx + o.ux * du + o.vx * dv, o.cz + o.uz * du + o.vz * dv];
  ctx.beginPath();
  for (const c of [P(-hu, -hv), P(hu, -hv), P(hu, hv), P(-hu, hv)]) ctx.lineTo(c[0], c[1]);
  ctx.closePath(); ctx.stroke();
  if (o.hu > 30) {
    ctx.beginPath(); ctx.moveTo(...P(0, -hv)); ctx.lineTo(...P(0, hv)); ctx.stroke();
    ctx.beginPath(); ctx.arc(o.cx, o.cz, 9.15, 0, Math.PI * 2); ctx.stroke();
    for (const s of [-1, 1]) {
      ctx.beginPath();
      for (const c of [P(s * hu, -20), P(s * (hu - 16.5), -20), P(s * (hu - 16.5), 20), P(s * hu, 20)]) ctx.lineTo(c[0], c[1]);
      ctx.stroke();
    }
  }
}

// ctx skal være sat op, så 1 enhed = 1 meter. F = { sea, islands, areas, lines, roads, buildings }
// o = { mpp: meter pr. pixel, roofs: mal tagflader (når 3D-bygningerne ikke vises), rect: [x0,z0,x1,z1], M: kortet }
export function paintGround(ctx, F, o) {
  const mpp = o.mpp, [x0, z0, x1, z1] = o.rect;
  ctx.fillStyle = GRASS;
  ctx.fillRect(x0, z0, x1 - x0, z1 - z0);

  ctx.fillStyle = SEA;
  for (const p of F.sea) { tracePoly(ctx, p); ctx.fill(); }
  for (const p of F.islands) { tracePoly(ctx, p); ctx.fillStyle = GRASS; ctx.fill(); }

  for (const a of F.areas) {
    if (a.k === 'pitch') continue;
    const c = AREA[a.k];
    if (!c) continue;
    tracePoly(ctx, a.p);
    ctx.fillStyle = c; ctx.fill();
    if (a.k === 'parking' && mpp < 0.6) {
      ctx.strokeStyle = '#8c8b86'; ctx.lineWidth = 0.5; ctx.stroke();
      const b = obb(a.p);
      ctx.save(); tracePoly(ctx, a.p); ctx.clip();
      ctx.strokeStyle = 'rgba(235,235,228,0.55)'; ctx.lineWidth = Math.max(0.2, mpp);
      for (let u = -b.hu; u <= b.hu; u += 2.6) {
        for (let v = -b.hv + 0.5; v < b.hv; v += 11.5) {
          ctx.beginPath();
          ctx.moveTo(b.cx + b.ux * u + b.vx * v, b.cz + b.uz * u + b.vz * v);
          ctx.lineTo(b.cx + b.ux * u + b.vx * (v + 5), b.cz + b.uz * u + b.vz * (v + 5));
          ctx.stroke();
        }
      }
      ctx.restore();
    } else if (WOOD_KINDS.has(a.k) || a.k === 'scrub') {
      ctx.strokeStyle = c + '90'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
    } else if (WATER_KINDS.has(a.k) && mpp < 1.2) {
      ctx.strokeStyle = 'rgba(190,200,180,0.5)'; ctx.lineWidth = 1.2; ctx.lineJoin = 'round'; ctx.stroke();
    }
  }
  for (const a of F.areas) if (a.k === 'pitch') paintPitch(ctx, a.p, mpp);

  ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
  for (const l of F.lines) {
    if (l.k === 'rail_platform') { traceLine(ctx, l.p); ctx.strokeStyle = '#bbb8b0'; ctx.lineWidth = 3.2; ctx.stroke(); }
  }
  for (const l of F.lines) {
    if (!l.k.startsWith('rail_') || l.k === 'rail_platform' || l.k === 'rail_abandoned' || l.k === 'rail_razed') continue;
    traceLine(ctx, l.p); ctx.strokeStyle = '#7f786c'; ctx.lineWidth = Math.max(3.4, mpp * 1.2); ctx.stroke();
    if (mpp < 0.6) {
      ctx.strokeStyle = 'rgba(70,64,56,0.8)'; ctx.lineWidth = 2.5; ctx.setLineDash([0.3, 0.55]); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#3a3a3c'; ctx.lineWidth = Math.max(0.26, mpp);
      for (const s of [-0.72, 0.72]) { traceLine(ctx, offsetLine(l.p, s)); ctx.stroke(); }
    }
  }
  ctx.lineCap = 'round';
  for (const l of F.lines) {
    if (!l.k.startsWith('water_')) continue;
    traceLine(ctx, l.p); ctx.strokeStyle = '#4f7c94'; ctx.lineWidth = Math.max(l.k === 'water_river' ? 8 : 2.2, mpp); ctx.stroke();
  }

  if (o.roofs) {
    paintRoads(ctx, F.roads, mpp);
    for (const b of F.buildings) { tracePoly(ctx, b.p); ctx.fillStyle = b.roofCss; ctx.fill(); }
  } else {
    // blød mørk kant rundt om bygninger (kontaktskygge) og sokkel
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 2.6 / mpp;
    ctx.fillStyle = '#6f6d66';
    for (const b of F.buildings) { tracePoly(ctx, b.p); ctx.fill(); }
    ctx.restore();
    paintRoads(ctx, F.roads, mpp);
  }

  // Uden for kommunen: dæmpet, med grænsen trukket op
  const M = o.M;
  ctx.beginPath();
  ctx.rect(M.x0 - 10, M.z0 - 10, M.w + 20, M.h + 20);
  for (const b of M.boundary) { ctx.moveTo(b[0], b[1]); for (let i = 2; i < b.length; i += 2) ctx.lineTo(b[i], b[i + 1]); ctx.closePath(); }
  ctx.fillStyle = 'rgba(14,18,24,0.42)';
  ctx.fill('evenodd');
  ctx.strokeStyle = 'rgba(255,236,170,0.75)'; ctx.lineWidth = Math.max(1.6, mpp * 1.6); ctx.lineJoin = 'round';
  ctx.setLineDash([Math.max(8, mpp * 6), Math.max(6, mpp * 4)]);
  for (const b of M.boundary) { tracePoly(ctx, b); ctx.stroke(); }
  ctx.setLineDash([]);
}

// Maske for én flise i 1 m opløsning: R = bygninger, G = veje/spor, B = åbne flader og vand, A-kanal i halo = tæt på et hus
export function paintMask(ctx, halo, F, rect) {
  const [x0, z0, x1, z1] = rect, W = x1 - x0, H = z1 - z0;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(1, 0, 0, 1, -x0, -z0);
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = ctx.strokeStyle = '#ff0000'; ctx.lineWidth = 2.4;
  for (const b of F.buildings) { tracePoly(ctx, b.p); ctx.fill(); ctx.stroke(); }
  ctx.strokeStyle = '#00ff00';
  for (const r of F.roads) {
    const s = ROAD[r.k];
    if (!s || r.tn) continue;
    traceLine(ctx, r.p); ctx.lineWidth = roadWidth(r) + 2 * (s.side || s.shoulder || 0) + 1.6; ctx.stroke();
  }
  for (const l of F.lines) if (l.k.startsWith('rail_') || l.k.startsWith('water_')) { traceLine(ctx, l.p); ctx.lineWidth = 5; ctx.stroke(); }
  ctx.fillStyle = '#0000ff';
  for (const p of F.sea) { tracePoly(ctx, p); ctx.fill(); }
  for (const a of F.areas) if (OPEN.has(a.k)) { tracePoly(ctx, a.p); ctx.fill(); }

  halo.setTransform(1, 0, 0, 1, 0, 0);
  halo.clearRect(0, 0, W, H);
  halo.setTransform(1, 0, 0, 1, -x0, -z0);
  halo.lineJoin = 'round'; halo.fillStyle = halo.strokeStyle = '#fff'; halo.lineWidth = 54;
  for (const b of F.buildings) if (b.house) { tracePoly(halo, b.p); halo.fill(); halo.stroke(); }

  const d = ctx.getImageData(0, 0, W, H).data, h = halo.getImageData(0, 0, W, H).data;
  const at = (ch, x, z) => {
    const ix = Math.floor(x - x0), iz = Math.floor(z - z0);
    if (ix < 0 || iz < 0 || ix >= W || iz >= H) return true;
    return d[(iz * W + ix) * 4 + ch] > 100;
  };
  return {
    building: (x, z) => at(0, x, z), road: (x, z) => at(1, x, z), open: (x, z) => at(2, x, z),
    nearHouse: (x, z) => { const ix = Math.floor(x - x0), iz = Math.floor(z - z0); return ix >= 0 && iz >= 0 && ix < W && iz < H && h[(iz * W + ix) * 4 + 3] > 100; },
  };
}
const OPEN = new Set(['pitch', 'parking', 'playground', 'pedestrian', 'industrial', 'commercial', 'retail', 'railway', 'grass', 'greenfield', 'grassland', 'recreation_ground', 'allotments',
  'forest', 'wood', 'scrub', 'water', 'basin', 'reservoir', 'marina', 'farmland', 'meadow', 'construction', 'beach', 'sand', 'wetland', 'golf_course', 'heath', 'brownfield']);
