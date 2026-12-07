// Bygger 3D-bygninger ud fra OpenStreetMaps grundplaner: vægge med vinduer,
// sadeltage på huse og flade tage på store bygninger.
import * as THREE from 'three';
import { polyArea, obb, pointInPoly, polyBounds, rng } from './util.js';

const WALLS_HOUSE = ['#d9c28e', '#cba76b', '#a8624a', '#b46a4e', '#ece7dc', '#e4ded1', '#c8b89d', '#9a938a', '#7a5a4c', '#dccfb4'];
const WALLS_SMALL = ['#5c4b3f', '#7b6b59', '#d9d4c8', '#8c8c89', '#4d5154', '#9c5b45', '#3f3a36'];
const WALLS_BIG = ['#cfc6b4', '#bab4a8', '#a9634b', '#dad6cc', '#9d968b', '#c3a878', '#b8715a'];
const ROOF_TILE = ['#a8492f', '#b3563b', '#9b402c', '#904b36', '#a8492f', '#3c3d42', '#4b4c51', '#303134', '#6c4b3d', '#5b5e64'];
const ROOF_FLAT = ['#56585c', '#63656b', '#797b7e', '#4b4d51', '#8d8c87'];

const SMALL = new Set(['garage', 'garages', 'carport', 'shed', 'hut', 'greenhouse', 'allotment_house', 'service', 'roof']);
const FLAT_TYPES = new Set(['school', 'sports_centre', 'sports_hall', 'industrial', 'retail', 'commercial', 'apartments', 'construction', 'warehouse', 'office', 'hospital', 'university', 'supermarket']);

