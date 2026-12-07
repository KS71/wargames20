// Ild, røg og gnister. Hver partikel er en lille flade, der altid vender mod kameraet.
// Flammernes form og farve tegnes af en shader med rullende støj, så de flakser og slikker opad
// i stedet for at være runde lysklatter. Røgen er tunge, mørke skyer, der driver med vinden.
import * as THREE from 'three';

const MAX = 2400;
export const FLAME = 0, SMOKE = 1, EMBER = 2;

// Støj der kan gentages uden synlige sømme (værdistøj i fire oktaver)
function noiseTexture(size = 128) {
  const g = (n, seed) => {
    const a = new Float32Array(n * n);
    let s = seed;
    for (let i = 0; i < a.length; i++) { s = (s * 1664525 + 1013904223) >>> 0; a[i] = s / 4294967296; }
    return a;
  };
  const out = new Float32Array(size * size);
  let amp = 1, tot = 0;
  for (let o = 0, cells = 4; o < 4; o++, cells *= 2, amp *= 0.5) {
    const grid = g(cells, 77 + o * 131);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const fx = (x / size) * cells, fy = (y / size) * cells;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const v = (i, j) => grid[((y0 + j) % cells) * cells + ((x0 + i) % cells)];
      out[y * size + x] += amp * ((v(0, 0) * (1 - sx) + v(1, 0) * sx) * (1 - sy) + (v(0, 1) * (1 - sx) + v(1, 1) * sx) * sy);
    }
    tot += amp;
  }
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < out.length; i++) {
    const v = Math.max(0, Math.min(255, ((out[i] / tot - 0.5) * 1.7 + 0.5) * 255));
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v; data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

const VERT = /* glsl */ `
attribute vec3 iPos;
attribute vec2 iSize;
attribute vec4 iData;   // alder 0..1, frø, type, styrke
attribute vec3 iCol;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vCol;
void main() {
  vUv = uv; vData = iData; vCol = iCol;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  // "op" i verden set på skærmen: flammerne står lodret, også når kameraet kigger skråt ned
  vec2 up = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy;
  float l = length(up);
  up = l > 0.001 ? up / l : vec2(0.0, 1.0);
  vec2 c = position.xy;
  float type = iData.z;
  vec2 size = iSize;
  if (type < 0.5) { c.y += 0.5; size.y = mix(size.x, size.y, l); }
  else {
    float a = iData.y * 6.2831 + iData.x * (fract(iData.y * 7.3) - 0.5) * 2.0;
    c = mat2(cos(a), sin(a), -sin(a), cos(a)) * c;
  }
  vec2 right = vec2(up.y, -up.x);
  mv.xy += right * c.x * size.x + up * c.y * size.y;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform sampler2D noiseMap;
uniform float time;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vCol;
vec3 heat(float t) {
  vec3 c = mix(vec3(0.35, 0.02, 0.0), vec3(1.0, 0.28, 0.02), smoothstep(0.0, 0.3, t));
  c = mix(c, vec3(1.0, 0.62, 0.12), smoothstep(0.3, 0.62, t));
  return mix(c, vec3(1.0, 0.93, 0.7), smoothstep(0.68, 1.0, t));
}
void main() {
  float age = vData.x, seed = vData.y, type = vData.z, k = vData.w;
  if (type < 0.5) {
    // flammetunge: smal top, bred fod, bugter sig i støjen
    vec2 uv = vUv;
    float n1 = texture2D(noiseMap, vec2(uv.x * 0.45 + seed, uv.y * 0.42 - time * 0.55 - seed)).r;
    float n2 = texture2D(noiseMap, vec2(uv.x * 0.9 - seed * 1.7, uv.y * 0.85 - time * 1.35)).r;
    float x = (uv.x - 0.5) * 2.0 + (n1 - 0.5) * 1.1 * uv.y;
    float w = 0.95 * pow(1.0 - uv.y, 0.75) * (0.7 + 0.3 * smoothstep(0.0, 0.3, uv.y));
    float d = clamp(1.0 - abs(x) / max(w, 0.001), 0.0, 1.0);
    float dens = sqrt(d) * (0.55 + 0.9 * n2) - uv.y * 0.35 - age * 0.45;
    dens = smoothstep(0.03, 0.7, dens) * smoothstep(0.0, 0.12, uv.y);
    if (dens < 0.004) discard;
    vec3 col = heat(dens * (1.0 - age * 0.4)) * vCol;
    gl_FragColor = vec4(col, dens * dens * k * 0.75);
  } else if (type < 1.5) {
    // røgsky: blød, uregelmæssig kant, langsomt kogende indeni
    vec2 p = vUv - 0.5;
    float n = texture2D(noiseMap, vUv * 0.55 + seed + vec2(0.0, -time * 0.04)).r;
    float n2 = texture2D(noiseMap, vUv * 1.1 - seed + vec2(time * 0.03, 0.0)).r;
    float r = length(p) * 2.0 + (n - 0.5) * 0.75 + (n2 - 0.5) * 0.35;
    float a = smoothstep(1.0, 0.25, r) * k;
    if (a < 0.004) discard;
    vec3 col = vCol * (0.75 + 0.5 * n2);
    gl_FragColor = vec4(col, a);
  } else {
    // gnist
    float r = length(vUv - 0.5) * 2.0;
    float a = pow(clamp(1.0 - r, 0.0, 1.0), 2.0) * k;
    gl_FragColor = vec4(vCol * 2.2, a);
  }
  #include <colorspace_fragment>
}`;

export function createFire(scene) {
  const noise = noiseTexture();
  const uniforms = { noiseMap: { value: noise }, time: { value: 0 } };
  const ps = [];          // levende partikler

  function layer(blending, order) {
    const g = new THREE.InstancedBufferGeometry();
    const plane = new THREE.PlaneGeometry(1, 1);
    g.index = plane.index;
    g.setAttribute('position', plane.getAttribute('position'));
    g.setAttribute('uv', plane.getAttribute('uv'));
    const attr = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * n), n); a.setUsage(THREE.DynamicDrawUsage); return a; };
    g.setAttribute('iPos', attr(3)); g.setAttribute('iSize', attr(2)); g.setAttribute('iData', attr(4)); g.setAttribute('iCol', attr(3));
    g.instanceCount = 0;
    const m = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    scene.add(mesh);
    return g;
  }
  const smokeG = layer(THREE.NormalBlending, 4), flameG = layer(THREE.AdditiveBlending, 5);

  // emit(type, x, y, z, { w, h, life, vx, vy, vz, grow, col, k })
  function emit(type, x, y, z, o) {
    if (ps.length >= MAX * 1.6) return;
    ps.push({
      type, x, y, z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, t: 0, life: o.life,
      w: o.w, h: o.h || o.w, grow: o.grow || 0, col: o.col || [1, 1, 1], k: o.k ?? 1, seed: Math.random(), drag: o.drag ?? 0,
    });
  }

  const wind = [1.1, 0.45];
  function update(dt, time) {
    uniforms.time.value = time;
    let ns = 0, nf = 0;
    const sa = smokeG.attributes, fa = flameG.attributes;
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.t += dt;
      const a = p.t / p.life;
      if (a >= 1) { ps[i] = ps[ps.length - 1]; ps.pop(); continue; }
      if (p.type === SMOKE) {
        // røgen bremses, stiger og bøjer af med vinden jo højere den kommer
        const lift = Math.min(1, p.y / 25);
        p.vx += (wind[0] * (0.4 + lift) - p.vx) * dt * 0.5;
        p.vz += (wind[1] * (0.4 + lift) - p.vz) * dt * 0.5;
        p.vy *= 1 - dt * 0.18;
      } else if (p.type === EMBER) {
        p.vx += (Math.sin(time * 3 + p.seed * 40) * 2.2 + wind[0] * 0.6 - p.vx) * dt;
        p.vz += (Math.cos(time * 2.6 + p.seed * 30) * 2.2 + wind[1] * 0.6 - p.vz) * dt;
        p.vy -= dt * 0.6;
      } else if (p.drag) { p.vx *= 1 - dt * p.drag; p.vz *= 1 - dt * p.drag; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;

      let w = p.w, h = p.h, k = p.k;
      if (p.type === FLAME) { const s = Math.sin(Math.PI * Math.min(1, a * 1.25 + 0.08)); w *= 0.55 + 0.45 * s; h *= 0.5 + 0.6 * s; k *= Math.min(1, a * 6) * (1 - a * a); }
      else if (p.type === SMOKE) { const s = 1 + p.grow * a; w *= s; h *= s; k *= Math.min(1, a * 5) * (1 - a) * (1 - a); }
      else k *= 1 - a;
      const isS = p.type === SMOKE, at = isS ? sa : fa, j = isS ? ns++ : nf++;
      if (j >= MAX) { if (isS) ns--; else nf--; continue; }
      at.iPos.array[j * 3] = p.x; at.iPos.array[j * 3 + 1] = p.y; at.iPos.array[j * 3 + 2] = p.z;
      at.iSize.array[j * 2] = w; at.iSize.array[j * 2 + 1] = h;
      at.iData.array[j * 4] = a; at.iData.array[j * 4 + 1] = p.seed; at.iData.array[j * 4 + 2] = p.type; at.iData.array[j * 4 + 3] = k;
      at.iCol.array[j * 3] = p.col[0]; at.iCol.array[j * 3 + 1] = p.col[1]; at.iCol.array[j * 3 + 2] = p.col[2];
    }
    for (const [g, n] of [[smokeG, ns], [flameG, nf]]) {
      g.instanceCount = n;
      if (n) for (const k of ['iPos', 'iSize', 'iData', 'iCol']) { const at = g.attributes[k]; at.clearUpdateRanges(); at.addUpdateRange(0, n * at.itemSize); at.needsUpdate = true; }
    }
  }
  return { emit, update, count: () => ps.length };
}
