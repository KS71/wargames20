// Henter OpenStreetMap-data for en hel kommune og skriver data/map-data.js
// Brug: node tools/fetch-osm.mjs ["Kommunenavn"]
// Koordinater gemmes i meter i forhold til et fast nulpunkt (Brøndbyvester Kirke): x mod øst, y mod nord.
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NAME = process.argv[2] ?? 'Brøndby Kommune';
const LAT = 55.6458, LON = 12.4091;
const SEARCH = '55.55,12.25,55.75,12.60';
const TILE = 250;
const M_LAT = 111320, M_LON = 111320 * Math.cos((LAT * Math.PI) / 180);

const SERVERS = ['https://overpass.openstreetmap.fr/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter', 'https://overpass-api.de/api/interpreter'];
// Svar gemmes i tools/.cache, så en afbrudt hentning kan fortsætte hvor den slap.
const CACHE = join(dirname(fileURLToPath(import.meta.url)), '.cache');
mkdirSync(CACHE, { recursive: true });
async function overpass(query, label) {
  const cacheFile = join(CACHE, label.replace(/[^a-z0-9]+/gi, '_') + '.json');
  if (existsSync(cacheFile)) { console.log(`${label}: fra cache`); return JSON.parse(readFileSync(cacheFile, 'utf8')).elements; }
  for (let attempt = 0; attempt < 24; attempt++) {
    const url = SERVERS[attempt % SERVERS.length];
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'User-Agent': 'osm-prototype-script/1.0', 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(query),
        signal: AbortSignal.timeout(300000),
      });
      const text = await res.text();
if (text.trimStart().startsWith('{')) { writeFileSync(cacheFile, text); console.log(`${label}: ${(text.length / 1e6).toFixed(1)} MB`); return JSON.parse(text).elements; }
      console.log(`${label}: forsøg ${attempt + 1} gav ikke data (HTTP ${res.status})`);
    } catch (e) {
      console.log(`${label}: forsøg ${attempt + 1} fejlede: ${e.message}`);
    }
    await new Promise((r) => setTimeout(r, 20000));
  }
  throw new Error('Kunne ikke hente ' + label);
}

const r1 = (v) => Math.round(v * 10) / 10;
const toXY = (g) => [r1((g.lon - LON) * M_LON), r1((g.lat - LAT) * M_LAT)];
const flat = (geom) => { const o = []; for (const g of geom) { const [x, y] = toXY(g); o.push(x, y); } return o; };
const isClosed = (p) => p.length >= 8 && p[0] === p[p.length - 2] && p[1] === p[p.length - 1];

// Sætter linjestykker sammen til kæder. directed = kun ende-mod-start (kystlinjer har retning).
function stitch(lines, directed) {
  const chains = lines.map((l) => l.slice());
  const key = (p, i) => p[i] + ',' + p[i + 1];
  let merged = true;
  while (merged) {
    merged = false;
    outer: for (let i = 0; i < chains.length; i++) {
      const a = chains[i];
      if (isClosed(a)) continue;
      for (let j = 0; j < chains.length; j++) {
        if (i === j) continue;
        let b = chains[j];
        if (isClosed(b)) continue;
        const aEnd = key(a, a.length - 2);
        if (aEnd === key(b, 0)) { chains[i] = a.concat(b.slice(2)); chains.splice(j, 1); merged = true; break outer; }
        if (!directed && aEnd === key(b, b.length - 2)) {
          const rev = [];
          for (let k = b.length - 2; k >= 0; k -= 2) rev.push(b[k], b[k + 1]);
          chains[i] = a.concat(rev.slice(2)); chains.splice(j, 1); merged = true; break outer;
        }
      }
    }
  }
  return chains;
}
function pointInPoly(p, x, y) {
  let c = false;
  for (let i = 0, n = p.length, j = n - 2; i < n; j = i, i += 2) {
    if (p[i + 1] > y !== p[j + 1] > y && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) c = !c;
  }
  return c;
}
const signedArea = (p) => { let s = 0; for (let i = 0, n = p.length; i < n; i += 2) { const j = (i + 2) % n; s += p[i] * p[j + 1] - p[j] * p[i + 1]; } return s / 2; };