class Acc {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; }
  // Trekant med flad normal. "want" bestemmer hvilken vej fladen skal vende.
  tri(a, b, c, ua, ub, uc, col, want) {
    const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
    const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
    let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-5) return;
    nx /= l; ny /= l; nz /= l;
    if (nx * want[0] + ny * want[1] + nz * want[2] < 0) {
      [b, c] = [c, b]; [ub, uc] = [uc, ub];
      nx = -nx; ny = -ny; nz = -nz;
    }
    this.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    this.nor.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    this.uv.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
    for (let i = 0; i < 3; i++) this.col.push(col.r, col.g, col.b);
  }
  quad(a, b, c, d, ua, ub, uc, ud, col, want) {
    this.tri(a, b, c, ua, ub, uc, col, want);
    this.tri(a, c, d, ua, uc, ud, col, want);
  }
  box(cx, cz, y0, w, d, h, ang, col) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const P = (lx, lz, y) => [cx + lx * ca - lz * sa, y, cz + lx * sa + lz * ca];
    const hw = w / 2, hd = d / 2, y1 = y0 + h, Z = [0, 0];
    const c = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4];
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      const want = [mx * ca - mz * sa, 0, mx * sa + mz * ca];
      this.quad(P(a[0], a[1], y0), P(b[0], b[1], y0), P(b[0], b[1], y1), P(a[0], a[1], y1), Z, Z, Z, Z, col, want);
    }
    this.quad(P(-hw, -hd, y1), P(hw, -hd, y1), P(hw, hd, y1), P(-hw, hd, y1), Z, Z, Z, Z, col, [0, 1, 0]);
  }
  mesh(material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    const m = new THREE.Mesh(g, material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

function windowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#f1f1f1'; x.fillRect(0, 0, 128, 128);
  x.fillStyle = 'rgba(0,0,0,0.045)';
  for (let y = 0; y < 128; y += 8) x.fillRect(0, y, 128, 1);
  for (let y = 0; y < 128; y += 8) for (let i = 0; i < 8; i++) x.fillRect(((y / 8) % 2) * 8 + i * 16, y, 1, 8);
  x.fillStyle = '#d5d2c9'; x.fillRect(0, 118, 128, 10);           // sokkel
  x.fillStyle = '#fbfbf8'; x.fillRect(38, 28, 52, 58);            // karm
  const g = x.createLinearGradient(0, 32, 0, 82);
  g.addColorStop(0, '#5d7890'); g.addColorStop(1, '#27323f');
  x.fillStyle = g; x.fillRect(42, 32, 44, 50);
  x.fillStyle = '#fbfbf8'; x.fillRect(63, 32, 2, 50); x.fillRect(42, 52, 44, 2);
  x.fillStyle = 'rgba(255,255,255,0.22)';
  x.beginPath(); x.moveTo(44, 50); x.lineTo(60, 34); x.lineTo(62, 34); x.lineTo(62, 40); x.lineTo(50, 50); x.fill();
  x.fillStyle = '#c9c6bd'; x.fillRect(36, 86, 56, 3);             // sålbænk
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function roofTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, 64, 64);
  for (let r = 0; r < 2; r++) {
    const y = r * 32;
    const g = x.createLinearGradient(0, y, 0, y + 32);
    g.addColorStop(0, 'rgba(0,0,0,0.0)'); g.addColorStop(0.8, 'rgba(0,0,0,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.34)');
    x.fillStyle = g; x.fillRect(0, y, 64, 32);
    x.fillStyle = 'rgba(0,0,0,0.12)';
    for (let i = 0; i < 4; i++) x.fillRect(i * 16 + (r ? 8 : 0), y, 1.5, 32);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const ROOF_FLAT_UV = [0.3, 0.3];
const validHex = (s) => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);

// Bestemmer én gang for alle hver bygnings form og farver (så 3D-model og malet oversigtskort passer sammen).
export function styleBuildings(buildings, rand) {
  const color = (hex, vary = 0.08) => {
    const c = new THREE.Color(hex);
    const f = 1 + (rand() - 0.5) * 2 * vary;
    c.r *= f; c.g *= f; c.b *= f;
    return c;
  };
  const pick = (arr) => arr[(rand() * arr.length) | 0];
  const out = [];
  buildings.forEach((b, index) => {
    let ring = b.p, area = polyArea(ring);
    if (area < 0) {
      const r = [];
      for (let i = ring.length - 2; i >= 0; i -= 2) r.push(ring[i], ring[i + 1]);
      ring = r; area = -area;
    }
    if (area < 3) return;
    const box = obb(ring);
    const t = b.t;
    const isChurch = t === 'church' || t === 'chapel' || t === 'cathedral';
    const small = SMALL.has(t) || (t === 'yes' && area < 42);
    const narrow = box.hv * 2 <= 13.5;
    const o = { windows: false, gabled: false, parapet: 0, floors: 1 };
    if (isChurch) {
      Object.assign(o, { wallH: 7.5, gabled: true, roofH: Math.min(box.hv * 1.15, 6.5), wallCol: color('#efeadf', 0.02), roofCol: color('#a8492f', 0.03) });
    } else if (small) {
      const flat = t === 'carport' || t === 'garage' || t === 'garages' || t === 'roof' || t === 'service';
      Object.assign(o, {
        wallH: t === 'carport' ? 2.3 : 2.5 + rand() * 0.3,
        gabled: !flat, roofH: Math.min(box.hv * 0.5, 1.1),
        wallCol: t === 'greenhouse' ? color('#bcd6d2', 0.03) : color(pick(WALLS_SMALL)),
        roofCol: t === 'greenhouse' ? color('#cfe6e2', 0.03) : color(flat ? pick(ROOF_FLAT) : pick(ROOF_TILE.slice(5)), 0.1),
      });
    } else if (FLAT_TYPES.has(t) || area > 900 || (!narrow && area > 420)) {
      const lv = b.lv ? Math.min(b.lv, 20) : area > 1800 ? 2 : rand() < 0.4 ? 2 : 1;
      Object.assign(o, {
        floors: lv, wallH: lv * (lv > 4 ? 2.9 : 3.4) + 0.4, windows: true, parapet: 0.45,
        wallCol: color(pick(WALLS_BIG)), trimCol: color('#8f8d87', 0.05), roofCol: color(pick(ROOF_FLAT), 0.06),
      });
    } else {
      const lv = b.lv ? Math.min(b.lv, 5) : rand() < 0.16 ? 2 : 1;
      Object.assign(o, {
        floors: lv, wallH: lv * 2.9 + 0.3, windows: true, gabled: true,
        roofH: Math.min(Math.max(box.hv * 0.72, 1.2), 4.4),
        wallCol: color(pick(WALLS_HOUSE)), roofCol: color(pick(ROOF_TILE), 0.07),
      });
    }
    if (b.h && !isChurch && b.h < 120) o.wallH = Math.max(2.3, b.h - (o.gabled ? o.roofH : 0));
    if (validHex(b.c)) o.wallCol = color(b.c, 0.02);
    if (validHex(b.rc)) o.roofCol = color(b.rc, 0.02);
    out.push({ p: ring, area, box, o, isChurch, house: !small, seed: 1000 + index, roofCss: '#' + o.roofCol.getHexString() });
  });
  return out;
}

// Ring med ekstra punkter hvor tagryggen krydser en væg
function wallPoints(ring, o, box) {
  const vc = (x, z) => (x - box.cx) * box.vx + (z - box.cz) * box.vz;
  const EPS = 0.02;
  const pts = [];
  const n = ring.length / 2;
  for (let i = 0; i < n; i++) {
    const ax = ring[i * 2], az = ring[i * 2 + 1];
    const j = (i + 1) % n, bx = ring[j * 2], bz = ring[j * 2 + 1];
    const va = vc(ax, az), vb = vc(bx, bz);
    if (pts.length && Math.hypot(pts[pts.length - 1].x - ax, pts[pts.length - 1].z - az) < 0.02) continue;
    pts.push({ x: ax, z: az, v: va });
    if (o.gabled && ((va > EPS && vb < -EPS) || (va < -EPS && vb > EPS))) {
      const t = va / (va - vb);
      pts.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t, v: 0 });
    }
  }
  return pts;
}

