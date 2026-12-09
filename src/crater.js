// Granathuller: en lav skål med en opkastet vold af frisk jord, sværtet bund og
// stråler af udkastet jord og klumper rundt om. Formen er et lille net, så lyset
// falder på volden og bunden ligger i skygge; farverne kommer fra en tegnet tekstur.
import * as THREE from 'three';
import { rng } from './util.js';

const R = 1.4;          // nettets yderkant (1 = volden)

function craterTexture(seed) {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d'), r = rng(seed), m = S / 2, k = m / R;   // k: pixels pr. enhed
  x.translate(m, m);
  const blob = (px, py, rad, col, a) => {
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill();
  };
  // svedet, nedtrampet græs rundt om hullet
  blob(0, 0, 1.38 * k, '40,34,24', 0.45);
  // stråler af udkastet jord
  for (let i = 0; i < 70; i++) {
    const a = r() * 6.283, l0 = 0.55 * k, l1 = (0.95 + r() * 0.45) * k, w = (0.03 + r() * 0.07) * k;
    const g = x.createLinearGradient(Math.cos(a) * l0, Math.sin(a) * l0, Math.cos(a) * l1, Math.sin(a) * l1);
    const col = r() < 0.5 ? '74,58,40' : '48,38,28';
    g.addColorStop(0, `rgba(${col},0.55)`); g.addColorStop(1, `rgba(${col},0)`);
    x.strokeStyle = g; x.lineWidth = w; x.lineCap = 'round';
    x.beginPath(); x.moveTo(Math.cos(a) * l0, Math.sin(a) * l0); x.lineTo(Math.cos(a) * l1, Math.sin(a) * l1); x.stroke();
  }
  // volden: frisk, lysere jord
  for (let i = 0; i < 90; i++) {
    const a = r() * 6.283, d = (0.72 + r() * 0.22) * k;
    blob(Math.cos(a) * d, Math.sin(a) * d, (0.12 + r() * 0.16) * k, r() < 0.6 ? '96,76,52' : '70,55,38', 0.75);
  }
  // skålen: mørk jord, sværtet i midten
  const g = x.createRadialGradient(0, 0, 0, 0, 0, 0.8 * k);
  g.addColorStop(0, 'rgba(18,15,12,1)'); g.addColorStop(0.45, 'rgba(36,29,22,1)'); g.addColorStop(0.8, 'rgba(58,46,33,0.95)'); g.addColorStop(1, 'rgba(70,55,38,0)');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, 0.8 * k, 0, 7); x.fill();
  // klumper og sten kastet ud over græsset
  for (let i = 0; i < 120; i++) {
    const a = r() * 6.283, d = (0.75 + Math.pow(r(), 1.6) * 0.62) * k, s = (0.008 + r() * 0.03) * k;
    x.fillStyle = r() < 0.88 ? `rgba(55,43,31,${0.6 + r() * 0.4})` : `rgba(96,88,78,${0.4 + r() * 0.3})`;
    x.beginPath(); x.ellipse(Math.cos(a) * d, Math.sin(a) * d, s * (1 + r()), s, r() * 3, 0, 7); x.fill();
  }
  // kornet struktur og sod
  for (let i = 0; i < 500; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 0.95 * k;
    x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.18)' : 'rgba(140,115,85,0.12)';
    x.fillRect(Math.cos(a) * d, Math.sin(a) * d, 1.5, 1.5);
  }
  for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = r() * 0.35 * k; blob(Math.cos(a) * d, Math.sin(a) * d, (0.2 + r() * 0.3) * k, '8,7,6', 0.5); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Skål med vold; højden varierer lidt rundt om, så hullerne ikke er helt runde
function craterGeometry(seed) {
  const r = rng(seed), RINGS = 14, SEG = 48;
  const wob = [r() * 6, r() * 6, r() * 6], pos = [], uv = [], idx = [];
  const height = (d, a) => {
    const n = 1 + 0.18 * Math.sin(a * 3 + wob[0]) + 0.12 * Math.sin(a * 5 + wob[1]) + 0.08 * Math.sin(a * 9 + wob[2]);
    const rim = 0.8 * (1 + 0.06 * Math.sin(a * 4 + wob[1]));
    if (d < rim) { const t = d / rim; return 0.42 * n * Math.pow(t, 3.2); }   // flad bund og stejl inderside op til volden
    const t = Math.min(1, (d - rim) / (R - rim));
    return 0.42 * n * Math.pow(1 - t, 2.2);
  };
  pos.push(0, height(0, 0), 0); uv.push(0.5, 0.5);
  for (let i = 1; i <= RINGS; i++) {
    const d = R * Math.pow(i / RINGS, 0.85);
    for (let j = 0; j < SEG; j++) {
      const a = (j / SEG) * Math.PI * 2;
      const px = Math.cos(a) * d, pz = Math.sin(a) * d;
      pos.push(px, height(d, a), pz);
      uv.push(0.5 + px / (2 * R), 0.5 - pz / (2 * R));
    }
  }
  for (let j = 0; j < SEG; j++) idx.push(0, 1 + ((j + 1) % SEG), 1 + j);
  for (let i = 1; i < RINGS; i++) {
    const a0 = 1 + (i - 1) * SEG, b0 = 1 + i * SEG;
    for (let j = 0; j < SEG; j++) {
      const j1 = (j + 1) % SEG;
      idx.push(a0 + j, a0 + j1, b0 + j, a0 + j1, b0 + j1, b0 + j);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function createCraters(scene, max = 220) {
  const kinds = [0, 1, 2].map((i) => ({
    geo: craterGeometry(11 + i * 7),
    mat: new THREE.MeshStandardMaterial({ map: craterTexture(5 + i * 13), transparent: true, roughness: 1, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  }));
  const list = [];
  let n = 0;
  // place(x, z, størrelse, udgave, drejning): bruges også, når et gemt slag hentes frem
  function place(x, z, size, kind, rot) {
    let c = list.length < max ? null : list[n++ % list.length];
    const kd = kinds[kind];
    if (!c) { c = new THREE.Mesh(kd.geo, kd.mat); c.renderOrder = 1; c.receiveShadow = true; scene.add(c); list.push(c); }
    c.geometry = kd.geo; c.material = kd.mat;
    c.userData.kind = kind;
    c.position.set(x, 0.04, z);
    c.rotation.y = rot;
    c.scale.set(size, 0.75 + size * 0.22, size);
  }
  const add = (x, z, size, rand) => place(x, z, size, (rand() * kinds.length) | 0, rand() * Math.PI * 2);
  // de nyeste til sidst, så rækkefølgen bevares, når de lægges ud igen
  add.save = () => { const o = list.slice(n % Math.max(1, list.length)).concat(list.slice(0, n % Math.max(1, list.length))); return o.map((c) => [Math.round(c.position.x * 10) / 10, Math.round(c.position.z * 10) / 10, Math.round(c.scale.x * 100) / 100, c.userData.kind, Math.round(c.rotation.y * 100) / 100]); };
  add.load = (arr) => { for (const c of arr) place(c[0], c[1], c[2], c[3], c[4]); };
  return add;
}
