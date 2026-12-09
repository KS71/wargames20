// Slagets små spor: skudhuller i facader, knuste ruder og tomme patronhylstre på jorden.
// Alt tegnes som instanser i tre net, og de ældste spor genbruges, når der ikke er plads til flere.
import * as THREE from 'three';
import { rng } from './util.js';

// Fire forskellige skudhuller i ét billede (2 x 2): mørkt hul, afskallet puds omkring og et par revner
function holeTexture() {
  const S = 128, c = document.createElement('canvas');
  c.width = c.height = S * 2;
  const x = c.getContext('2d'), r = rng(31);
  for (let i = 0; i < 4; i++) {
    x.save();
    x.translate((i % 2) * S + S / 2, ((i / 2) | 0) * S + S / 2);
    // afskallet puds: en uregelmæssig lys plet
    x.beginPath();
    const n = 11, rad = S * (0.2 + r() * 0.08);
    for (let k = 0; k <= n; k++) { const a = (k / n) * 6.283, d = rad * (0.7 + r() * 0.6); if (k) x.lineTo(Math.cos(a) * d, Math.sin(a) * d); else x.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
    x.closePath();
    x.fillStyle = 'rgba(205,190,170,0.82)'; x.fill();
    x.lineWidth = 2; x.strokeStyle = 'rgba(60,50,42,0.35)'; x.stroke();
    // revner
    x.strokeStyle = 'rgba(30,25,22,0.55)'; x.lineWidth = 1.3;
    for (let k = 0; k < 4; k++) {
      let a = r() * 6.283, px = Math.cos(a) * rad * 0.4, py = Math.sin(a) * rad * 0.4;
      x.beginPath(); x.moveTo(px, py);
      for (let j = 0; j < 3; j++) { a += (r() - 0.5) * 0.9; px += Math.cos(a) * S * 0.09; py += Math.sin(a) * S * 0.09; x.lineTo(px, py); }
      x.stroke();
    }
    // selve hullet
    const g = x.createRadialGradient(0, 0, 0, 0, 0, S * 0.13);
    g.addColorStop(0, 'rgba(8,7,6,1)'); g.addColorStop(0.6, 'rgba(22,18,15,0.96)'); g.addColorStop(1, 'rgba(60,48,40,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, S * 0.13, 0, 7); x.fill();
    x.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Knust rude: et takket, mørkt hul med skår langs kanten og revner ud i det glas, der sidder tilbage
function glassTexture() {
  const S = 128, c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d'), r = rng(57), m = S / 2;
  x.translate(m, m);
  // ruden er væk: det mørke rum bag ved ses næsten ud til karmen, med takkede skår langs kanten
  const pts = [], n = 22;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 6.283, edge = Math.min(m / Math.abs(Math.cos(a) || 1e-6), m / Math.abs(Math.sin(a) || 1e-6));
    const d = edge * (k % 2 ? 0.62 + r() * 0.2 : 0.86 + r() * 0.12);
    pts.push([Math.cos(a) * d, Math.sin(a) * d]);
  }
  x.beginPath(); pts.forEach(([px, py], k) => (k ? x.lineTo(px, py) : x.moveTo(px, py))); x.closePath();
  const g = x.createRadialGradient(0, 0, 0, 0, 0, m * 1.2);
  g.addColorStop(0, 'rgba(6,8,10,0.96)'); g.addColorStop(1, 'rgba(22,28,34,0.9)');
  x.fillStyle = g; x.fill();
  x.lineWidth = 1.5; x.strokeStyle = 'rgba(215,232,240,0.55)'; x.stroke();
  x.lineWidth = 1; x.strokeStyle = 'rgba(215,232,240,0.4)';
  for (const [px, py] of pts) if (r() < 0.45) { x.beginPath(); x.moveTo(px, py); x.lineTo(px * 1.3 + (r() - 0.5) * 10, py * 1.3 + (r() - 0.5) * 10); x.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0), FWD = new THREE.Vector3(0, 0, 1), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

// Et lag af flader på vægge. Hver flade husker sit hus, så sporene kan fjernes, når huset styrter sammen.
function wallLayer(scene, material, max, tiles) {
  const geo = new THREE.PlaneGeometry(1, 1);
  if (tiles) {
    // hver instans vælger ét af de fire billeder
    geo.setAttribute('iTile', new THREE.InstancedBufferAttribute(new Float32Array(max), 1));
    material.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float iTile;')
        .replace('#include <uv_vertex>', '#include <uv_vertex>\n  vMapUv = ( vMapUv + vec2( mod( iTile, 2.0 ), floor( iTile * 0.5 ) ) ) * 0.5;');
    };
  }
  const mesh = new THREE.InstancedMesh(geo, material, max);
  mesh.count = 0; mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.renderOrder = 2;
  scene.add(mesh);
  const rows = new Array(max).fill(null);
  let n = 0;
  return {
    add(x, y, z, ang, w, h, roll, owner) {
      const i = n++ % max;
      mesh.count = Math.min(n, max);
      q.setFromAxisAngle(UP, ang).multiply(q2.setFromAxisAngle(FWD, roll));
      m4.compose(p.set(x + Math.sin(ang) * 0.035, y, z + Math.cos(ang) * 0.035), q, s.set(w, h, 1));
      mesh.setMatrixAt(i, m4);
      if (tiles) { geo.attributes.iTile.array[i] = (n * 7) % 4; geo.attributes.iTile.needsUpdate = true; }
      mesh.instanceMatrix.needsUpdate = true;
      rows[i] = { d: [x, y, z, ang, w, h].map((v) => Math.round(v * 100) / 100), owner };
    },
    clear(owner) {
      rows.forEach((r, i) => { if (r && r.owner === owner) { rows[i] = null; mesh.setMatrixAt(i, ZERO); mesh.instanceMatrix.needsUpdate = true; } });
    },
    save: (keep) => rows.filter(Boolean).slice(-keep).map((r) => r.d),
  };
}

export function createMarks(scene) {
  const decal = (map) => new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 1, metalness: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const holes = wallLayer(scene, decal(holeTexture()), 1400, true);
  const panes = wallLayer(scene, decal(glassTexture()), 700, false);

  // patronhylstre: små messingrør, der bliver liggende, hvor der er skudt
  const MAXC = 3000;
  const brass = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.028, 0.03, 0.13, 5).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#c9a04a', roughness: 0.35, metalness: 0.85 }), MAXC);
  brass.count = 0; brass.frustumCulled = false; brass.receiveShadow = true;
  scene.add(brass);
  let nc = 0;

  return {
    hole(x, y, z, nx, nz, size, owner) { holes.add(x, y, z, Math.atan2(nx, nz), size, size, (x * 13.7 + z * 7.1) % 6.283, owner); },
    glass(x, y, z, nx, nz, w, h, owner) { panes.add(x, y, z, Math.atan2(nx, nz), w, h, 0, owner); },
    casing(x, z, rot) {
      const i = nc++ % MAXC;
      brass.count = Math.min(nc, MAXC);
      m4.compose(p.set(x, 0.045, z), q.setFromAxisAngle(UP, rot), s.set(1, 1, 1));
      brass.setMatrixAt(i, m4);
      brass.instanceMatrix.needsUpdate = true;
    },
    clear(owner) { holes.clear(owner); panes.clear(owner); },
    save: () => ({ h: holes.save(250), g: panes.save(700) }),
    // ownerAt(x, y, z, ang) finder huset bag en gemt flade
    load(d, ownerAt) {
      for (const r of d.h || []) holes.add(r[0], r[1], r[2], r[3], r[4], r[5], (r[0] * 13.7 + r[2] * 7.1) % 6.283, ownerAt(r[0], r[1], r[2], r[3]));
      for (const r of d.g || []) panes.add(r[0], r[1], r[2], r[3], r[4], r[5], 0, ownerAt(r[0], r[1], r[2], r[3]));
    },
  };
}