// Vinduespladser i stueetagen: ét sted bag hvert vindue, hvor en soldat kan stå og skyde ud.
// Pladsen ligger en halv meter inde bag muren, så soldaten ser ud gennem sit eget vindue, men ikke gennem husets andre vægge.
export function windowSlots(b) {
  const { p: ring, o, box } = b;
  if (!o.windows) return [];
  const pts = wallPoints(ring, o, box), m = pts.length, out = [];
  if (m < 3) return out;
  const fh = o.wallH / o.floors;
  for (let i = 0; i < m; i++) {
    const A = pts[i], B = pts[(i + 1) % m];
    const dx = B.x - A.x, dz = B.z - A.z, len = Math.hypot(dx, dz);
    if (len < 2.3) continue;
    const nw = Math.max(1, Math.round(len / 3.3)), nx = dz / len, nz = -dx / len;
    for (let k = 0; k < nw; k++) {
      const t = (k + 0.5) / nw, d = t * len;
      if (d < 1.2 || len - d < 1.2) continue;      // ikke helt ude ved hjørnet
      const wx = A.x + dx * t, wz = A.z + dz * t, x = wx - nx * 0.5, z = wz - nz * 0.5;
      if (!pointInPoly(ring, x, z)) continue;
      out.push({ x, z, wx, wz, nx, nz, w: (0.344 * len) / nw, h: 0.39 * fh, y: 0.555 * fh, taken: null });
    }
  }
  return out;
}

function buildOne(acc, ring, o, box) {
  const { win, plain, roof } = acc;
  const vc = (x, z) => (x - box.cx) * box.vx + (z - box.cz) * box.vz;
  const uc = (x, z) => (x - box.cx) * box.ux + (z - box.cz) * box.uz;
  const hv = Math.max(box.hv, 0.01);
  const rh = (v) => (o.gabled ? Math.max(0, o.roofH * (1 - Math.abs(v) / hv)) : 0);
  const EPS = 0.02;

  const pts = wallPoints(ring, o, box);
  const m = pts.length;
  if (m < 3) return;
  const H = o.wallH, Z = [0, 0];

  for (let i = 0; i < m; i++) {
    const A = pts[i], B = pts[(i + 1) % m];
    const dx = B.x - A.x, dz = B.z - A.z, len = Math.hypot(dx, dz);
    if (len < 0.02) continue;
    const want = [dz / len, 0, -dx / len];
    const a0 = [A.x, 0, A.z], b0 = [B.x, 0, B.z], a1 = [A.x, H, A.z], b1 = [B.x, H, B.z];
    if (o.windows) {
      const nw = len < 2.3 ? 0 : Math.max(1, Math.round(len / 3.3));
      const u0 = nw ? 0 : 0.04, u1 = nw ? nw : 0.04;
      win.quad(a0, b0, b1, a1, [u0, 0], [u1, 0], [u1, o.floors], [u0, o.floors], o.wallCol, want);
    } else {
      plain.quad(a0, b0, b1, a1, Z, Z, Z, Z, o.wallCol, want);
    }
    const ta = H + rh(A.v), tb = H + rh(B.v);
    if (ta > H + 0.01 || tb > H + 0.01) plain.quad(a1, b1, [B.x, tb, B.z], [A.x, ta, A.z], Z, Z, Z, Z, o.wallCol, want);
    if (o.parapet) {
      const p = H + o.parapet;
      plain.quad(a1, b1, [B.x, p, B.z], [A.x, p, A.z], Z, Z, Z, Z, o.trimCol, want);
    }
  }

  const up = [0, 1, 0];
  if (o.gabled) {
    const slope = Math.sqrt(1 + (o.roofH / hv) ** 2);
    for (const s of [1, -1]) {
      const half = pts.filter((p) => s * p.v >= -1e-4);
      if (half.length < 3) continue;
      const tris = THREE.ShapeUtils.triangulateShape(half.map((p) => new THREE.Vector2(p.x, p.z)), []);
      for (const t of tris) {
        const P = t.map((i) => half[i]);
        const V = P.map((p) => [p.x, H + rh(p.v), p.z]);
        const U = P.map((p) => [uc(p.x, p.z) / 0.9, (Math.abs(p.v) * slope) / 0.9]);
        roof.tri(V[0], V[1], V[2], U[0], U[1], U[2], o.roofCol, up);
      }
    }
  } else {
    const y = H + (o.parapet ? 0.05 : 0);
    const tris = THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p.x, p.z)), []);
    for (const t of tris) {
      const V = t.map((i) => [pts[i].x, y, pts[i].z]);
      roof.tri(V[0], V[1], V[2], ROOF_FLAT_UV, ROOF_FLAT_UV, ROOF_FLAT_UV, o.roofCol, up);
    }
  }
}