// ---------- 1. Kommunegrænsen ----------
const rel = await overpass(`[out:json][timeout:120][bbox:${SEARCH}];relation["boundary"="administrative"]["name"="${NAME}"];out geom;`, 'kommunegrænse');
if (!rel.length) throw new Error('Fandt ikke ' + NAME);
const outer = rel[0].members.filter((m) => m.type === 'way' && m.role !== 'inner' && m.geometry).map((m) => flat(m.geometry));
const boundary = stitch(outer, false).filter(isClosed).map((p) => p.slice(0, -2));
if (!boundary.length) throw new Error('Kommunegrænsen kunne ikke samles til en ring');
const inKommune = (x, y) => boundary.some((b) => pointInPoly(b, x, y));

let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
for (const b of boundary) for (let i = 0; i < b.length; i += 2) { bx0 = Math.min(bx0, b[i]); bx1 = Math.max(bx1, b[i]); by0 = Math.min(by0, b[i + 1]); by1 = Math.max(by1, b[i + 1]); }
// Kortets ramme: hele fliser, med én flises luft omkring kommunen
const X0 = (Math.floor(bx0 / TILE) - 1) * TILE, X1 = (Math.ceil(bx1 / TILE) + 1) * TILE;
const Y0 = (Math.floor(by0 / TILE) - 1) * TILE, Y1 = (Math.ceil(by1 / TILE) + 1) * TILE;
const NX = (X1 - X0) / TILE, NY = (Y1 - Y0) / TILE;
console.log(`ramme: ${(X1 - X0) / 1000} × ${(Y1 - Y0) / 1000} km, ${NX} × ${NY} fliser`);

// Aktive fliser: dem der rører kommunen, plus naboerne
const touch = new Uint8Array(NX * NY);
for (let ty = 0; ty < NY; ty++) for (let tx = 0; tx < NX; tx++) {
  const x = X0 + tx * TILE, y = Y0 + ty * TILE;
  let hit = false;
  for (let sy = 0; sy <= 4 && !hit; sy++) for (let sx = 0; sx <= 4 && !hit; sx++) hit = inKommune(x + (sx * TILE) / 4, y + (sy * TILE) / 4);
  touch[ty * NX + tx] = hit ? 1 : 0;
}
const active = new Uint8Array(NX * NY);
for (let ty = 0; ty < NY; ty++) for (let tx = 0; tx < NX; tx++) {
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const ax = tx + dx, ay = ty + dy;
    if (ax >= 0 && ay >= 0 && ax < NX && ay < NY && touch[ay * NX + ax]) active[ty * NX + tx] = 1;
  }
}
const isActive = (x, y) => { const tx = Math.floor((x - X0) / TILE), ty = Math.floor((y - Y0) / TILE); return tx >= 0 && ty >= 0 && tx < NX && ty < NY && active[ty * NX + tx] === 1; };
console.log('aktive fliser:', active.reduce((a, b) => a + b, 0), 'af', NX * NY);

// ---------- 2. Kortdata, hentet i fire kvadranter ----------
const lat0 = LAT + Y0 / M_LAT, lat1 = LAT + Y1 / M_LAT, lon0 = LON + X0 / M_LON, lon1 = LON + X1 / M_LON;
const latM = (lat0 + lat1) / 2, lonM = (lon0 + lon1) / 2;
const quads = [[lat0, lon0, latM, lonM], [lat0, lonM, latM, lon1], [latM, lon0, lat1, lonM], [latM, lonM, lat1, lon1]];
const seen = new Set(), elements = [];
for (const [i, q] of quads.entries()) {
  const bbox = q.map((v) => v.toFixed(6)).join(',');
  const els = await overpass(`[out:json][timeout:240][maxsize:1073741824][bbox:${bbox}];
(
  way["building"]; relation["building"]["type"="multipolygon"];
  way["highway"]; way["landuse"]; relation["landuse"]["type"="multipolygon"];
  way["leisure"]; way["natural"]; relation["natural"]["type"="multipolygon"];
  way["amenity"="parking"]; way["waterway"]; way["barrier"="hedge"]; way["railway"];
  node["natural"="tree"];
);
out geom tags;`, `kvadrant ${i + 1}/4`);
  for (const e of els) { const k = e.type[0] + e.id; if (!seen.has(k)) { seen.add(k); elements.push(e); } }
}

