// Træer, buske, hække og parkerede biler – bygges for én flise ad gangen.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pointInPoly, polyBounds, obb } from './util.js';
import { ROAD, roadWidth, WOOD_KINDS } from './ground.js';

const hash = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };

// Giver hver trekant en farve; toppen lysere end undersiden.
function paint(geo, hex, { jitter = 0, shadeY = 0, wobble = 0 } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const pos = g.attributes.position;
  if (wobble) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const k = 1 + (hash(x, y, z) - 0.5) * wobble;
      pos.setXYZ(i, x * k, y * (1 + (hash(z, x, y) - 0.5) * wobble), z * k);
    }
  }
  g.computeVertexNormals();
  const base = new THREE.Color(hex);
  const col = new Float32Array(pos.count * 3);
  const nor = g.attributes.normal;
  for (let i = 0; i < pos.count; i += 3) {
    const ny = (nor.getY(i) + nor.getY(i + 1) + nor.getY(i + 2)) / 3;
    const f = (1 + ny * shadeY) * (1 + (hash(pos.getX(i), pos.getY(i), pos.getZ(i)) - 0.5) * jitter);
    for (let k = 0; k < 3; k++) col.set([base.r * f, base.g * f, base.b * f], (i + k) * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

function leafyGeometry() {
  const parts = [paint(new THREE.CylinderGeometry(0.16, 0.3, 2.8, 5, 1, true).translate(0, 1.4, 0), '#584232', { jitter: 0.15 })];
  parts.push(paint(new THREE.IcosahedronGeometry(2.2, 1).scale(1, 0.86, 1).translate(0, 4.2, 0), '#4d7733', { jitter: 0.24, shadeY: 0.3, wobble: 0.24 }));
  for (const [x, y, z, r] of [[1.3, 3.5, 0.6, 1.5], [-1.1, 3.6, -0.8, 1.6], [-0.2, 3.4, 1.3, 1.35]]) {
    parts.push(paint(new THREE.IcosahedronGeometry(r, 0).scale(1, 0.86, 1).translate(x, y, z), '#4d7733', { jitter: 0.24, shadeY: 0.3, wobble: 0.2 }));
  }
  return mergeGeometries(parts);
}
function smallTreeGeometry() {
  return mergeGeometries([
    paint(new THREE.CylinderGeometry(0.14, 0.24, 2.4, 4, 1, true).translate(0, 1.2, 0), '#584232', { jitter: 0.15 }),
    paint(new THREE.IcosahedronGeometry(2.0, 1).scale(1, 0.92, 1).translate(0, 3.7, 0), '#52803a', { jitter: 0.26, shadeY: 0.3, wobble: 0.3 }),
  ]);
}
// Billig model til skov, hvor der står mange træer tæt
function forestTreeGeometry() {
  return mergeGeometries([
    paint(new THREE.CylinderGeometry(0.16, 0.26, 3.0, 4, 1, true).translate(0, 1.5, 0), '#4f3d2e', { jitter: 0.15 }),
    paint(new THREE.IcosahedronGeometry(2.3, 0).scale(1, 0.95, 1).translate(0, 4.6, 0), '#44702f', { jitter: 0.26, shadeY: 0.3, wobble: 0.3 }),
    paint(new THREE.IcosahedronGeometry(1.7, 0).scale(1, 0.9, 1).translate(1.1, 3.6, 0.7), '#44702f', { jitter: 0.26, shadeY: 0.3, wobble: 0.3 }),
  ]);
}
function coniferGeometry() {
  const parts = [paint(new THREE.CylinderGeometry(0.14, 0.24, 1.6, 4, 1, true).translate(0, 0.8, 0), '#4f3b2c', { jitter: 0.15 })];
  for (const [y, r, h] of [[2.2, 1.7, 2.6], [3.7, 1.3, 2.4], [5.1, 0.85, 2.2]]) {
    parts.push(paint(new THREE.ConeGeometry(r, h, 6, 1, true).translate(0, y, 0), '#345a32', { jitter: 0.2, shadeY: 0.2 }));
  }
  return mergeGeometries(parts);
}
function bushGeometry() {
  return mergeGeometries([
    paint(new THREE.IcosahedronGeometry(1, 0).scale(1, 0.75, 1).translate(0, 0.55, 0), '#4c7234', { jitter: 0.25, shadeY: 0.3, wobble: 0.3 }),
    paint(new THREE.IcosahedronGeometry(0.7, 0).scale(1, 0.8, 1).translate(0.75, 0.42, 0.3), '#4c7234', { jitter: 0.25, shadeY: 0.3, wobble: 0.3 }),
  ]);
}
// Sideprofil (z frem, y op) trukket ud i bilens bredde. Fronten peger mod +z.
function profile(pts, width) {
  const s = new THREE.Shape();
  pts.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  return new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(width / 2, 0, 0);
}
// Bilen er to net: karosseriet (hvidt, farves pr. bil) og resten (ruder, hjul, lygter), der har faste farver.
function carGeometry() {
  return mergeGeometries([
    // karosseri med skrå motorhjelm og bagende
    paint(profile([[-2.12, 0.3], [2.12, 0.3], [2.18, 0.6], [2.04, 0.8], [0.8, 0.9], [-1.6, 0.92], [-2.1, 0.86], [-2.18, 0.6]], 1.8), '#ffffff', { shadeY: 0.12 }),
    // tag
    paint(new THREE.BoxGeometry(1.42, 0.06, 1.3).translate(0, 1.42, -0.62), '#ffffff', { shadeY: 0.12 }),
  ]);
}
function carTrimGeometry() {
  const parts = [
    // kabine med ruder (forrude og bagrude skrår)
    paint(profile([[0.82, 0.89], [-1.6, 0.91], [-1.34, 1.4], [0.06, 1.41]], 1.6), '#1c2731', { shadeY: -0.25 }),
    // kofangere og bund
    paint(new THREE.BoxGeometry(1.84, 0.2, 0.16).translate(0, 0.42, 2.17), '#2a2b2d'),
    paint(new THREE.BoxGeometry(1.84, 0.2, 0.16).translate(0, 0.42, -2.17), '#2a2b2d'),
    paint(new THREE.BoxGeometry(1.6, 0.18, 3.9).translate(0, 0.22, 0), '#1a1a1b'),
  ];
  // forlygter og baglygter
  for (const x of [-0.6, 0.6]) {
    parts.push(paint(new THREE.BoxGeometry(0.42, 0.12, 0.06).translate(x, 0.66, 2.16), '#f4f0dc'));
    parts.push(paint(new THREE.BoxGeometry(0.38, 0.12, 0.06).translate(x, 0.68, -2.17), '#b3201c'));
  }
  // hjul med fælge
  for (const [x, z] of [[0.8, 1.35], [-0.8, 1.35], [0.8, -1.38], [-0.8, -1.38]]) {
    parts.push(paint(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10).rotateZ(Math.PI / 2).translate(x, 0.34, z), '#161616'));
    parts.push(paint(new THREE.CylinderGeometry(0.17, 0.17, 0.25, 8).rotateZ(Math.PI / 2).translate(x * 1.005, 0.34, z), '#8c9094'));
  }
  return mergeGeometries(parts);
}

// Vind: trækronerne svajer lidt. Beregnes på grafikkortet; jo højere oppe i træet, jo mere.
export const wind = { value: 0 };
function swaying(material) {
  material.onBeforeCompile = (sh) => {
    sh.uniforms.windTime = wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float windTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
  float swayH = max( 0.0, transformed.y - 1.6 );
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.071 + ip.z * 0.053;
  float gust = 0.6 + 0.4 * sin( windTime * 0.23 + ip.x * 0.004 );
  transformed.x += ( sin( windTime * 1.35 + ph ) * 0.03 + sin( windTime * 3.1 + ph * 2.7 ) * 0.008 ) * swayH * gust;
  transformed.z += cos( windTime * 1.1 + ph * 1.3 ) * 0.02 * swayH * gust;
#endif`);
  };
  material.customProgramCacheKey = () => 'sway';
  return material;
}

export function makeSceneryAssets() {
  return {
    leafy: leafyGeometry(), small: smallTreeGeometry(), forest: forestTreeGeometry(), conifer: coniferGeometry(), bush: bushGeometry(), car: carGeometry(), carTrim: carTrimGeometry(),
    hedge: paint(new THREE.BoxGeometry(1, 1, 1), '#3f6630', { jitter: 0.1, shadeY: 0.15 }),
    green: swaying(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, flatShading: true })),
    paintwork: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.3, flatShading: true }),
    trim: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.2, flatShading: true }),
  };
}