export function makeBuildingMaterials() {
  return {
    win: new THREE.MeshStandardMaterial({ map: windowTexture(), vertexColors: true, roughness: 0.9, metalness: 0 }),
    plain: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, side: THREE.DoubleSide }),
    roof: new THREE.MeshStandardMaterial({ map: roofTexture(), vertexColors: true, roughness: 0.82, metalness: 0, side: THREE.DoubleSide }),
  };
}

// Bygger alle bygninger i én flise som tre sammenlagte net (vægge med vinduer, glatte flader, tage).
export function buildTileBuildings(list, mats) {
  const acc = { win: new Acc(), plain: new Acc(), roof: new Acc() };
  for (const b of list) {
    const { p: ring, o, box, area } = b;
    const rand = rng(b.seed);
    const tone = (hex, vary) => { const c = new THREE.Color(hex), f = 1 + (rand() - 0.5) * 2 * vary; c.r *= f; c.g *= f; c.b *= f; return c; };
    buildOne(acc, ring, o, box);

    // Skorsten på beboelseshuse
    if (o.gabled && o.windows && area > 60 && rand() < 0.8) {
      const du = (rand() - 0.5) * box.hu * 1.2, dv = (rand() - 0.5) * box.hv * 0.5;
      const x = box.cx + box.ux * du + box.vx * dv, z = box.cz + box.uz * du + box.vz * dv;
      if (pointInPoly(ring, x, z)) {
        const top = o.wallH + o.roofH * (1 - Math.abs(dv) / box.hv);
        acc.plain.box(x, z, top - 0.9, 0.75, 0.6, 1.75, Math.atan2(box.uz, box.ux), tone(rand() < 0.5 ? '#8a4a38' : '#cfcabd', 0.08));
      }
    }
    if (b.isChurch && box.hu > 8) {
      // Tårn i den vestlige ende af skibet
      const sgn = box.ux < 0 ? 1 : -1;
      const tw = Math.min(box.hv * 2 * 0.95, 8), c = box.hu - tw / 2;
      const tx = box.cx + box.ux * sgn * c, tz = box.cz + box.uz * sgn * c;
      const h = tw / 2, R = [];
      for (const [du, dv] of [[-h, -h], [h, -h], [h, h], [-h, h]]) R.push(tx + box.ux * du + box.vx * dv, tz + box.uz * du + box.vz * dv);
      const tr = polyArea(R) < 0 ? [R[6], R[7], R[4], R[5], R[2], R[3], R[0], R[1]] : R;
      buildOne(acc, tr, { wallH: 15, gabled: true, roofH: 4.2, windows: false, wallCol: o.wallCol, roofCol: o.roofCol, parapet: 0, floors: 1 }, obb(tr));
    }
    // Detaljer på store flade tage
    if (!o.gabled && o.parapet && area > 350) {
      const bb = polyBounds(ring);
      const k = Math.min(9, Math.floor(area / 260));
      const ang = Math.atan2(box.uz, box.ux);
      for (let i = 0, tries = 0; i < k && tries < 60; tries++) {
        const x = bb.x0 + rand() * (bb.x1 - bb.x0), z = bb.z0 + rand() * (bb.z1 - bb.z0);
        if (!pointInPoly(ring, x, z)) continue;
        let ok = true;
        for (const [ox, oz] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) if (!pointInPoly(ring, x + ox, z + oz)) ok = false;
        if (!ok) continue;
        if (rand() < 0.5) acc.plain.box(x, z, o.wallH, 1.6 + rand() * 1.8, 1.4 + rand() * 1.2, 0.8 + rand() * 0.7, ang, tone('#b4b6b8', 0.08));
        else acc.plain.box(x, z, o.wallH, 2.2, 2.2, 0.35, ang, tone('#9fc0cf', 0.05));
        i++;
      }
    }
  }
  const group = new THREE.Group();
  for (const k of ['win', 'plain', 'roof']) if (acc[k].pos.length) group.add(acc[k].mesh(mats[k]));
  return group;
}