// ---------- 3. Omsæt til spillets format ----------
const out = {
  center: [LAT, LON], name: NAME, tile: TILE, bounds: [X0, Y0, X1, Y1], nx: NX, ny: NY,
  active: Array.from(active).join(''), boundary,
  buildings: [], roads: [], areas: [], lines: [], trees: [], sea: [], islands: [],
};
const inFrame = (p, pad = 0) => { for (let i = 0; i < p.length; i += 2) if (p[i] >= X0 - pad && p[i] <= X1 + pad && p[i + 1] >= Y0 - pad && p[i + 1] <= Y1 + pad) return true; return false; };
const centroid = (p) => { let sx = 0, sy = 0; const n = p.length / 2; for (let i = 0; i < p.length; i += 2) { sx += p[i]; sy += p[i + 1]; } return [sx / n, sy / n]; };

function addBuilding(p, t) {
  if (!isClosed(p)) return;
  const [cx, cy] = centroid(p);
  if (!isActive(cx, cy)) return;
  const b = { p: p.slice(0, -2), t: t.building };
  if (t['building:levels']) b.lv = parseFloat(t['building:levels']);
  if (t.height) b.h = parseFloat(t.height);
  if (t['building:colour']) b.c = t['building:colour'];
  if (t['roof:colour']) b.rc = t['roof:colour'];
  if (t.amenity === 'place_of_worship') b.t = 'church';
  out.buildings.push(b);
}
function areaKind(t) {
  if (t.natural === 'water') return 'water';
  if (t.natural) return t.natural;
  if (t.leisure) return t.leisure;
  if (t.amenity === 'parking') return 'parking';
  if (t.landuse) return t.landuse;
  return null;
}
const SKIP_AREA = new Set(['residential', 'sports_centre', 'tree_row', 'coastline', 'nature_reserve', 'track', 'military', 'education']);
const coast = [];

for (const e of elements) {
  const t = e.tags ?? {};
  if (e.type === 'node') {
    const [x, y] = toXY(e);
    if (isActive(x, y)) out.trees.push(x, y);
    continue;
  }
  if (e.type === 'relation') {
    for (const m of e.members ?? []) {
      if (m.role !== 'outer' || !m.geometry) continue;
      const p = flat(m.geometry);
      if (t.building) addBuilding(p, t);
      else { const k = areaKind(t); if (k && !SKIP_AREA.has(k) && isClosed(p) && inFrame(p)) out.areas.push({ p: p.slice(0, -2), k }); }
    }
    continue;
  }
  if (!e.geometry) continue;
  const p = flat(e.geometry);
  if (t.natural === 'coastline') { coast.push(p); continue; }
  if (t.building) { addBuilding(p, t); continue; }
  if (t.highway) {
    if (!inFrame(p, 30)) continue;
    if (t.area === 'yes' && isClosed(p)) { out.areas.push({ p: p.slice(0, -2), k: 'pedestrian' }); continue; }
    const r = { p, k: t.highway };
    if (t.lanes) r.lanes = parseInt(t.lanes);
    if (t.oneway === 'yes') r.ow = 1;
    if (t.bridge && t.bridge !== 'no') r.br = 1;
    if (t.tunnel && t.tunnel !== 'no') r.tn = 1;
    out.roads.push(r);
    continue;
  }
  if (t.railway) { if (inFrame(p, 30) && !t.tunnel) out.lines.push({ p, k: 'rail_' + t.railway }); continue; }
  if (t.waterway) { if (inFrame(p, 30) && !t.tunnel) out.lines.push({ p, k: 'water_' + t.waterway }); continue; }
  if (t.barrier === 'hedge') { if (inFrame(p, 5)) out.lines.push({ p, k: 'hedge' }); continue; }
  if (t.natural === 'tree_row') { if (inFrame(p, 5)) out.lines.push({ p, k: 'tree_row' }); continue; }
  const k = areaKind(t);
  if (k && !SKIP_AREA.has(k) && isClosed(p) && inFrame(p)) out.areas.push({ p: p.slice(0, -2), k });
}