const CAR_COLORS = ['#e8e8e6', '#c9ccd0', '#2a2c30', '#8d9196', '#1f3554', '#7e1f1f', '#5d6268', '#f2f2f0', '#3b4a3f', '#b8b19f', '#274a6b'];
const HEDGE_ROADS = new Set(['residential', 'unclassified', 'tertiary', 'living_street']);
const q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3(), mtx = new THREE.Matrix4(), col = new THREE.Color();

function instanced(group, geo, items, material, makeMatrix, makeColor) {
  if (!items.length) return;
  const mesh = new THREE.InstancedMesh(geo, material, items.length);
  for (let i = 0; i < items.length; i++) {
    makeMatrix(items[i], mtx);
    mesh.setMatrixAt(i, mtx);
    makeColor(items[i], col);
    mesh.setColorAt(i, col);
  }
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  group.add(mesh);
}

// Planlægger hvad der står hvor i en flise. Giver altid samme resultat for samme flise,
// så spillets regler (dækning) kan bruge planen uden at 3D-nettene er bygget.
// rect = flisens kant [x0, z0, x1, z1]; F = flisens kortdata; mask = fra paintMask
export function planTileScenery(rect, F, mask, rand) {
  const [x0, z0, x1, z1] = rect;
  const leafy = [], small = [], forest = [], conifer = [], bushes = [], hedges = [], cars = [];
  const inTile = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1;
  const nearBuilding = (x, z, r) => mask.building(x, z) || mask.building(x + r, z) || mask.building(x - r, z) || mask.building(x, z + r) || mask.building(x, z - r);
  const nearRoad = (x, z, r) => mask.road(x, z) || mask.road(x + r, z) || mask.road(x - r, z) || mask.road(x, z + r) || mask.road(x, z - r);
  const add = (list, x, z, s) => list.push({ x, z, s, rot: rand() * Math.PI * 2, tint: rand(), sq: 0.85 + rand() * 0.35 });

  // Kortlagte træer og trærækker
  for (let i = 0; i < F.trees.length; i += 2) add(leafy, F.trees[i], F.trees[i + 1], 1.1 + rand() * 0.5);
  for (const l of F.lines) {
    if (l.k !== 'tree_row') continue;
    let carry = 0;
    for (let i = 0; i + 3 < l.p.length; i += 2) {
      const ax = l.p[i], az = l.p[i + 1], dx = l.p[i + 2] - ax, dz = l.p[i + 3] - az, len = Math.hypot(dx, dz);
      if (len < 0.01) continue;
      let d = carry;
      for (; d < len; d += 8) { const x = ax + (dx * d) / len, z = az + (dz * d) / len; if (inTile(x, z)) add(leafy, x, z, 1.1 + rand() * 0.4); }
      carry = d - len;
    }
  }

  // Skov og krat
  for (const a of F.areas) {
    const wood = WOOD_KINDS.has(a.k), scrub = a.k === 'scrub';
    if (!wood && !scrub) continue;
    const bb = polyBounds(a.p);
    const ax0 = Math.max(bb.x0, x0), ax1 = Math.min(bb.x1, x1), az0 = Math.max(bb.z0, z0), az1 = Math.min(bb.z1, z1);
    if (ax1 <= ax0 || az1 <= az0) continue;
    const tries = ((ax1 - ax0) * (az1 - az0)) / (wood ? 62 : 30);
    for (let i = 0; i < tries; i++) {
      const x = ax0 + rand() * (ax1 - ax0), z = az0 + rand() * (az1 - az0);
      if (!pointInPoly(a.p, x, z) || nearBuilding(x, z, 2) || nearRoad(x, z, 1)) continue;
      if (wood) { if (rand() < 0.18) add(conifer, x, z, 1.2 + rand() * 0.9); else add(forest, x, z, 1.15 + rand() * 1.0); if (rand() < 0.22) add(bushes, x + rand() * 3, z + rand() * 3, 0.9 + rand() * 0.9); }
      else if (rand() < 0.25) add(small, x, z, 0.6 + rand() * 0.5); else add(bushes, x, z, 0.8 + rand() * 1.1);
    }
  }

  // Haver: buske og mindre træer omkring husene
  const used = new Set();
  const tries = ((x1 - x0) * (z1 - z0)) / 62;
  for (let i = 0; i < tries; i++) {
    const x = x0 + rand() * (x1 - x0), z = z0 + rand() * (z1 - z0);
    if (!mask.nearHouse(x, z) || mask.open(x, z) || nearBuilding(x, z, 2.5) || nearRoad(x, z, 1.5)) continue;
    const key = Math.floor(x / 3.5) + ',' + Math.floor(z / 3.5);
    if (used.has(key)) continue;
    used.add(key);
    const r = rand();
    if (r < 0.42) add(bushes, x, z, 0.7 + rand() * 0.9);
    else if (r < 0.8) add(small, x, z, 0.55 + rand() * 0.65);
    else if (r < 0.9) add(leafy, x, z, 0.75 + rand() * 0.55);
    else add(conifer, x, z, 0.6 + rand() * 0.6);
  }

  // Kortlagte hække
  for (const l of F.lines) {
    if (l.k !== 'hedge') continue;
    for (let i = 0; i + 3 < l.p.length; i += 2) {
      const ax = l.p[i], az = l.p[i + 1], bx = l.p[i + 2], bz = l.p[i + 3];
      if (!inTile((ax + bx) / 2, (az + bz) / 2)) continue;
      hedges.push({ x: (ax + bx) / 2, z: (az + bz) / 2, len: Math.hypot(bx - ax, bz - az), ang: Math.atan2(-(bz - az), bx - ax), tint: rand(), h: 1.6, w: 1.3 });
    }
  }
  // Hække langs villavejene, med huller til indkørsler
  for (const r of F.roads) {
    if (!HEDGE_ROADS.has(r.k) || r.tn || r.br) continue;
    const off = roadWidth(r) / 2 + (ROAD[r.k].side || 0) + 2.0;
    for (const side of [-1, 1]) {
      let gap = 0, h = 1.1 + rand() * 0.7, run = 0;
      for (let i = 0; i + 3 < r.p.length; i += 2) {
        const ax = r.p[i], az = r.p[i + 1], dx = r.p[i + 2] - ax, dz = r.p[i + 3] - az, len = Math.hypot(dx, dz);
        if (len < 1) continue;
        const nx = (-dz / len) * side, nz = (dx / len) * side, n = Math.max(1, Math.round(len / 4));
        for (let k = 0; k < n; k++) {
          const t = (k + 0.5) / n, x = ax + dx * t + nx * off, z = az + dz * t + nz * off;
          if (run <= 0) { run = 3 + ((rand() * 6) | 0); gap = rand() < 0.75 ? 1 : 2; h = 1.0 + rand() * 0.9; if (rand() < 0.22) gap += 6; }
          run--;
          if (gap > 0 && run < gap) continue;
          if (!inTile(x, z) || mask.open(x, z) || mask.road(x, z) || nearBuilding(x, z, 1) || mask.road(x + nx * 3, z + nz * 3)) continue;
          let house = false;
          for (const d of [5, 10, 15, 20, 26]) if (mask.building(x + nx * d, z + nz * d)) { house = true; break; }
          if (!house) continue;
          hedges.push({ x, z, len: len / n - 0.8, ang: Math.atan2(-dz, dx), tint: rand(), h, w: 0.9 + rand() * 0.3 });
        }
      }
    }
  }

  // Parkerede biler
  const addCar = (x, z, ang) => cars.push({ x, z, ang: ang + (rand() < 0.5 ? Math.PI : 0) + (rand() - 0.5) * 0.06, c: CAR_COLORS[(rand() * CAR_COLORS.length) | 0] });
  for (const a of F.areas) {
    if (a.k !== 'parking') continue;
    const o = obb(a.p);
    if (o.hu > 400) continue;
    for (let dv = -o.hv + 3; dv < o.hv - 2; dv += 11.5) {
      for (let du = -o.hu + 1.6; du < o.hu - 1; du += 2.6) {
        const x = o.cx + o.ux * du + o.vx * dv, z = o.cz + o.uz * du + o.vz * dv;
        if (!inTile(x, z)) continue;
        if (hash(Math.round(x * 2), 3, Math.round(z * 2)) > 0.5) continue;       // samme valg uanset hvilken flise der spørger
        if (!pointInPoly(a.p, x, z) || mask.road(x, z) || mask.building(x, z)) continue;
        addCar(x, z, Math.atan2(o.vx, o.vz));
      }
    }
  }
  for (const r of F.roads) {
    if (r.k !== 'residential' || r.tn || r.br) continue;
    const off = roadWidth(r) / 2 - 1.05;
    let next = 6 + rand() * 30;
    for (let i = 0; i + 3 < r.p.length; i += 2) {
      const ax = r.p[i], az = r.p[i + 1], dx = r.p[i + 2] - ax, dz = r.p[i + 3] - az, len = Math.hypot(dx, dz);
      if (len < 0.01) continue;
      while (next < len) {
        const side = rand() < 0.5 ? 1 : -1;
        const x = ax + (dx * next) / len + (-dz / len) * off * side, z = az + (dz * next) / len + (dx / len) * off * side;
        if (inTile(x, z) && !mask.building(x, z)) addCar(x, z, Math.atan2(dx, dz));
        next += 14 + rand() * 46;
      }
      next -= len;
    }
  }

  return { leafy, small, forest, conifer, bushes, hedges, cars };
}

