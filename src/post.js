// Efterbehandling af billedet: scenen tegnes først til et billede med højt lysomfang, og derefter lægges
//  - skær om alt meget lyst (mundingsild, sporlys, flammer, eksplosioner),
//  - varmedis over brande (billedet flimrer over ilden),
//  - let uskarphed øverst og nederst, når kameraet er tæt på (giver dybde og et "miniature"-præg),
//  - filmisk toneomfang, lidt farvetoning, mørke hjørner og fint korn.
// Kan slås fra på langsomme maskiner; så tegnes scenen direkte som før.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const HEAT = 4;      // højst så mange brande flimrer på én gang

const FINAL = {
  uniforms: {
    tDiffuse: { value: null }, res: { value: new THREE.Vector2(1, 1) }, time: { value: 0 }, exposure: { value: 1 },
    tilt: { value: 0 }, heat: { value: Array.from({ length: HEAT }, () => new THREE.Vector4(0, 0, 0, 0)) }, flash: { value: 0 },
  },
  vertexShader: /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `
uniform sampler2D tDiffuse;
uniform vec2 res;
uniform float time, exposure, tilt, flash;
uniform vec4 heat[${HEAT}];      // midte (skærm 0..1), radius, styrke
varying vec2 vUv;

vec3 acesFit(vec3 v) { vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 c) {
  const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  return clamp(outM * acesFit(inM * (c * exposure / 0.6)), 0.0, 1.0);
}
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

void main() {
  vec2 uv = vUv;
  float aspect = res.x / res.y;
  // varmedis: luften bølger i en søjle over hver brand
  for (int i = 0; i < ${HEAT}; i++) {
    vec4 h = heat[i];
    if (h.w <= 0.0) continue;
    vec2 d = (uv - h.xy) * vec2(aspect, 1.0);
    d.y -= h.z * 0.7;
    float m = smoothstep(h.z * 1.5, 0.0, length(d * vec2(1.0, 0.55))) * h.w;
    uv += m * 0.0032 * vec2(sin(uv.y * 190.0 - time * 11.0 + uv.x * 40.0), cos(uv.x * 150.0 + time * 8.0));
  }
  vec3 col = texture2D(tDiffuse, uv).rgb;
  // uskarphed mod skærmens top og bund
  float blur = tilt * smoothstep(0.27, 0.5, abs(vUv.y - 0.5));
  if (blur > 0.25) {
    vec2 px = blur / res;
    col *= 0.2;
    col += 0.1 * (texture2D(tDiffuse, uv + px * vec2(1.0, 0.0)).rgb + texture2D(tDiffuse, uv + px * vec2(-1.0, 0.0)).rgb
      + texture2D(tDiffuse, uv + px * vec2(0.0, 1.0)).rgb + texture2D(tDiffuse, uv + px * vec2(0.0, -1.0)).rgb
      + texture2D(tDiffuse, uv + px * vec2(0.7, 0.7)).rgb + texture2D(tDiffuse, uv + px * vec2(-0.7, 0.7)).rgb
      + texture2D(tDiffuse, uv + px * vec2(0.7, -0.7)).rgb + texture2D(tDiffuse, uv + px * vec2(-0.7, -0.7)).rgb);
  }
  col *= 1.0 + flash;
  col = aces(col);
  // farvetoning: lidt mere kontrast og mætning, varme lys og kølige skygger
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, 1.04);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.16);
  col *= mix(vec3(0.95, 0.985, 1.06), vec3(1.035, 1.0, 0.95), smoothstep(0.05, 0.75, l));
  // mørke hjørner og korn
  vec2 q = vUv - 0.5;
  col *= 1.0 - 0.42 * smoothstep(0.42, 0.95, length(q * vec2(1.0, 0.85)) * 1.25);
  col += (hash(vUv * res + fract(time) * 61.0) - 0.5) * 0.022;
  col = mix(col * 12.92, 1.055 * pow(max(col, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, col));
  gl_FragColor = vec4(col, 1.0);
}`,
};

export function createPost(renderer, scene, camera) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.42, 0.55, 1.25);
  composer.addPass(bloom);
  const final = new ShaderPass(FINAL);
  final.material.toneMapped = false;
  composer.addPass(final);
  const u = final.uniforms;
  u.res.value.copy(size);
  const p = new THREE.Vector3();
  let flash = 0;

  return {
    setSize() {
      renderer.getDrawingBufferSize(size);
      composer.setSize(size.x, size.y);
      u.res.value.copy(size);
    },
    // fires = [{ x, y, z, size, k }] i verden; de nærmeste ${HEAT} får varmedis
    render(dt, time, camDist, fires = []) {
      u.time.value = time;
      u.exposure.value = renderer.toneMappingExposure;
      u.tilt.value = 2.3 * (size.y / 1080) * (1 - THREE.MathUtils.smoothstep(camDist, 90, 420));
      flash = Math.max(0, flash - dt * 4);
      u.flash.value = flash;
      let n = 0;
      for (const f of fires) {
        if (n >= HEAT) break;
        p.set(f.x, f.y, f.z).project(camera);
        if (p.z > 1 || Math.abs(p.x) > 1.3 || Math.abs(p.y) > 1.3) continue;
        // brandens størrelse på skærmen
        const r = (f.size / camDist) * 1.1;
        u.heat.value[n++].set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, r, f.k);
      }
      for (; n < HEAT; n++) u.heat.value[n].w = 0;
      composer.render(dt);
    },
    flash(v) { flash = Math.max(flash, v); },
  };
}
