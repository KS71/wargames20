// Indlæser soldatmodellen fra Blender (models/soldier.glb, indlejret i data/soldier-model.js),
// farver den efter hold og animerer leddene: løb, sigte, hvile.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const COMMON = { Skin: '#c79a7a', Boot: '#2b2622', Sole: '#151312', Glove: '#2e2f2c', Gun: '#1d1e20', Glass: '#1a2430', Strap: '#2a2d25' };
export const PALETTES = {
  player: { ...COMMON, Uniform: '#5d6d45', UniformB: '#465430', UniformC: '#7a865d', Vest: '#3f4a34', Gear: '#343d2b', Helmet: '#4a5639', Pack: '#454f38', GunFurniture: '#3b3c3e', Accent: '#3d8bff' },
  enemy: { ...COMMON, Uniform: '#8d795a', UniformB: '#6a5942', UniformC: '#a89777', Vest: '#5a4c3c', Gear: '#463b30', Helmet: '#665848', Pack: '#5e5142', GunFurniture: '#5a4632', Accent: '#ff4d3d' },
};
const PARTS = ['hips', 'thigh_L', 'thigh_R', 'shin_L', 'shin_R', 'torso', 'head', 'upperarm_L', 'upperarm_R', 'forearm_L', 'forearm_R', 'rifle'];

