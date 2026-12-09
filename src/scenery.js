// Træer, buske, hække, parkerede biler og byinventar (lygtepæle, busskure, hegn, containere, skilte, bænke)
// – bygges for én flise ad gangen. Træer og inventar er modeller fra Blender (se props.js), bilen er lavet her.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pointInPoly, polyBounds, obb } from './util.js';
import { ROAD, roadWidth, WOOD_KINDS } from './ground.js';
import { loadProps } from './props.js';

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
    P: loadProps(), car: carGeometry(), carTrim: carTrimGeometry(),
    // enkle kasser til hække og plankeværker på afstand
    hedgeBox: paint(new THREE.BoxGeometry(1, 1, 1), '#3f6630', { jitter: 0.1, shadeY: 0.15 }), fenceBox: paint(new THREE.BoxGeometry(2, 1.72, 0.07).translate(0, 0.86, 0), '#d9d4ca', { shadeY: 0.1 }),
    green: swaying(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 })),
    prop: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.12 }),
    glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }),
    paintwork: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.3, flatShading: true }),
    trim: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.2, flatShading: true }),
  };
}

const CAR_COLORS = ['#e8e8e6', '#c9ccd0', '#2a2c30', '#8d9196', '#1f3554', '#7e1f1f', '#5d6268', '#f2f2f0', '#3b4a3f', '#b8b19f', '#274a6b'];
const FENCE_TINTS = ['#2e2d2b', '#ece9e1', '#8f7350', '#6d775b', '#5d4130', '#a04c38', '#2e2d2b', '#8f7350'];
const BOX_TINTS = ['#9a3a2c', '#24507f', '#2f6b4c', '#c9c5ba', '#d0812a', '#4a4d52', '#7d2f3a', '#9a3a2c', '#24507f'];
const HEDGE_ROADS = new Set(['residential', 'unclassified', 'tertiary', 'living_street']);
const LAMP_ROADS = new Set(['residential', 'unclassified', 'tertiary', 'secondary', 'primary', 'living_street', 'tertiary_link', 'secondary_link', 'primary_link']);
const BUS_ROADS = new Set(['tertiary', 'secondary', 'primary']);
const PATHS = new Set(['footway', 'path', 'cycleway', 'pedestrian']);
const PARKS = new Set(['park', 'playground', 'village_green', 'recreation_ground', 'cemetery', 'common', 'dog_park', 'garden']);
const YARDS = new Set(['industrial', 'commercial', 'retail', 'railway', 'storage', 'workyard', 'brownfield', 'construction', 'farmyard']);
const FENCED = new Set(['construction', 'storage', 'workyard', 'playground']);
const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), ax = new THREE.Vector3(), sc = new THREE.Vector3(), mtx = new THREE.Matrix4(), col = new THREE.Color();
const ONE = new THREE.Vector3(1, 1, 1);

function instanced(group, geo, items, material, makeMatrix, makeColor, shadow = true) {
  if (!items.length) return;
  const mesh = new THREE.InstancedMesh(geo, material, items.length);
  for (let i = 0; i < items.length; i++) {
    makeMatrix(items[i], mtx);
    mesh.setMatrixAt(i, mtx);
    if (makeColor) { makeColor(items[i], col); mesh.setColorAt(i, col); }
  }
  mesh.castShadow = shadow; mesh.receiveShadow = true;
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  group.add(mesh);
}

// Går langs en linje og kalder fn(x, z, retning x, retning z, nummer) for hver `step` meter fra `start`
function along(p, start, step, fn) {
  let next = start, i = 0;
  for (let k = 0; k + 3 < p.length; k += 2) {
    const x = p[k], z = p[k + 1], dx = p[k + 2] - x, dz = p[k + 3] - z, len = Math.hypot(dx, dz);
    if (len < 0.01) continue;
    for (; next < len; next += step) fn(x + (dx * next) / len, z + (dz * next) / len, dx / len, dz / len, i++);
    next -= len;
  }
}