// Dækning i en flise som linjestykker [x1, z1, x2, z2, type]: 1 = hæk (skjul), 2 = bil (hård dækning)
export function coverFromPlan(plan) {
  const out = [];
  for (const h of plan.hedges) {
    const dx = Math.cos(h.ang) * (h.len + 0.8) / 2, dz = -Math.sin(h.ang) * (h.len + 0.8) / 2;
    out.push(h.x - dx, h.z - dz, h.x + dx, h.z + dz, 1);
  }
  for (const c of plan.cars) {
    const lx = Math.sin(c.ang) * 2.15, lz = Math.cos(c.ang) * 2.15, wx = Math.cos(c.ang) * 0.9, wz = -Math.sin(c.ang) * 0.9;
    out.push(c.x - lx, c.z - lz, c.x + lx, c.z + lz, 2, c.x - wx, c.z - wz, c.x + wx, c.z + wz, 2);
  }
  return new Float32Array(out);
}

export function meshTileScenery(plan, A) {
  const { leafy, small, forest, conifer, bushes, hedges, cars } = plan;
  const group = new THREE.Group();
  const treeMatrix = (t, m) => m.compose(v.set(t.x, 0, t.z), q.setFromAxisAngle(UP, t.rot), sc.set(t.s, t.s * t.sq, t.s));
  const green = (t, c) => c.setRGB(0.72 + t.tint * 0.5, 0.82 + ((t.tint * 7) % 1) * 0.26, 0.6 + ((t.tint * 13) % 1) * 0.45);
  instanced(group, A.leafy, leafy, A.green, treeMatrix, green);
  instanced(group, A.small, small, A.green, treeMatrix, green);
  instanced(group, A.forest, forest, A.green, treeMatrix, green);
  instanced(group, A.conifer, conifer, A.green, treeMatrix, green);
  instanced(group, A.bush, bushes, A.green, treeMatrix, green);
  instanced(group, A.hedge, hedges, A.green, (h, m) => m.compose(v.set(h.x, h.h / 2, h.z), q.setFromAxisAngle(UP, h.ang), sc.set(h.len + 0.8, h.h, h.w)), green);
  const carMatrix = (c, m) => m.compose(v.set(c.x, 0, c.z), q.setFromAxisAngle(UP, c.ang), sc.set(1, 1, 1));
  instanced(group, A.car, cars, A.paintwork, carMatrix, (c, k) => k.set(c.c));
  instanced(group, A.carTrim, cars, A.trim, carMatrix, (c, k) => k.setRGB(1, 1, 1));
  return group;
}
