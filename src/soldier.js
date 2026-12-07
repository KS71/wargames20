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

// s = { phase, move, aim, kneel, prone (alle 0..1), kick }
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
}
