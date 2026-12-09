// Læser træer og byinventar fra Blender (models/props.glb, indlejret i data/props-model.js).
// Filen læses direkte her uden en indlæser, så modellerne er klar, før de første fliser bygges.
// Hvert net har kun positioner og farver pr. hjørne; normalerne regnes ud her:
// bløde for løv (blandet med kuglenormaler, så en krone lyser som én rund masse), flade for alt andet
// (også hækken, som strækkes i længden og derfor ikke kan lyses som en kugle).
import * as THREE from 'three';

const SOFT = /^(tree_(oak|birch|small|forest)|bush)/;
const READ = { 5126: ['getFloat32', 4, 1], 5125: ['getUint32', 4, 1], 5123: ['getUint16', 2, 65535], 5121: ['getUint8', 1, 255] };
const WIDTH = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function normalsFor(pos, soft) {
  const n = pos.length / 3, out = new Float32Array(pos.length);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), fn = new THREE.Vector3();
  const sums = new Map(), key = (i) => Math.round(pos[i * 3] * 500) + ',' + Math.round(pos[i * 3 + 1] * 500) + ',' + Math.round(pos[i * 3 + 2] * 500);
  for (let i = 0; i < n; i += 3) {
    a.fromArray(pos, i * 3); b.fromArray(pos, i * 3 + 3); c.fromArray(pos, i * 3 + 6);
    fn.subVectors(b, a).cross(c.sub(a));          // længden er fladens areal: store flader vejer mest
    if (!soft) fn.normalize();
    for (let k = 0; k < 3; k++) {
      if (!soft) { fn.toArray(out, (i + k) * 3); continue; }
      const id = key(i + k);
      let s = sums.get(id);
      if (!s) sums.set(id, (s = new THREE.Vector3()));
      s.add(fn);
    }
  }
  if (!soft) return out;
  let y0 = Infinity, y1 = -Infinity;
  for (let i = 1; i < pos.length; i += 3) { if (pos[i] < y0) y0 = pos[i]; if (pos[i] > y1) y1 = pos[i]; }
  const cy = y0 + (y1 - y0) * 0.45;
  for (let i = 0; i < n; i++) {
    a.copy(sums.get(key(i))).normalize();
    b.set(pos[i * 3], pos[i * 3 + 1] - cy, pos[i * 3 + 2]).normalize();
    a.multiplyScalar(0.5).addScaledVector(b, 0.5).normalize().toArray(out, i * 3);
  }
  return out;
}

// Giver { navn: BufferGeometry } for alle modeller i filen
export function loadProps() {
  const bin = Uint8Array.from(atob(window.PROPS_GLB), (c) => c.charCodeAt(0));
  const dv = new DataView(bin.buffer);
  const jsonLen = dv.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(bin.subarray(20, 20 + jsonLen)));
  const base = 20 + jsonLen + 8;
  const read = (i) => {
    const acc = json.accessors[i], view = json.bufferViews[acc.bufferView], w = WIDTH[acc.type], [get, size, div] = READ[acc.componentType];
    const stride = view.byteStride || w * size, off = base + (view.byteOffset || 0) + (acc.byteOffset || 0);
    const k = acc.normalized ? 1 / div : 1, out = new Float32Array(acc.count * w);
    for (let j = 0; j < acc.count; j++) for (let c = 0; c < w; c++) out[j * w + c] = dv[get](off + j * stride + c * size, true) * k;
    return { data: out, w };
  };
  const out = {};
  for (const mesh of json.meshes) {
    const pos = [], col = [];
    for (const p of mesh.primitives) {
      const P = read(p.attributes.POSITION), C = p.attributes.COLOR_0 !== undefined ? read(p.attributes.COLOR_0) : null;
      const idx = p.indices !== undefined ? read(p.indices).data : null, n = idx ? idx.length : P.data.length / 3;
      for (let j = 0; j < n; j++) {
        const v = idx ? idx[j] : j;
        pos.push(P.data[v * 3], P.data[v * 3 + 1], P.data[v * 3 + 2]);
        if (C) col.push(C.data[v * C.w], C.data[v * C.w + 1], C.data[v * C.w + 2]); else col.push(1, 1, 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(normalsFor(pos, SOFT.test(mesh.name)), 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    out[mesh.name] = g;
  }
  return out;
}