// Lægger hver dels materialer sammen til én geometri med farver pr. hjørne (færre tegnekald).
function bake(node, palette, material) {
  const out = new THREE.Group();
  out.name = node.name;
  out.position.copy(node.position);
  out.quaternion.copy(node.quaternion);
  out.scale.copy(node.scale);
  const geos = [];
  for (const child of node.children) {
    if (child.isMesh) {
      const g = new THREE.BufferGeometry();
      g.setIndex(child.geometry.index);
      g.setAttribute('position', child.geometry.attributes.position);
      g.setAttribute('normal', child.geometry.attributes.normal);
      const c = new THREE.Color(palette[child.material.name] ?? child.material.color);
      const n = g.attributes.position.count, col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geos.push(g);
    } else out.add(bake(child, palette, material));
  }
  if (geos.length) {
    const mesh = new THREE.Mesh(mergeGeometries(geos), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    out.add(mesh);
  }
  return out;
}

export function loadSoldier() {
  const bytes = Uint8Array.from(atob(window.SOLDIER_GLB), (c) => c.charCodeAt(0));
  return new Promise((resolve, reject) => {
    new GLTFLoader().parse(bytes.buffer, '', (gltf) => {
      const src = gltf.scene.getObjectByName('hips');
      const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
      const templates = {};
      for (const team of Object.keys(PALETTES)) templates[team] = bake(src, PALETTES[team], material);
      resolve((team, role) => makeRig(templates[team].clone(true), role));
    }, reject);
  });
}

const WEAPONS = { rifle: 'rifle', mg: 'weapon_mg', sniper: 'weapon_sniper' };
function makeRig(root, role = 'rifle') {
  const n = {};
  for (const name of PARTS) n[name] = root.getObjectByName(name);
  // alle tre våben ligger i modellen; vis kun rollens, og lad det styre arme og sigte
  if (!WEAPONS[role]) role = 'rifle';      // roller uden eget håndvåben (morter) bærer en riffel
  for (const [r, name] of Object.entries(WEAPONS)) {
    const w = root.getObjectByName(name);
    w.visible = r === role;
    if (r === role) n.rifle = w;
  }
  const anchor = (name) => root.getObjectByName(name).position.clone();
  return {
    root, n,
    hipsY: n.hips.position.y,
    torsoPivot: new THREE.Vector3().addVectors(n.hips.position, n.torso.position),
    l1: n.forearm_L.position.length(), l2: 0.285,
    grip: anchor('anchor_grip'), guard: anchor('anchor_guard'), muzzle: anchor('anchor_muzzle'),
  };
}

// Riffelstillinger i modelkoordinater (x = venstre, y = op, z = frem)
const POSE = {
  ready: { pos: new THREE.Vector3(-0.10, 1.17, 0.17), dir: new THREE.Vector3(0.5, -0.5, 0.72).normalize() },
  aim: { pos: new THREE.Vector3(-0.10, 1.385, 0.19), dir: new THREE.Vector3(0, 0, 1) },
  run: { pos: new THREE.Vector3(-0.10, 1.21, 0.16), dir: new THREE.Vector3(0.62, 0.38, 0.68).normalize() },
  // liggende: kroppen er vippet 90° frem, så "op" i modellen er fremad i verden
  prone: { pos: new THREE.Vector3(-0.14, 1.62, 0.07), dir: new THREE.Vector3(0, 1, 0) },
};
const FWD = new THREE.Vector3(0, 0, 1), DOWN = new THREE.Vector3(0, -1, 0);
const POLE_R = new THREE.Vector3(-0.55, -1, -0.35).normalize(), POLE_L = new THREE.Vector3(0.45, -1, -0.05).normalize();
const POLE_R_PRONE = new THREE.Vector3(-0.8, -0.35, 0.5).normalize(), POLE_L_PRONE = new THREE.Vector3(0.8, -0.35, 0.5).normalize();
const poleR = new THREE.Vector3(), poleL = new THREE.Vector3(), target = new THREE.Vector3();
const HIPS_KNEEL = 0.52, HIPS_PRONE = 0.17;
const pos = new THREE.Vector3(), dir = new THREE.Vector3(), t = new THREE.Vector3(), d = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Vector3(), qi = new THREE.Quaternion();

// To-leds invers kinematik: drej over- og underarm så hånden når målet.
function reach(upper, fore, target, pole, l1, l2) {
  d.subVectors(target, upper.position);
  const len = Math.min(Math.max(d.length(), 0.08), l1 + l2 - 0.004);
  d.normalize();
  const a = (l1 * l1 - l2 * l2 + len * len) / (2 * len);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  p.copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
  e.copy(d).multiplyScalar(a).addScaledVector(p, h);            // albue i forhold til skulder
  t.copy(d).multiplyScalar(len).sub(e).normalize();             // retning albue -> hånd
  upper.quaternion.setFromUnitVectors(DOWN, e.normalize());
  qi.copy(upper.quaternion).invert();
  fore.quaternion.setFromUnitVectors(DOWN, t.applyQuaternion(qi));
}

// s = { phase, move, aim, kneel, prone (alle 0..1), kick, flinch (ramt), throw (1 -> 0 mens der kastes) }
export function poseRig(rig, s) {
  const n = rig.n;
  const pr = s.prone, crawl = s.move * pr;
  const mb = s.move * (1 - pr);                 // løb (kun når man ikke ligger)
  const kn = s.kneel * (1 - mb) * (1 - pr);     // knælende (rejser sig for at løbe)
  const up = (1 - pr) * (1 - s.kneel * (1 - mb)); // andel stående
  const ab = s.aim * (1 - mb);
  const sn = Math.sin(s.phase), cs = Math.cos(s.phase);
  const cr = Math.sin(s.phase * 0.55), crL = Math.max(0, cr) * crawl, crR = Math.max(0, -cr) * crawl;

  // Ben: løb + skudstilling stående, højre knæ i jorden når man knæler, let spredte når man ligger
  n.thigh_L.rotation.set(-sn * 0.85 * mb - 0.24 * ab * up - 1.5 * kn, 0, 0.05 * up * (1 - mb) + pr * (0.14 + 0.5 * crL));
  n.thigh_R.rotation.set(sn * 0.85 * mb + 0.2 * ab * up + 0.12 * kn, 0, -0.05 * up * (1 - mb) - pr * (0.14 + 0.5 * crR));
  n.shin_L.rotation.x = mb * (0.25 + 0.95 * Math.max(0, cs)) + 0.26 * ab * up + 1.5 * kn + 0.55 * crL;
  n.shin_R.rotation.x = mb * (0.25 + 0.95 * Math.max(0, -cs)) + 0.16 * ab * up + 1.72 * kn + 0.55 * crR;

  const standY = rig.hipsY + mb * (Math.abs(cs) * 0.04 - 0.03) - ab * up * 0.025;
  n.hips.position.y = standY * up + HIPS_KNEEL * kn + HIPS_PRONE * pr;
  n.hips.rotation.set(pr * Math.PI / 2, sn * 0.1 * mb, cr * 0.1 * crawl);
  n.torso.rotation.set(0.2 * mb + 0.1 * ab * up + 0.1 * kn - 0.3 * pr, -sn * 0.2 * mb, 0);
  n.head.rotation.set(-0.14 * mb - 0.02 * ab * up - 0.06 * kn - 0.85 * pr, sn * 0.1 * mb, -0.12 * ab * (1 - pr));

  // Riffel: blanding af hvile, sigte, løb og liggende
  const rest = 1 - pr, wRun = mb * rest, wAim = ab * rest, wReady = Math.max(0, rest - wRun - wAim);
  pos.set(0, 0, 0).addScaledVector(POSE.ready.pos, wReady).addScaledVector(POSE.aim.pos, wAim).addScaledVector(POSE.run.pos, wRun).addScaledVector(POSE.prone.pos, pr);
  dir.set(0, 0, 0).addScaledVector(POSE.ready.dir, wReady).addScaledVector(POSE.aim.dir, wAim).addScaledVector(POSE.run.dir, wRun).addScaledVector(POSE.prone.dir, pr).normalize();
  pos.sub(rig.torsoPivot);
  pos.y += mb * Math.sin(s.phase * 2) * 0.012;
  pos.addScaledVector(dir, -s.kick);
  n.rifle.position.copy(pos);
  n.rifle.quaternion.setFromUnitVectors(FWD, dir);

  poleR.copy(POLE_R).lerp(POLE_R_PRONE, pr).normalize();
  poleL.copy(POLE_L).lerp(POLE_L_PRONE, pr).normalize();
  target.copy(rig.grip).applyQuaternion(n.rifle.quaternion).add(pos);
  reach(n.upperarm_R, n.forearm_R, target, poleR, rig.l1, rig.l2);
  target.copy(rig.guard).applyQuaternion(n.rifle.quaternion).add(pos);
  reach(n.upperarm_L, n.forearm_L, target, poleL, rig.l1, rig.l2);

  // ramt, men ikke fældet: et ryk gennem overkroppen
  if (s.flinch > 0.01) { n.torso.rotation.x -= 0.42 * s.flinch; n.torso.rotation.z += 0.2 * s.flinch; n.head.rotation.x -= 0.3 * s.flinch; }
  // håndgranat: højre arm slipper riflen, føres tilbage og svinger frem
  if (s.throw > 0.01) {
    const t = 1 - s.throw, w = Math.min(1, t * 7) * Math.min(1, (1 - t) * 5), k = Math.min(1, Math.max(0, (t - 0.4) / 0.22));
    if (k < 0.5) d.copy(THROW[0]).lerp(THROW[1], k * 2); else d.copy(THROW[1]).lerp(THROW[2], k * 2 - 1);
    n.upperarm_R.quaternion.slerp(qa.setFromUnitVectors(DOWN, d.normalize()), w);
    n.forearm_R.quaternion.slerp(qa.setFromUnitVectors(DOWN, d.set(0, -0.75 - 0.25 * k, 0.65 * (1 - k)).normalize()), w);
    n.torso.rotation.y += 0.45 * w * (k * 2 - 1);
  }
}

// ---------- Faldet ----------
// Når en soldat fældes, slipper armene riflen, knæene giver efter, og kroppen ender i en slap stilling:
// på ryggen med et knæ bøjet, forover på maven, eller sunket sammen på siden. Selve vipningen af kroppen styres i units.js.
// al/ar = overarmenes retning (x = venstre, y = op mod hovedet, z = frem); fl/fr = underarmenes bøjning; gun = riflens sted og retning
const THROW = [new THREE.Vector3(-0.35, 0.55, -0.75).normalize(), new THREE.Vector3(-0.2, 0.8, 0.6).normalize(), new THREE.Vector3(-0.1, -0.35, 0.93).normalize()];
// Flere stillinger for hver måde at falde på, så de faldne ikke ligger ens.
const RAG = [
  // 0: på ryggen
  [
    { tl: [-0.2, 0.22], tr: [-0.85, -0.12], sl: 0.25, sr: 1.35, torso: [-0.12, 0, 0.05], head: [-0.25, 0.5, 0.3],
      al: [0.95, 0.3, -0.15], ar: [-0.8, -0.45, -0.2], fl: [0.2, -0.9, 0.4], fr: [-0.3, -0.85, 0.4], gun: [[-0.66, 1.0, -0.22], [0.35, 1, 0.05]] },
    // den ene arm over hovedet, den anden hånd på maven, benene strakt og let spredt
    { tl: [-0.05, 0.3], tr: [-0.08, -0.34], sl: 0.1, sr: 0.18, torso: [-0.08, 0.1, -0.06], head: [-0.2, -0.75, -0.2],
      al: [0.45, 0.85, -0.2], ar: [-0.3, -0.92, 0.02], fl: [-0.3, -0.9, 0.12], fr: [0.85, -0.3, 0.4], gun: [[0.6, 0.7, -0.2], [-0.3, 1, 0]] },
    // begge arme ud til siden, venstre knæ bøjet op
    { tl: [-0.7, 0.16], tr: [0, -0.3], sl: 1.2, sr: 0.08, torso: [-0.1, -0.08, 0], head: [-0.3, 0.2, 0.1],
      al: [1, 0.06, -0.16], ar: [-1, 0.12, -0.16], fl: [0, -0.95, 0.25], fr: [0, -0.9, 0.35], gun: [[-0.9, 0.55, -0.22], [1, 0.2, 0]] },
    // halvt på siden: overkroppen drejet, armene samme vej
    { tl: [-0.35, 0.1], tr: [-0.6, 0.2], sl: 0.6, sr: 0.95, torso: [-0.05, 0.55, 0.1], head: [-0.1, 0.9, 0.2],
      al: [0.8, -0.3, -0.1], ar: [0.35, -0.5, 0.75], fl: [0.1, -0.9, 0.3], fr: [0.2, -0.85, 0.4], gun: [[0.75, 0.9, -0.2], [0.2, 1, 0.1]] },
  ],
  // 1: forover på maven
  [
    { tl: [0.12, 0.2], tr: [0.05, -0.3], sl: 0.5, sr: 0.12, torso: [0.1, 0.15, 0], head: [0.1, 1.1, 0],
      al: [0.6, 0.75, 0.2], ar: [-0.85, -0.3, 0.25], fl: [-0.3, -0.9, 0.2], fr: [0.5, -0.8, 0.2], gun: [[-0.62, 1.15, 0.14], [-0.45, 1, 0]] },
    // begge arme oppe ved hovedet
    { tl: [0.05, 0.36], tr: [0.1, -0.1], sl: 0.15, sr: 0.32, torso: [0.06, -0.1, 0], head: [0.05, -1.0, 0],
      al: [0.5, 0.85, 0.15], ar: [-0.55, 0.8, 0.15], fl: [-0.6, -0.75, 0.1], fr: [0.55, -0.8, 0.1], gun: [[0.2, 1.75, 0.12], [1, 0.3, 0]] },
    // armene langs siden, håndfladerne opad
    { tl: [0.1, 0.1], tr: [0.05, -0.45], sl: 0.3, sr: 0.1, torso: [0.08, 0, 0.06], head: [0.12, 0.95, 0],
      al: [0.28, -0.92, 0.2], ar: [-0.32, -0.9, 0.16], fl: [0.1, -0.98, 0.1], fr: [-0.1, -0.98, 0.1], gun: [[0.55, 1.2, 0.14], [0.2, 1, 0]] },
    // den ene arm under kroppen, den anden strakt frem
    { tl: [0.08, 0.05], tr: [0.3, -0.5], sl: 0.1, sr: 0.75, torso: [0.12, 0.3, 0], head: [0.2, 0.6, 0.15],
      al: [0.15, 0.98, 0.12], ar: [0.25, -0.8, 0.45], fl: [0.05, -0.98, 0.1], fr: [0.6, -0.6, 0.4], gun: [[-0.5, 1.5, 0.14], [0.6, 1, 0]] },
  ],
  // 2: sunket sammen på siden
  [
    { tl: [-1.0, 0.05], tr: [-0.55, -0.05], sl: 1.45, sr: 0.95, torso: [0.45, 0, 0], head: [0.35, 0, 0.2],
      al: [0.15, -0.55, 0.8], ar: [-0.15, -0.4, 0.9], fl: [0, -0.7, 0.7], fr: [0, -0.8, 0.6], gun: [[0, 0.95, 0.52], [0.1, 1, 0.25]] },
    // mere udstrakt: benene i saks, den ene arm frem og den anden langs kroppen
    { tl: [-0.4, 0.05], tr: [-0.12, -0.05], sl: 0.65, sr: 0.3, torso: [0.2, 0, 0], head: [0.15, 0, 0.35],
      al: [0.1, -0.2, 0.95], ar: [-0.12, -0.95, 0.2], fl: [0, -0.9, 0.4], fr: [0, -0.95, 0.25], gun: [[0, 1.25, 0.6], [0.2, 1, 0.5]] },
    // krummet helt sammen, armene om maven
    { tl: [-1.25, 0.05], tr: [-1.0, -0.05], sl: 1.7, sr: 1.5, torso: [0.6, 0, 0], head: [0.5, 0, 0.1],
      al: [0.2, -0.85, 0.5], ar: [-0.2, -0.85, 0.5], fl: [-0.7, -0.3, 0.6], fr: [0.7, -0.3, 0.6], gun: [[0, 0.6, 0.75], [1, 0.3, 0.2]] },
  ],
];
export const RAG_COUNT = RAG.map((r) => r.length);
const qa = new THREE.Quaternion(), va = new THREE.Vector3();
// k = hvor langt faldet er kommet (0..1); kind = 0 bagover, 1 forover, 2 synker sammen på siden; side = ±1; variant = hvilken stilling
export function poseFall(rig, s, k, kind, side, variant = 0) {
  poseRig(rig, s);
  const n = rig.n, e = k * k * (3 - 2 * k), e2 = Math.min(1, k * 1.9), arms = e2 * e2 * (3 - 2 * e2);
  if (s.prone > 0.5) {
    // den liggende bliver liggende: hovedet falder ned, og hænderne slipper
    n.head.rotation.x += (-0.12 - n.head.rotation.x) * e;
    n.head.rotation.z = 0.5 * e * side;
    if (variant % 2) { n.thigh_L.rotation.z += 0.35 * e; n.shin_R.rotation.x += 0.5 * e; n.head.rotation.y = 0.9 * e * side; }
    n.rifle.position.x -= 0.12 * e;
    n.rifle.quaternion.multiply(qa.setFromAxisAngle(FWD, 1.3 * e * side));
    return;
  }
  const set = RAG[kind] || RAG[0], R = set[variant % set.length], L = (cur, to) => cur + (to - cur) * e;
  const buckle = kind === 2 ? 0 : Math.sin(Math.PI * Math.min(1, k * 1.3));      // knæene giver efter i faldets første del
  n.thigh_L.rotation.set(L(n.thigh_L.rotation.x, R.tl[0]) - 0.45 * buckle, 0, L(n.thigh_L.rotation.z, R.tl[1]));
  n.thigh_R.rotation.set(L(n.thigh_R.rotation.x, R.tr[0]) - 0.3 * buckle, 0, L(n.thigh_R.rotation.z, R.tr[1]));
  n.shin_L.rotation.x = L(n.shin_L.rotation.x, R.sl) + 0.7 * buckle;
  n.shin_R.rotation.x = L(n.shin_R.rotation.x, R.sr) + 0.5 * buckle;
  n.hips.position.y = L(n.hips.position.y, kind === 2 ? 0.6 : rig.hipsY) - 0.1 * buckle;
  n.hips.rotation.set(L(n.hips.rotation.x, 0), L(n.hips.rotation.y, 0), L(n.hips.rotation.z, 0));
  n.torso.rotation.set(L(n.torso.rotation.x, R.torso[0]), L(n.torso.rotation.y, R.torso[1]), L(n.torso.rotation.z, R.torso[2]));
  n.head.rotation.set(L(n.head.rotation.x, R.head[0]), L(n.head.rotation.y, R.head[1] * side), L(n.head.rotation.z, R.head[2]));
  n.upperarm_L.quaternion.slerp(qa.setFromUnitVectors(DOWN, va.fromArray(R.al).normalize()), arms);
  n.upperarm_R.quaternion.slerp(qa.setFromUnitVectors(DOWN, va.fromArray(R.ar).normalize()), arms);
  n.forearm_L.quaternion.slerp(qa.setFromUnitVectors(DOWN, va.fromArray(R.fl).normalize()), arms);
  n.forearm_R.quaternion.slerp(qa.setFromUnitVectors(DOWN, va.fromArray(R.fr).normalize()), arms);
  // riflen falder ud af hænderne og lander ved siden af kroppen
  n.rifle.position.lerp(va.fromArray(R.gun[0]).sub(rig.torsoPivot), arms);
  n.rifle.quaternion.slerp(qa.setFromUnitVectors(FWD, va.fromArray(R.gun[1]).normalize()), arms);
}