// ---------- 4. Hav ud fra kystlinjen ----------
// Kystlinjer har land på venstre hånd. Vi klipper dem til rammen og lukker hver havflade langs rammens kant.
const inside = (x, y) => x >= X0 && x <= X1 && y >= Y0 && y <= Y1;
function cross(ax, ay, bx, by) {            // skæring mellem stykket a->b og rammen (a og b på hver sin side)
  let lo = 0, hi = 1;
  const ain = inside(ax, ay);
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (inside(ax + (bx - ax) * m, ay + (by - ay) * m) === ain) lo = m; else hi = m; }
  const t = ain ? lo : hi;
  return [Math.min(X1, Math.max(X0, ax + (bx - ax) * t)), Math.min(Y1, Math.max(Y0, ay + (by - ay) * t))];
}
// Position langs rammens kant, med uret set med nord opad: top V->Ø, højre N->S, bund Ø->V, venstre S->N
function edgeT(x, y) {
  const e = 0.5;
  if (Math.abs(y - Y1) < e) return (x - X0) / (X1 - X0);
  if (Math.abs(x - X1) < e) return 1 + (Y1 - y) / (Y1 - Y0);
  if (Math.abs(y - Y0) < e) return 2 + (X1 - x) / (X1 - X0);
  return 3 + (y - Y0) / (Y1 - Y0);
}
const CORNERS = [[X1, Y1, 1], [X1, Y0, 2], [X0, Y0, 3], [X0, Y1, 4]];
const pieces = [];
for (const chain of stitch(coast, true)) {
  if (isClosed(chain)) {
    const ring = chain.slice(0, -2);
    if (!inFrame(ring)) continue;
    let allIn = true;
    for (let i = 0; i < ring.length; i += 2) if (!inside(ring[i], ring[i + 1])) allIn = false;
    if (allIn) { (signedArea(ring) > 0 ? out.islands : out.sea).push(ring); continue; }   // mod uret = ø (land til venstre)
  }
  let cur = null;
  for (let i = 0; i + 3 < chain.length; i += 2) {
    const ax = chain[i], ay = chain[i + 1], bx = chain[i + 2], by = chain[i + 3];
    const ain = inside(ax, ay), bin = inside(bx, by);
    if (ain && !cur) cur = i === 0 ? null : [ax, ay];             // starter inde i rammen uden at komme fra kanten: løs ende
    if (ain && bin) { if (cur) cur.push(bx, by); }
    else if (ain && !bin) { if (cur) { cur.push(...cross(ax, ay, bx, by)); pieces.push(cur); } cur = null; }
    else if (!ain && bin) { cur = [...cross(ax, ay, bx, by), bx, by]; }
  }
}
const used = new Array(pieces.length).fill(false);
for (let s = 0; s < pieces.length; s++) {
  if (used[s]) continue;
  const ring = [];
  let i = s;
  for (let guard = 0; guard < pieces.length + 1; guard++) {
    used[i] = true;
    ring.push(...pieces[i]);
    const te = edgeT(pieces[i][pieces[i].length - 2], pieces[i][pieces[i].length - 1]);
    // næste kyststykke med uret langs kanten
    let next = -1, best = Infinity;
    for (let j = 0; j < pieces.length; j++) {
      let d = edgeT(pieces[j][0], pieces[j][1]) - te;
      if (d < 0) d += 4;
      if (d < best) { best = d; next = j; }
    }
    for (const [cx, cy, ct] of CORNERS) { let d = ct - te; if (d < 0) d += 4; if (d > 0 && d < best) ring.push(cx, cy); }
    // hjørnerne skal i rækkefølge med uret fra te
    if (next === s) break;
    if (used[next]) break;
    i = next;
  }
  if (ring.length >= 6) out.sea.push(ring.map(r1));
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'data'), { recursive: true });
const file = join(root, 'data', 'map-data.js');
const json = JSON.stringify(out);
writeFileSync(file, '// Kortdata © OpenStreetMap-bidragydere (ODbL)\nwindow.MAP_DATA = ' + json + ';\n');

const count = (arr, key) => { const c = {}; for (const a of arr) c[a[key]] = (c[a[key]] ?? 0) + 1; return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `${k}:${v}`).join(' '); };
console.log('bygninger', out.buildings.length, '|', count(out.buildings, 't'));
console.log('veje', out.roads.length, '|', count(out.roads, 'k'));
console.log('områder', out.areas.length, '|', count(out.areas, 'k'));
console.log('linjer', out.lines.length, '|', count(out.lines, 'k'));
console.log('træer', out.trees.length / 2, '· kyststykker', coast.length, '· havflader', out.sea.length, '· øer', out.islands.length);
console.log(`skrev ${file} (${(json.length / 1e6).toFixed(1)} MB)`);