// Planlægger hvad der står hvor i en flise. Giver altid samme resultat for samme flise,
// så spillets regler (dækning) kan bruge planen uden at 3D-nettene er bygget.
// rect = flisens kant [x0, z0, x1, z1]; F = flisens kortdata; mask = fra paintMask
export function planTileScenery(rect, F, mask, rand) {
  const [x0, z0, x1, z1] = rect;
  const oak = [], birch = [], small = [], forest = [], conifer = [], bushes = [], hedges = [], cars = [];
  const lamps = [], shelters = [], fences = [], rails = [], containers = [], skips = [], signs = [], benches = [], bins = [], wheelies = [];
  const inTile = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1;
  const nearBuilding = (x, z, r) => mask.building(x, z) || mask.building(x + r, z) || mask.building(x - r, z) || mask.building(x, z + r) || mask.building(x, z - r);
  const nearRoad = (x, z, r) => mask.road(x, z) || mask.road(x + r, z) || mask.road(x - r, z) || mask.road(x, z + r) || mask.road(x, z - r);
  const add = (list, x, z, s) => list.push({ x, z, s, rot: rand() * Math.PI * 2, tint: rand(), sq: 0.85 + rand() * 0.35 });

  // Kortlagte træer og trærækker (en række er samme slags træ hele vejen)
  for (let i = 0; i < F.trees.length; i += 2) add(hash(F.trees[i], 2, F.trees[i + 1]) < 0.22 ? birch : oak, F.trees[i], F.trees[i + 1], 1.1 + rand() * 0.5);
  for (const l of F.lines) {
    if (l.k !== 'tree_row') continue;
    const list = hash(l.p[0], 4, l.p[1]) < 0.3 ? birch : oak;
    along(l.p, 0, 8, (x, z) => { if (inTile(x, z)) add(list, x, z, 1.1 + rand() * 0.4); });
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
      if (wood) {
        const r = rand();
        if (r < 0.18) add(conifer, x, z, 1.2 + rand() * 0.9); else if (r < 0.26) add(birch, x, z, 1.1 + rand() * 0.6); else add(forest, x, z, 1.15 + rand() * 1.0);
        if (rand() < 0.22) add(bushes, x + rand() * 3, z + rand() * 3, 0.9 + rand() * 0.9);
      } else if (rand() < 0.25) add(small, x, z, 0.6 + rand() * 0.5); else add(bushes, x, z, 0.8 + rand() * 1.1);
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
    else if (r < 0.86) add(oak, x, z, 0.75 + rand() * 0.55);
    else if (r < 0.92) add(birch, x, z, 0.7 + rand() * 0.5);
    else add(conifer, x, z, 0.6 + rand() * 0.6);
  }

  // Kortlagte hække
  for (const l of F.lines) {
    if (l.k !== 'hedge') continue;
    for (let i = 0; i + 3 < l.p.length; i += 2) {
      const ax = l.p[i], az = l.p[i + 1], bx = l.p[i + 2], bz = l.p[i + 3];
      // lange stræk deles i stykker på højst 5 m, så hækken ikke bliver ét langt, glat rør
      const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(len / 5)), tint = rand();
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
        if (inTile(x, z)) hedges.push({ x, z, len: len / n - 0.8 + 0.05, ang: Math.atan2(-(bz - az), bx - ax), tint: tint + (hash(x, 5, z) - 0.5) * 0.12, h: 1.5 + hash(x, 6, z) * 0.25, w: 1.3 });
      }
    }
  }
  // Hække og plankeværker langs villavejene, med huller til indkørsler, hvor skraldespanden står
  for (const r of F.roads) {
    if (!HEDGE_ROADS.has(r.k) || r.tn || r.br) continue;
    const off = roadWidth(r) / 2 + (ROAD[r.k].side || 0) + 2.0;
    for (const side of [-1, 1]) {
      let gap = 0, h = 1.1 + rand() * 0.7, run = 0, fence = null;
      for (let i = 0; i + 3 < r.p.length; i += 2) {
        const ax = r.p[i], az = r.p[i + 1], dx = r.p[i + 2] - ax, dz = r.p[i + 3] - az, len = Math.hypot(dx, dz);
        if (len < 1) continue;
        const nx = (-dz / len) * side, nz = (dx / len) * side, n = Math.max(1, Math.round(len / 4));
        for (let k = 0; k < n; k++) {
          const t = (k + 0.5) / n, x = ax + dx * t + nx * off, z = az + dz * t + nz * off;
          if (run <= 0) {
            run = 3 + ((rand() * 6) | 0); gap = rand() < 0.75 ? 1 : 2; h = 1.0 + rand() * 0.9; if (rand() < 0.22) gap += 6;
            fence = rand() < 0.26 ? FENCE_TINTS[(rand() * FENCE_TINTS.length) | 0] : null;
          }
          run--;
          if (!inTile(x, z) || mask.open(x, z) || mask.road(x, z) || nearBuilding(x, z, 1) || mask.road(x + nx * 3, z + nz * 3)) continue;
          let house = false;
          for (const d of [5, 10, 15, 20, 26]) if (mask.building(x + nx * d, z + nz * d)) { house = true; break; }
          if (!house) continue;
          if (gap > 0 && run < gap) {
            if (gap <= 2 && run === 0 && rand() < 0.6) wheelies.push({ x: x + nx * 1.1 + (dx / len) * 1.5, z: z + nz * 1.1 + (dz / len) * 1.5, ang: Math.atan2(-nx, -nz) + (rand() - 0.5) * 0.6 });
            continue;
          }
          if (fence) fences.push({ x, z, len: len / n, ang: Math.atan2(-dz, dx), h: 0.82 + h * 0.14, c: fence });
          else hedges.push({ x, z, len: len / n - 0.8, ang: Math.atan2(-dz, dx), tint: rand(), h, w: 0.9 + rand() * 0.3 });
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

  // ---------- Byinventar ----------
  // Vejkryds: steder hvor en anden vej har et knudepunkt. Dér sættes ingen lygtepæle eller busskure.
  const nodes = [];
  F.roads.forEach((r, id) => { const s = ROAD[r.k]; if (s && s.rank >= 2 && !r.tn) for (let i = 0; i < r.p.length; i += 2) nodes.push(r.p[i], r.p[i + 1], id); });
  const junction = (x, z, id, reach) => {
    for (let i = 0; i < nodes.length; i += 3) if (nodes[i + 2] !== id && Math.abs(nodes[i] - x) < reach && Math.abs(nodes[i + 1] - z) < reach) return true;
    return false;
  };
  F.roads.forEach((r, id) => {
    if (!LAMP_ROADS.has(r.k) || r.tn || r.br) return;
    const hr = hash(r.p[0], 7, r.p[1]), w = roadWidth(r) / 2, big = ROAD[r.k].rank >= 5, s0 = hr < 0.5 ? 1 : -1;
    // lygtepæle ved kantstenen: på de store veje skiftevis i begge sider
    along(r.p, 6 + hr * 24, big ? 30 : 38, (x, z, dx, dz, i) => {
      const side = big ? (i % 2 ? 1 : -1) : s0, nx = -dz * side, nz = dx * side, px = x + nx * (w + 0.55), pz = z + nz * (w + 0.55);
      if (!inTile(px, pz) || mask.building(px, pz) || junction(x, z, id, w + 6)) return;
      lamps.push({ x: px, z: pz, ang: Math.atan2(-nx, -nz) });
    });
    // skilte før vejens ender, i højre side, vendt mod trafikken
    const n = r.p.length;
    for (const [e, f] of [[n - 2, n - 4], [0, 2]]) {
      if (n < 4) continue;
      let dx = r.p[e] - r.p[f], dz = r.p[e + 1] - r.p[f + 1];
      const len = Math.hypot(dx, dz), pick = hash(r.p[e], 9, r.p[e + 1] + f);
      if (len < 9 || pick > 0.5) continue;
      dx /= len; dz /= len;
      const x = r.p[e] - dx * 7.5 - dz * (w + 0.9), z = r.p[e + 1] - dz * 7.5 + dx * (w + 0.9);
      if (!inTile(x, z) || mask.building(x, z)) continue;
      signs.push({ x, z, ang: Math.atan2(-dx, -dz), k: pick < 0.2 ? 'sign_tri' : pick < 0.33 ? 'sign_round' : 'sign_rect' });
    }
    // busskure bag fortovet
    if (BUS_ROADS.has(r.k)) along(r.p, 40 + hr * 280, 380, (x, z, dx, dz, i) => {
      const side = (i + (hr < 0.5 ? 0 : 1)) % 2 ? 1 : -1, nx = -dz * side, nz = dx * side, off = w + (ROAD[r.k].side || 0) + 1.5;
      const px = x + nx * off, pz = z + nz * off;
      if (!inTile(px, pz) || nearBuilding(px, pz, 2.4) || junction(x, z, id, w + 12)) return;
      shelters.push({ x: px, z: pz, ang: Math.atan2(-nx, -nz) });
    });
  });
  // bænke og affaldsspande langs stierne i parker og på legepladser
  const parks = F.areas.filter((a) => PARKS.has(a.k));
  if (parks.length) for (const r of F.roads) {
    if (!PATHS.has(r.k) || r.tn || r.br) continue;
    const hr = hash(r.p[0], 11, r.p[1]), w = roadWidth(r) / 2, side = hr < 0.5 ? 1 : -1;
    along(r.p, 8 + hr * 45, 64, (x, z, dx, dz) => {
      const nx = -dz * side, nz = dx * side, px = x + nx * (w + 1.0), pz = z + nz * (w + 1.0);
      if (!inTile(px, pz) || mask.building(px, pz) || !parks.some((a) => px > a.bb.x0 && px < a.bb.x1 && pz > a.bb.z0 && pz < a.bb.z1 && pointInPoly(a.p, px, pz))) return;
      benches.push({ x: px, z: pz, ang: Math.atan2(-nx, -nz) });
      bins.push({ x: px + dx * 1.6, z: pz + dz * 1.6, ang: 0 });
    });
  }
  // containere på industri- og erhvervsgrunde, affaldscontainere på byggepladser
  for (const a of F.areas) {
    if (!YARDS.has(a.k)) continue;
    const bx0 = Math.max(a.bb.x0, x0), bx1 = Math.min(a.bb.x1, x1), bz0 = Math.max(a.bb.z0, z0), bz1 = Math.min(a.bb.z1, z1);
    if (bx1 <= bx0 || bz1 <= bz0) continue;
    const o = a.obb || (a.obb = obb(a.p)), base = Math.atan2(o.ux, o.uz), site = a.k === 'construction' || a.k === 'brownfield';
    const n = Math.min(18, ((bx1 - bx0) * (bz1 - bz0)) / 650);
    for (let i = 0; i < n; i++) {
      const x = bx0 + rand() * (bx1 - bx0), z = bz0 + rand() * (bz1 - bz0), ang = base + (rand() < 0.5 ? Math.PI / 2 : 0) + (rand() - 0.5) * 0.08;
      if (!pointInPoly(a.p, x, z) || nearBuilding(x, z, 4.5) || nearRoad(x, z, 3.5)) continue;
      if (site && rand() < 0.6) { skips.push({ x, z, ang }); continue; }
      const c = BOX_TINTS[(rand() * BOX_TINTS.length) | 0];
      containers.push({ x, z, y: 0, ang, c });
      if (rand() < 0.3) containers.push({ x, z, y: 2.59, ang: ang + (rand() - 0.5) * 0.05, c: BOX_TINTS[(rand() * BOX_TINTS.length) | 0], top: true });
    }
  }
  // hegn rundt om byggepladser, oplag og legepladser (med huller hvor veje og stier går ind)
  for (const a of F.areas) {
    if (!FENCED.has(a.k) || a.size > 90000) continue;
    const play = a.k === 'playground', step = play ? 2.0 : 2.5, n = a.p.length;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n, ax = a.p[i], az = a.p[i + 1], dx = a.p[j] - ax, dz = a.p[j + 1] - az, len = Math.hypot(dx, dz), m = Math.round(len / step);
      for (let k = 0; k < m; k++) {
        const t = (k + 0.5) / m, x = ax + dx * t, z = az + dz * t;
        if (!inTile(x, z) || mask.road(x, z) || mask.building(x, z)) continue;
        if (play) fences.push({ x, z, len: len / m, ang: Math.atan2(-dz, dx), h: 0.55, c: '#a04c38', low: true });
        else rails.push({ x, z, len: len / m, ang: Math.atan2(-dz, dx) });
      }
    }
  }

  return { oak, birch, small, forest, conifer, bushes, hedges, cars, lamps, shelters, fences, rails, containers, skips, signs, benches, bins, wheelies };
}

// Dækning i en flise som linjestykker [x1, z1, x2, z2, type]: 1 = hæk, plankeværk eller busskur (skjul), 2 = bil eller container (hård dækning)
export function coverFromPlan(plan) {
  const out = [];
  const line = (o, half, type) => { const dx = Math.cos(o.ang) * half, dz = -Math.sin(o.ang) * half; out.push(o.x - dx, o.z - dz, o.x + dx, o.z + dz, type); };
  for (const h of plan.hedges) line(h, (h.len + 0.8) / 2, 1);
  for (const f of plan.fences) if (!f.low) line(f, f.len / 2, 1);
  for (const s of plan.shelters) line(s, 2.1, 1);
  const cross = (c, l, w) => {
    const lx = Math.sin(c.ang) * l, lz = Math.cos(c.ang) * l, wx = Math.cos(c.ang) * w, wz = -Math.sin(c.ang) * w;
    out.push(c.x - lx, c.z - lz, c.x + lx, c.z + lz, 2, c.x - wx, c.z - wz, c.x + wx, c.z + wz, 2);
  };
  for (const c of plan.cars) cross(c, 2.15, 0.9);
  for (const c of plan.containers) if (!c.top) cross(c, 1.22, 3.03);      // containerens længde ligger på tværs af dens "forside"
  for (const c of plan.skips) cross(c, 0.9, 1.75);
  return new Float32Array(out);
}

// Hvor hårdt er et sted ramt af nedslag? scars = [[x, z, radius], ...]. Giver styrken 0..1 og retningen væk fra nedslaget.
function hurtAt(scars, x, z) {
  let k = 0, dx = 1, dz = 0;
  for (const s of scars) {
    const ex = x - s[0], ez = z - s[1], d = Math.hypot(ex, ez), val = 1 - d / s[2];
    if (val > k) { k = val; if (d > 0.01) { dx = ex / d; dz = ez / d; } }
  }
  return k > 0 ? { k, dx, dz } : null;
}
export const WRECK = 0.35;      // så hårdt skal en bil være ramt for at blive et vrag
export const wrecked = (scars, c) => { const h = scars.length ? hurtAt(scars, c.x, c.z) : null; return !!h && h.k > WRECK; };

// Bygger flisens net. Slagets spor: træer tæt på et nedslag står sorte og nøgne tilbage, biler bliver til vrag,
// og lygtepæle, skilte og hegn vælter væk fra eksplosionen.
// Giver en gruppe med .userData.near (detaljerede træer og småting) og .userData.far (enkle træer til afstand).
export function meshTileScenery(plan, A, scars = []) {
  const P = A.P, group = new THREE.Group(), near = new THREE.Group(), far = new THREE.Group();
  group.add(near, far);
  group.userData.near = near; group.userData.far = far;
  far.visible = false;
  const hit = scars.length > 0;
  // it.hu = hvor hårdt tingen er ramt (eller null)
  const mark = (list) => { for (const it of list) it.hu = hit ? hurtAt(scars, it.x, it.z) : null; return list; };
  const bare = [];
  const treeMatrix = (t, m) => m.compose(v.set(t.x, 0, t.z), q.setFromAxisAngle(UP, t.rot), sc.set(t.s, t.s * t.sq, t.s));
  const green = (t, c) => {
    c.setRGB(0.72 + t.tint * 0.5, 0.82 + ((t.tint * 7) % 1) * 0.26, 0.6 + ((t.tint * 13) % 1) * 0.45);
    if (t.hu) { const k = Math.min(1, t.hu.k * 2.2); c.r *= 1 - 0.45 * k; c.g *= 1 - 0.68 * k; c.b *= 1 - 0.7 * k; }      // svedet løv
  };
  const trees = (name, list, burn = 0.42) => {
    let live = mark(list);
    if (hit) {
      live = [];
      for (const t of list) { if (t.hu && t.hu.k > burn) { if (name !== 'bush') bare.push(t); } else live.push(t); }
    }
    instanced(near, P[name], live, A.green, treeMatrix, green);
    instanced(far, P[name + '_lo'], live, A.green, treeMatrix, green);
  };
  trees('tree_oak', plan.oak); trees('tree_birch', plan.birch); trees('tree_small', plan.small);
  trees('tree_forest', plan.forest); trees('tree_conifer', plan.conifer); trees('bush', plan.bushes, 0.3);
  instanced(group, P.tree_bare, bare, A.prop, (t, m) => m.compose(v.set(t.x, 0, t.z), q.setFromAxisAngle(UP, t.rot), sc.set(t.s, t.s * t.sq * (1 - 0.3 * t.hu.k), t.s)), (t, c) => c.setRGB(1, 1, 1));
  const hedgeMatrix = (h, m) => {
    const hh = h.h * (h.hu ? 1 - 0.55 * Math.min(1, h.hu.k * 1.5) : 1);      // en ramt hæk er flået ned
    return m.compose(v.set(h.x, hh / 2, h.z), q.setFromAxisAngle(UP, h.ang), sc.set(h.len + 0.8, hh, h.w));
  };
  instanced(near, P.hedge, mark(plan.hedges), A.green, hedgeMatrix, green);
  instanced(far, A.hedgeBox, plan.hedges, A.green, hedgeMatrix, green);

  const carMatrix = (c, m) => {
    q.setFromAxisAngle(UP, c.ang);
    const w = c.hu && c.hu.k > WRECK;
    if (w) q.multiply(q2.setFromAxisAngle(ax.set(0, 0, 1), ((Math.abs(c.x) * 7.1) % 1 - 0.5) * 0.14));      // vraget hænger på flade dæk
    return m.compose(v.set(c.x, w ? -0.13 : 0, c.z), q, ONE);
  };
  instanced(group, A.car, mark(plan.cars), A.paintwork, carMatrix, (c, k) => { if (c.hu && c.hu.k > WRECK) k.set((Math.abs(c.x) * 3.3) % 1 < 0.5 ? '#2b2624' : '#3d2a20'); else k.set(c.c); });
  instanced(group, A.carTrim, plan.cars, A.trim, carMatrix, (c, k) => { if (c.hu && c.hu.k > WRECK) k.setRGB(0.22, 0.2, 0.19); else k.setRGB(1, 1, 1); });

  // Stående ting, der kan vælte: drejes om en vandret akse, så toppen falder væk fra nedslaget
  const stand = (it, m, scale = ONE, limit = 0.2) => {
    let y = 0;
    q.setFromAxisAngle(UP, it.ang);
    if (it.hu && it.hu.k > limit) { q.premultiply(q2.setFromAxisAngle(ax.set(it.hu.dz, 0, -it.hu.dx), 1.43 + ((Math.abs(it.x) * 5.7) % 1) * 0.1)); y = 0.07; }
    return m.compose(v.set(it.x, y, it.z), q, scale);
  };
  const soot = (it, c) => { const k = it.hu ? 1 - 0.6 * Math.min(1, it.hu.k * 1.6) : 1; c.setRGB(k, k, k); };
  const tinted = (it, c) => { c.set(it.c); if (it.hu) c.multiplyScalar(1 - 0.55 * Math.min(1, it.hu.k * 1.5)); };
  instanced(near, P.lamp, mark(plan.lamps), A.prop, (l, m) => stand(l, m), soot);
  mark(plan.signs);
  for (const kind of ['sign_round', 'sign_tri', 'sign_rect']) instanced(near, P[kind], plan.signs.filter((s) => s.k === kind), A.prop, (s, m) => stand(s, m), soot);
  instanced(near, P.bench, mark(plan.benches), A.prop, (b, m) => stand(b, m, ONE, 0.5), soot);
  instanced(near, P.bin, mark(plan.bins), A.prop, (b, m) => stand(b, m), soot);
  instanced(near, P.wheelie, mark(plan.wheelies), A.prop, (b, m) => stand(b, m, ONE, 0.12), soot);
  const fenceMatrix = (f, m) => stand(f, m, sc.set(f.len / 2, f.h, 1), 0.25);
  instanced(near, P.fence_wood, mark(plan.fences), A.prop, fenceMatrix, tinted);
  instanced(far, A.fenceBox, plan.fences, A.prop, fenceMatrix, tinted);
  instanced(near, P.fence_steel, mark(plan.rails), A.prop, (f, m) => stand(f, m, sc.set(f.len / 2.5, 1, 1), 0.25), soot);
  instanced(group, P.shelter, mark(plan.shelters), A.prop, (s, m) => stand(s, m, ONE, 0.75), soot);
  instanced(group, P.shelter_glass, plan.shelters.filter((s) => !s.hu), A.glass, (s, m) => stand(s, m), null, false);      // ruderne er blæst ud ved et nedslag
  instanced(group, P.container, mark(plan.containers), A.prop, (c, m) => m.compose(v.set(c.x, c.y, c.z), q.setFromAxisAngle(UP, c.ang), ONE), tinted);
  instanced(group, P.skip, mark(plan.skips), A.prop, (c, m) => m.compose(v.set(c.x, 0, c.z), q.setFromAxisAngle(UP, c.ang), ONE), soot);
  return group;
}
