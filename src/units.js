// Soldater: modeller, bevægelse, formationer, simpel ildkamp og effekter.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, smoothstep, pointInPoly, polyBounds } from './util.js';
import { windowSlots, charBuilding, wallAt, windowAt, windowsNear } from './buildings.js';
import { createFire, FLAME, SMOKE, EMBER } from './fire.js';
import { createCraters } from './crater.js';
import { PALETTES, poseRig, poseFall, RAG_COUNT } from './soldier.js';
import { createVehicles, APC } from './vehicles.js';
import { createMarks } from './marks.js';

const SCALE = 1.5;
// Roller. acc = træfchance pr. skud, supp = hvor meget ét skud trykker målet ned (0..1),
// stealth/loud = hvor let soldaten opdages i ro / når han skyder, setup = sekunder i ro før der kan skydes.
export const ROLES = {
  rifle:  { name: 'riffel',     range: 130, sight: 300, acc: 0.15, dmg: 1, burst: [1, 3],  rate: 0.11,  gap: [0.6, 1.6], supp: 0.07, suppR: 4, moveFire: true,  setup: 0,   speed: 4.4, stealth: 1,   loud: 1 },
  mg:     { name: 'maskingevær', range: 190, sight: 300, acc: 0.06, dmg: 1, burst: [6, 12], rate: 0.085, gap: [0.7, 1.4], supp: 0.1,  suppR: 7, moveFire: false, setup: 1.4, speed: 3.5, stealth: 1,   loud: 1.3 },
  sniper: { name: 'finskytte',  range: 330, sight: 450, acc: 0.55, dmg: 3, burst: [1, 1],  rate: 1,     gap: [2.8, 4.2], supp: 0.35, suppR: 3, moveFire: false, setup: 1.8, speed: 4.1, stealth: 0.7, loud: 0.75 },
  // pansret mandskabsvogn: tallene gælder det tunge maskingevær på taget (se vehicles.js)
  apc:    { name: 'PMV',        range: 240, sight: 320, acc: 0.11, dmg: 2, burst: [4, 8],  rate: 0.11,  gap: [0.9, 1.8], supp: 0.16, suppR: 8, moveFire: true,  setup: 0,   speed: 13,  stealth: 1.4, loud: 1.5 },
  mortar: { name: 'morter',     range: 0,   sight: 280, acc: 0,    dmg: 0, burst: [1, 1],  rate: 1,     gap: [9, 9],     supp: 0,    suppR: 0, moveFire: false, setup: 2.5, speed: 3.4, stealth: 1,   loud: 1.4 },
};
// Morter: skyder i en høj bue over huse. Granaterne lander tilfældigt inden for en cirkel, der vokser med afstanden.
export const MORTAR = { min: 70, max: 650, blast: 10, reload: 5, setup: 2.5, salvo: 3, ammo: 18, fire: 0.5, burn: 75 };
// Håndgranater kastes af riffelskytter (og morterfolk) mod fjender i hård dækning, liggende eller i huse.
// Røggranater lægger en sky, ingen kan se igennem; de kastes kun på ordre (fjenden bruger dem selv under beskydning).
export const GRENADE = { range: 32, min: 7, blast: 6.5, cool: 7 };
export const SMOKESCREEN = { range: 32, r: 10, life: 55, grow: 4, fade: 8 };
// Panserværnsvåben: nogle riffelskytter bærer et rør med to raketter. De skyder selv på fjendtlige vogne, de kan se.
export const AT = { range: 170, min: 12, setup: 1.2, reload: 7, rockets: 2, speed: 95 };
const LOADOUT = { rifle: [2, 1], mg: [0, 0], sniper: [0, 1], mortar: [1, 1], apc: [0, 0] };      // [håndgranater, røggranater]
const SHELL = { R: MORTAR.blast, crater: [2, 1.4], fire: MORTAR.fire, power: 1, scar: 9 };
const FRAG = { R: GRENADE.blast, crater: [0.75, 0.3], fire: 0.05, power: 0.55, scar: 3.4 };
const PINNED = 0.65;        // over dette niveau er soldaten nedkæmpet: han kaster sig ned og kan knap skyde igen
const COVER_MUL = [1, 0.6, 0.4];   // ingen dækning, hæk (skjul), hård dækning (bil, hushjørne)
const CONCEAL = [0.8, 0.45, 0.22]; // hvor langt væk en stillestående soldat opdages, som andel af fjendens synsvidde
const HOLD_RANGE = 18;      // med "hold ild" skydes der kun, hvis fjenden kommer helt tæt på eller selv åbner ild
// Synsfelt: fuldt udsyn ±60° fremad, halvt til siderne, næsten intet bagud
const FOV_FRONT = 1.05, FOV_SIDE = 1.9;
const FOV_MUL = [1, 0.45, 0.15];
const HEAR = 160;           // så langt væk hører fjenden skud og vender sig mod lyden
const HEAR_PLAYER = 450;    // så langt væk hører dine soldater skud fra fjender, de ikke kan se
const GHOST_LIFE = 45;      // sekunder et "sidst set her"-mærke bliver stående
// Moral: chok bygges op af beskydning (mest fra siden, bagfra og fra to sider), træffere og faldne kammerater.
const SHOCK_FIRE = 0.15, SHOCK_HIT = 0.2, SHOCK_DEATH = 0.3, DEATH_R = 14, CROSS = 1.2;
const SURPRISE = 3;         // sekunder et overrasket mål er lammet: let at ramme og ude af stand til at svare igen
// Stillinger: 0 = stå, 1 = knæl, 2 = lig. Lavere stilling er sværere at ramme og giver roligere sigte.
export const STANCES = ['står', 'knæler', 'ligger'];
const COVER = [1, 0.6, 0.4];
const HP = 3;               // tre riffelskud, eller ét fra en finskytte
const STEADY = [1, 1.2, 1.35];
const CRAWL_SPEED = 1.3;
const MUZZLE = [[1.43, 1.25], [1.0, 1.25], [0.3, 1.9]];   // [højde, afstand frem] pr. stilling (modelmål)
const BODY_Y = [1.2, 0.8, 0.25];
const TEAMS = { player: { accent: PALETTES.player.Accent }, enemy: { accent: PALETTES.enemy.Accent } };

function markerTexture(color, selected, role = 'rifle', group = 0) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  if (selected) { x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.arc(32, 32, 31, 0, 7); x.fill(); }
  x.fillStyle = selected ? '#ffffff' : 'rgba(10,14,18,0.85)';
  x.beginPath(); x.arc(32, 32, 24, 0, 7); x.fill();
  x.fillStyle = color;
  x.beginPath(); x.arc(32, 32, 19, 0, 7); x.fill();
  x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath();
  if (role === 'mg') { for (const dx of [-8, 0, 8]) { x.moveTo(32 + dx, 24); x.lineTo(32 + dx, 40); } }
  else if (role === 'mortar') { x.moveTo(20, 42); x.quadraticCurveTo(32, 8, 44, 42); x.moveTo(44, 42); x.lineTo(44, 34); x.moveTo(44, 42); x.lineTo(37, 39); }
  else if (role === 'apc') { x.lineWidth = 4; x.roundRect(17, 23, 30, 15, 4); x.moveTo(24, 43); x.lineTo(24.1, 43); x.moveTo(32, 43); x.lineTo(32.1, 43); x.moveTo(40, 43); x.lineTo(40.1, 43); }
  else if (role === 'sniper') { x.lineWidth = 4; x.arc(32, 32, 9, 0, 7); x.moveTo(32, 18); x.lineTo(32, 46); x.moveTo(18, 32); x.lineTo(46, 32); }
  else { x.moveTo(22, 37); x.lineTo(32, 26); x.lineTo(42, 37); }
  x.stroke();
  if (group) {
    x.fillStyle = '#10151a'; x.beginPath(); x.arc(50, 14, 13, 0, 7); x.fill();
    x.fillStyle = '#ffffff'; x.font = 'bold 19px Segoe UI, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(String(group), 50, 15);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function ghostTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.strokeStyle = 'rgba(10,14,18,0.9)'; x.lineWidth = 9; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(32, 8); x.lineTo(56, 32); x.lineTo(32, 56); x.lineTo(8, 32); x.closePath(); x.stroke();
  x.strokeStyle = '#ff8a6b'; x.lineWidth = 4; x.setLineDash([7, 5]); x.stroke();
  x.fillStyle = '#ff8a6b'; x.font = 'bold 26px Segoe UI, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('?', 32, 34);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function soundTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.strokeStyle = '#ffb347'; x.lineCap = 'round';
  for (const [r, w] of [[10, 5], [19, 4], [28, 3]]) { x.lineWidth = w; x.beginPath(); x.arc(32, 32, r, 0, 7); x.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function createUnits(scene, nav, data, rand, map, world, counts = { player: 100, enemy: 100 }) {
  const units = [], api = { onBlast: null, onSound: null };      // onBlast(x, z, styrke): kaldes ved hver eksplosion (kamerarystelse)
  const snd = (kind, x, z, vol = 1) => { if (api.onSound) api.onSound(kind, x, z, vol); };
  let veh = null;      // køretøjerne (oprettes sidst, når alt det, de låner, er på plads)
  const ringGeo = new THREE.RingGeometry(0.62, 0.8, 28).rotateX(-Math.PI / 2);
  // Våbenmærke på ringen, så tunge våben kan findes i mængden:
  // maskingevær = tre brede gulgrønne buer, finskytte = fire lilla streger som et sigtekorn. Riffel har ingen.
  const ROLE_MARK = {
    mg: { color: '#d4ff3a', geo: mergeGeometries([0, 1, 2].map((i) => new THREE.RingGeometry(0.5, 0.95, 10, 1, i * 2.094 + 0.35, 1.35))).rotateX(-Math.PI / 2) },
    mortar: { color: '#ff9d3c', geo: new THREE.RingGeometry(0.3, 0.52, 24).rotateX(-Math.PI / 2) },
    at: { color: '#5fe3ff', geo: new THREE.RingGeometry(0.4, 0.98, 3, 1, Math.PI / 6).rotateX(-Math.PI / 2) },
    sniper: { color: '#e07bff', geo: mergeGeometries([0, 1, 2, 3].map((i) => new THREE.PlaneGeometry(0.34, 0.8).translate(0, 0.8, 0).rotateZ(i * Math.PI / 2))).rotateX(-Math.PI / 2) },
  };
  for (const k in ROLE_MARK) ROLE_MARK[k].mat = new THREE.MeshBasicMaterial({ color: ROLE_MARK[k].color, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false });
  const M = {};
  for (const [k, t] of Object.entries(TEAMS)) M[k] = { accentHex: t.accent, tex: new Map() };
  // markørbilleder laves efterhånden, som der bliver brug for dem (rolle, valgt, gruppetal)
  function markerFor(u) {
    const m = M[u.team], key = u.role + (u.selected ? 's' : 'n') + u.group;
    let t = m.tex.get(key);
    if (!t) { t = markerTexture(m.accentHex, u.selected, u.role, u.group); m.tex.set(key, t); }
    return t;
  }
  const coneGeo = new THREE.CircleGeometry(1, 20, -Math.PI / 2 - FOV_FRONT, FOV_FRONT * 2).rotateX(-Math.PI / 2);
  const coneMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.06, depthWrite: false, toneMapped: false });
  const suppGeo = new THREE.RingGeometry(0.98, 1.14, 28).rotateX(-Math.PI / 2);
  // morterrøret: et skråt rør på en fodplade med to ben, stillet op en meter foran skytten
  const tubeGeo = mergeGeometries([
    new THREE.CylinderGeometry(0.1, 0.1, 1.5, 8).rotateX(0.5).translate(0, 0.66, 1.25),
    new THREE.BoxGeometry(0.55, 0.06, 0.55).translate(0, 0.03, 0.9),
    new THREE.CylinderGeometry(0.03, 0.03, 1.0, 5).rotateZ(0.45).rotateX(-0.25).translate(0.22, 0.45, 1.7),
    new THREE.CylinderGeometry(0.03, 0.03, 1.0, 5).rotateZ(-0.45).rotateX(-0.25).translate(-0.22, 0.45, 1.7),
  ]);
  const tubeMat = new THREE.MeshStandardMaterial({ color: '#2f3530', roughness: 0.7, metalness: 0.3 });
  let makeRig = null;
  const propMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 });

  function makeSoldier(team, x, z, face, role = 'rifle', at = 0) {
    const m = M[team];
    const g = new THREE.Group();
    const body = new THREE.Group();
    body.scale.setScalar(SCALE);
    body.rotation.order = 'YXZ';
    g.add(body);

    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: m.accentHex, transparent: true, opacity: 0.7, depthWrite: false }));
    ring.position.y = 0.12;
    ring.renderOrder = 2;
    g.add(ring);
    const rm = ROLE_MARK[at ? 'at' : role];
    if (rm) {
      const mark = new THREE.Mesh(rm.geo, rm.mat);
      mark.position.y = 0.02;
      mark.renderOrder = 3;
      ring.add(mark);      // følger ringen: større når soldaten er valgt, væk når han falder
    }
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: null, sizeAttenuation: false, depthTest: false, transparent: true, opacity: 0 }));
    marker.scale.setScalar(0.017);
    marker.position.y = 3.2;
    marker.renderOrder = 20;
    g.add(marker);

    // gul ring = under beskydning, orange = nedkæmpet
    const suppRing = new THREE.Mesh(suppGeo, new THREE.MeshBasicMaterial({ color: '#ffd23d', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    suppRing.position.y = 0.14;
    suppRing.renderOrder = 3;
    suppRing.visible = false;
    g.add(suppRing);

    // synsfeltet vises som en svag vifte på jorden, når soldaten er valgt
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.scale.setScalar(32);
    cone.position.y = 0.1;
    cone.renderOrder = 1;
    cone.visible = false;
    g.add(cone);

    let tube = null;
    if (role === 'mortar') {
      tube = new THREE.Mesh(tubeGeo, tubeMat);
      tube.castShadow = true;
      tube.visible = false;
      g.add(tube);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    const u = {
      shock: 0, broken: false, dirA: 0, tA: -99, dirB: 0, tB: -99, threatDir: 0, threatT: -99, baseFace: face, sweep: rand() * 6,
      group: 0, queue: [], dest: null, ghost: null, ghostT: -99, heardT: -99, cone,
      mcool: 0, ammo: role === 'mortar' ? MORTAR.ammo : 0, mission: null, tube: null,
      frags: LOADOUT[role][0], smokes: LOADOUT[role][1], grenT: -99, grenIn: -99,
      at, hasAT: at > 0, atCool: 0, vtarget: null, riding: null, board: null, launcher: null,
      role, w: ROLES[role], supp: 0, lastIncoming: -99, alertT: -99, firedT: -99, hold: false, burst: 0, still: 9, spotted: false, posture: 0, suppRing,
      team, g, body, rig: null, ring, marker, x, z, face, faceTo: face, path: null, pi: 0, speed: ROLES[role].speed,
      hp: HP, surpriseT: -99, alive: true, fall: 0, selected: false, cool: rand() * 1.5, scan: rand() * 0.3, target: null, moving: false,
      stance: 0, anim: { phase: rand() * 6, move: 0, aim: 0, kick: 0, kneel: 0, prone: 0, flinch: 0, throw: 0 },
    };
    body.rotation.y = face;
    u.tube = tube;
    marker.material.map = markerFor(u);
    units.push(u);
    return u;
  }

  // Sætter Blender-modellen på alle soldater, når den er indlæst
  function setModel(fn) {
    makeRig = fn;
    for (const u of units) {
      u.rig = makeRig(u.team, u.role);
      u.body.add(u.rig.root);
      if (u.hasAT) {
        u.launcher = new THREE.Mesh(world.props.at_launcher, propMat);
        u.launcher.castShadow = true;
        u.launcher.position.set(0.06, 0.2, -0.2); u.launcher.rotation.set(Math.PI / 2, 0, 0.55);
        u.launcher.visible = u.at > 0;
        u.rig.n.torso.add(u.launcher);
      }
      if (!u.alive) u.rig.root.traverse((o) => { if (o.isMesh) o.material = deadMaterial(o.material); });
      poseRig(u.rig, u.anim);
    }
  }

  // Startpositioner: spilleren på en vej ved Brøndbyvester Kirke, tre fjendegrupper i nærheden
  // og flere spredt ud over resten af kommunen
  const KINDS = new Set(['residential', 'tertiary', 'unclassified']);
  const verts = [];
  for (const r of data.roads) if (KINDS.has(r.k) && !r.tn && !r.br) for (let i = 0; i < r.p.length; i += 2) {
    const x = r.p[i], z = r.p[i + 1];
    if (map.activeAt(x, z) && !nav.isBlocked(x, z)) verts.push([x, z]);
  }
  // Kommunen er aflang fra nord til syd: du starter i den ene ende, fjenden i den anden
  let zN = Infinity, zS = -Infinity;
  for (const p of data.boundary) for (let i = 1; i < p.length; i += 2) { if (p[i] < zN) zN = p[i]; if (p[i] > zS) zS = p[i]; }
  const baseAt = (t) => {
    const z = zN + (zS - zN) * t;
    const band = verts.filter((v) => Math.abs(v[1] - z) < 250 && map.inKommune(v[0], v[1]));
    if (!band.length) return verts[0];
    const mx = band.reduce((a, v) => a + v[0], 0) / band.length;
    return band.reduce((a, v) => (Math.hypot(v[0] - mx, v[1] - z) < Math.hypot(a[0] - mx, a[1] - z) ? v : a));
  };
  const north = counts.side !== 'syd';
  const start = baseAt(north ? 0.15 : 0.85), enemyBase = baseAt(north ? 0.85 : 0.15);
  const attack = counts.mode !== 'forsvar';
  // fjenderne står i grupper á 4; antallet af grupper følger det valgte antal fjender
  const squads = Math.min(Math.ceil(counts.enemy / 4), 125);
  const spots = [];
  for (let i = verts.length - 1; i > 0; i--) { const j = (rand() * (i + 1)) | 0; [verts[i], verts[j]] = [verts[j], verts[i]]; }
  // angriber fjenden, samles grupperne omkring deres udgangspunkt; forsvarer den, spredes de over dens halvdel af kommunen
  const midZ = (start[1] + enemyBase[1]) / 2, sgn = Math.sign(enemyBase[1] - start[1]);
  const cand = (attack
    ? verts.filter((v) => Math.hypot(v[0] - enemyBase[0], v[1] - enemyBase[1]) < 700)
    : verts.filter((v) => (v[1] - midZ) * sgn > 0)).filter((v) => map.inKommune(v[0], v[1]));
  for (let gap = attack ? 160 : 900; spots.length < squads && gap >= 20; gap *= 0.75) for (const v of cand) {
    if (spots.length >= squads) break;
    if (spots.some((s) => Math.hypot(s[0] - v[0], s[1] - v[1]) < gap)) continue;
    spots.push(v);
  }
  if (!spots.length) spots.push(enemyBase);
  const enemySquads = [];
  const squad = (team, c, roles, cols, face, hasAT = () => false) => {
    if (team === 'enemy') enemySquads.push({ members: [], marching: false, goal: null, quietT: -99, side: ((enemySquads.length % 9) - 4) * 35 });
    const rows = Math.ceil(roles.length / cols);
    roles.forEach((role, i) => {
      const col = i % cols, row = (i / cols) | 0;
      const [x, z] = nav.nearestFree(c[0] + (col - (cols - 1) / 2) * 2.6, c[1] + (row - (rows - 1) / 2) * 2.6);
      const u = makeSoldier(team, x, z, face + (team === 'enemy' ? [-0.8, 0.8, 0, 0][i % 4] : 0), role, hasAT(i) ? AT.rockets : 0);
      if (team === 'enemy') enemySquads[enemySquads.length - 1].members.push(u);
    });
  };
  // dit kompagni: 100 mand, samme fordeling som før (2/3 riffel, 1/6 maskingevær, 1/6 finskytte)
  const playerRoles = Array.from({ length: counts.player }, (_, i) => (i % 12 === 3 ? 'mortar' : i % 6 === 4 ? 'mg' : i % 6 === 5 ? 'sniper' : 'rifle'));
  squad('player', start, playerRoles, 10, Math.atan2(enemyBase[0] - start[0], enemyBase[1] - start[1]), (i) => i % 12 === 0);      // hver 12. bærer panserværn
  // fordel fjenderne ligeligt på grupperne (er der ikke plads til alle grupper, bliver de enkelte grupper større)
  spots.forEach((s, i) => {
    const size = Math.floor(counts.enemy / spots.length) + (i < counts.enemy % spots.length ? 1 : 0);
    const base = i % 5 === 4 ? ['rifle', 'rifle', 'mortar', 'mg'] : i % 3 === 2 ? ['rifle', 'rifle', 'sniper', 'mg'] : ['rifle', 'rifle', 'rifle', 'mg'];
    squad('enemy', s, Array.from({ length: size }, (_, k) => base[k % 4]), 2, Math.atan2(start[0] - s[0], start[1] - s[1]), (k) => k === 0 && i % 3 === 0);
  });

  // Effekter
  const glow = glowTexture();
  const tracers = [], puffs = [];
  const tracerGeo = new THREE.BoxGeometry(0.09, 0.09, 1);
  const tracerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe7a0').multiplyScalar(3.2), toneMapped: false });
  function tracer(ax, ay, az, bx, by, bz) {
    let t = tracers.find((t) => !t.mesh.visible);
    if (!t) { if (tracers.length > 60) return; t = { mesh: new THREE.Mesh(tracerGeo, tracerMat) }; scene.add(t.mesh); tracers.push(t); }
    t.a = new THREE.Vector3(ax, ay, az); t.b = new THREE.Vector3(bx, by, bz);
    t.len = t.a.distanceTo(t.b); t.d = 0;
    t.mesh.visible = true;
    t.mesh.scale.set(1, 1, Math.min(7, t.len));
    t.mesh.position.copy(t.a);
    t.mesh.lookAt(t.b);
  }
  function puff(x, y, z, color, size, life, additive) {
    let p = puffs.find((p) => !p.s.visible && p.additive === additive);
    if (!p) {
      if (puffs.length > 80) return;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: !additive }));
      scene.add(s);
      p = { s, additive };
      puffs.push(p);
    }
    p.s.material.color.set(color);
    if (additive) p.s.material.color.multiplyScalar(2.6);      // lysglimt gløder
    p.s.position.set(x, y, z);
    p.s.visible = true;
    p.t = 0; p.life = life; p.size = size;
  }

  // Markering af flyttemål
  const ping = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#8dffb0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  ping.position.y = 0.15; ping.renderOrder = 3;
  scene.add(ping);
  let pingT = 1;

  const state = { combat: true, fog: true, fires: 0, breaks: 0, rallies: 0, heard: 0, ghosts: 0 };
  let spotTimer = 0, now = 0;
  // Røgskyer: { x, z, t, r }. En sigtelinje, der går gennem en sky, er spærret (undtagen på helt klos hold).
  const smokes = [];
  function smoked(ax, az, bx, bz) {
    if (!smokes.length) return false;
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    if (l2 < 49) return false;
    for (const s of smokes) {
      if (s.r < 1.5) continue;
      const t = clamp(((s.x - ax) * dx + (s.z - az) * dz) / l2, 0, 1), ex = ax + dx * t - s.x, ez = az + dz * t - s.z;
      if (ex * ex + ez * ez < s.r * s.r) return true;
    }
    return false;
  }
  const sees = (ax, az, bx, bz) => nav.los(ax, az, bx, bz) && !smoked(ax, az, bx, bz);
  const cam = { x: 0, z: 0, d: 300 };      // hvor kameraet kigger; effekter langt derfra springes over
  const nearCam = (x, z) => { const r = Math.max(380, cam.d * 1.7); return Math.abs(x - cam.x) < r && Math.abs(z - cam.z) < r; };
  const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

  // "Sidst set her": et mærke, hvor en fjende forsvandt ud af syne
  const ghostTex = ghostTexture(), soundTex = soundTexture();
  function setGhost(e, on) {
    if (!on) { if (e.ghost) e.ghost.visible = false; return; }
    if (!e.ghost) {
      e.ghost = new THREE.Sprite(new THREE.SpriteMaterial({ map: ghostTex, sizeAttenuation: false, depthTest: false, transparent: true }));
      e.ghost.scale.setScalar(0.03);
      e.ghost.renderOrder = 19;
      scene.add(e.ghost);
    }
    e.ghost.position.set(e.x, 2, e.z);
    e.ghost.visible = true;
    e.ghostT = now;
    state.ghosts++;
  }
  // "Skud hørt herfra": en ring der breder sig omtrent dér, hvor lyden kom fra
  const sounds = [];
  function heard(x, z) {
    let p = sounds.find((p) => !p.s.visible);
    if (!p) {
      if (sounds.length > 24) return;
      p = { s: new THREE.Sprite(new THREE.SpriteMaterial({ map: soundTex, sizeAttenuation: false, depthTest: false, transparent: true })) };
      p.s.renderOrder = 19;
      scene.add(p.s);
      sounds.push(p);
    }
    p.s.position.set(x, 2, z);
    p.s.visible = true;
    p.t = 0;
  }
  function hearShot(u) {
    if (u.team !== 'enemy' || u.spotted || !state.fog || now - u.heardT < 2.5) return;
    let bd = HEAR_PLAYER * u.w.loud;
    for (const o of units) if (o.alive && o.team === 'player') bd = Math.min(bd, Math.hypot(o.x - u.x, o.z - u.z));
    if (bd >= HEAR_PLAYER * u.w.loud) return;
    u.heardT = now;
    state.heard++;
    const err = bd * 0.12;      // jo længere væk, jo mere usikker er retningen
    heard(u.x + (rand() - 0.5) * 2 * err, u.z + (rand() - 0.5) * 2 * err);
  }

  // Hvor let er en soldat at få øje på? Stillestående og lavt er svært; den der skyder afslører sig.
  function conceal(e) {
    let c = e.moving ? (e.posture === 2 ? 0.5 : 1) : CONCEAL[e.posture];
    c *= e.w.stealth;
    if (e.in) c *= 0.6;      // i et vindue er der mindre at se
    if (now - e.firedT < 3) c = Math.max(c, e.w.loud);
    return c;
  }
  // Dækning for målet e set fra skytten u: 0 ingen, 1 hæk, 2 hård (bil eller hushjørne). Gælder kun fra den side.
  function coverOf(e, u) {
    let c = world ? world.coverToward(e.x, e.z, u.x, u.z) : 0;
    if (c < 2) {
      const dx = u.x - e.x, dz = u.z - e.z, l = Math.hypot(dx, dz) || 1, nx = dx / l, nz = dz / l;
      // står målet tæt op ad et hushjørne, dækker muren en del af kroppen
      for (const s of [-0.8, 0.8]) {
        const px = e.x - nz * s, pz = e.z + nx * s;
        if (nav.rayHit(px, pz, px + nx * 4, pz + nz * 4, 0, 0) < 1) { c = 2; break; }
      }
    }
    return c;
  }
  function suppress(e, amount, from, cv = 0) {
    if (now - e.alertT > 6) e.surpriseT = now;      // første kontakt i lang tid: overrasket
    e.supp = Math.min(1, e.supp + amount);
    e.lastIncoming = now;
    e.alertT = now;
    // hvorfra kommer ilden? To forskellige retninger inden for få sekunder er krydsild.
    const a = Math.atan2(from.x - e.x, from.z - e.z);
    if (now - e.tA > 4 || Math.abs(angDiff(e.dirA, a)) < CROSS) { e.dirA = a; e.tA = now; }
    else { e.dirB = a; e.tB = now; }
    const cross = now - e.tA < 4 && now - e.tB < 4 && Math.abs(angDiff(e.dirA, e.dirB)) > CROSS;
    const off = Math.abs(angDiff(e.face, a));
    const flank = off > FOV_SIDE ? 2 : off > FOV_FRONT ? 1.4 : 1;
    e.threatDir = a; e.threatT = now;
    addShock(e, amount * SHOCK_FIRE * flank * (cross ? 2 : 1) * (cv ? 0.6 : 1));
  }
  function addShock(e, v) {
    if (e.broken || !e.alive) return;
    e.shock += v;
    if (e.shock < 1) return;
    // moralen bryder: soldaten opgiver sine ordrer og løber væk fra ilden
    e.broken = true;
    state.breaks++;
    vacate(e);
    e.target = null; e.queue.length = 0; e.path = null; e.burst = 0;
    const away = e.threatDir + Math.PI + (rand() - 0.5), d = 55 + rand() * 25;
    const [tx, tz] = nav.nearestFree(e.x + Math.sin(away) * d, e.z + Math.cos(away) * d);
    const path = nav.findPath(e.x, e.z, tx, tz);
    if (path) { e.path = path; e.pi = 0; }
  }

  // Soldaten slipper, hvad han er bundet til: hus, vogn, ildopgave
  function release(u) { if (u.riding) veh.leave(u, u.riding.riders.indexOf(u)); u.board = null; vacate(u); u.mission = null; }
  function setSelected(u, on) {
    if (u.isVehicle) return veh.setSelected(u, on);
    if (u.selected === on) return;
    u.selected = on;
    u.ring.material.color.set(on ? '#ffffff' : M[u.team].accentHex);
    u.ring.material.opacity = on ? 0.95 : 0.7;
    u.ring.scale.setScalar(on ? 1.25 : 1);
    u.marker.material.map = markerFor(u);
    u.marker.scale.setScalar(on ? 0.021 : 0.017);
    u.cone.visible = on && u.alive;
    if (u.in) showDecal(u);
  }
  function setGroup(list, n) {
    for (const u of list) { u.group = n; u.marker.material.map = markerFor(u); }
  }
  // Vend front mod et punkt
  function face(list, x, z) {
    for (const u of list) if (u.alive && !u.broken && !u.isVehicle) { u.faceTo = u.baseFace = Math.atan2(x - u.x, z - u.z); u.threatT = -99; }
  }

  function order(list, x, z, queue = false, silent = false) {
    list = list.filter((u) => u.alive && !u.broken);
    // vogne kører selv; soldater om bord bliver siddende, hvis deres vogn er med i ordren, og stiger ellers ud
    const vs = list.filter((u) => u.isVehicle), drove = vs.length ? veh.order(vs, x, z, queue) : 0;
    list = list.filter((u) => !u.isVehicle && !(u.riding && vs.includes(u.riding)));
    if (!list.length) { if (drove && !silent) { ping.position.x = x; ping.position.z = z; pingT = 0; } return drove; }
    for (const u of list) { release(u); }      // en ny ordre sender soldaten ud af huset (eller vognen) og afbryder en ildopgave
    // en ordre i kø regnes fra dér, hvor soldaten ender efter sine nuværende ordrer
    const busy = (u) => queue && u.dest && (u.path || u.queue.length);
    const at = (u) => (busy(u) ? u.dest : [u.x, u.z]);
    let cx = 0, cz = 0;
    for (const u of list) { const p = at(u); cx += p[0]; cz += p[1]; }
    cx /= list.length; cz /= list.length;
    let dx = x - cx, dz = z - cz;
    const d = Math.hypot(dx, dz) || 1;
    dx /= d; dz /= d;
    const px = -dz, pz = dx;
    const cols = Math.ceil(Math.sqrt(list.length * 1.5));
    // forreste soldater får forreste række, og hver række fordeles fra side til side
    const sorted = [...list].sort((a, b) => (at(b)[0] * dx + at(b)[1] * dz) - (at(a)[0] * dx + at(a)[1] * dz));
    let moved = 0;
    const routes = new Map();     // ruter på vejnettet deles af hele gruppen
    for (let r = 0; r * cols < sorted.length; r++) {
      const row = sorted.slice(r * cols, (r + 1) * cols).sort((a, b) => (at(a)[0] * px + at(a)[1] * pz) - (at(b)[0] * px + at(b)[1] * pz));
      row.forEach((u, i) => {
        const side = (i - (row.length - 1) / 2) * 2.7, back = r * 2.7;
        const [tx, tz] = nav.nearestFree(x + px * side - dx * back, z + pz * side - dz * back);
        if (busy(u)) { u.queue.push([tx, tz, side * 0.7]); u.dest = [tx, tz]; moved++; return; }
        const path = nav.findPath(u.x, u.z, tx, tz, { cache: routes, lane: side * 0.7 });
        if (path) { u.path = path; u.pi = 0; u.queue.length = 0; u.dest = [tx, tz]; moved++; }
      });
    }
    if (!silent) { ping.position.x = x; ping.position.z = z; pingT = 0; }
    return moved + drove;
  }

  // ---------- Bygninger kan besættes ----------
  // Soldater står ved vinduerne i stueetagen. De ser og skyder ud gennem deres eget vindue og har hård dækning af muren.
  const HC = 48, houseCells = new Map();
  const hkey = (ix, iz) => (ix + 512) * 4096 + iz + 512;
  for (const b of world.buildings) {
    if (!b.o.windows) continue;
    const bb = polyBounds(b.p);
    for (let iz = Math.floor(bb.z0 / HC); iz <= Math.floor(bb.z1 / HC); iz++) for (let ix = Math.floor(bb.x0 / HC); ix <= Math.floor(bb.x1 / HC); ix++) {
      const k = hkey(ix, iz);
      let arr = houseCells.get(k);
      if (!arr) houseCells.set(k, (arr = []));
      arr.push(b);
    }
  }
  const topOf = (b) => (b.ruin ? b.o.wallH * 0.6 : b.o.wallH + (b.o.gabled ? b.o.roofH : 0));   // en ruin har intet tag
  function buildingAt(x, z, y) {
    const arr = houseCells.get(hkey(Math.floor(x / HC), Math.floor(z / HC)));
    if (arr) for (const b of arr) if (y <= topOf(b) && pointInPoly(b.p, x, z)) return b;
    return null;
  }
  // Hvilket hus peger musen på? Strålen følges ned fra oven, så et klik på tag eller væg rammer huset.
  function pickBuilding(o, d) {
    if (d.y > -1e-3) return null;
    for (let y = 60; y >= 0.5; y -= 0.5) {
      const t = (y - o.y) / d.y;
      if (t < 0) continue;
      const x = o.x + d.x * t, z = o.z + d.z * t, b = buildingAt(x, z, y);
      if (b) return { b, x, z };
    }
    return null;
  }
  const slotsOf = (b) => b.slots || (b.slots = windowSlots(b));
  const doorOf = (s) => nav.nearestFree(s.wx + s.nx * 1.6, s.wz + s.nz * 1.6);

  // Soldaten i vinduet: et lille billede uden på ruden
  const decalGeo = new THREE.PlaneGeometry(1, 1), decalTex = new Map();
  function decalTexture(team, role, sel) {
    const key = team + role + (sel ? 1 : 0);
    let t = decalTex.get(key);
    if (t) return t;
    const c = document.createElement('canvas');
    c.width = 64; c.height = 72;
    const x = c.getContext('2d'), P = PALETTES[team];
    x.fillStyle = '#12171c'; x.fillRect(0, 0, 64, 72);
    x.fillStyle = P.Uniform;
    x.beginPath(); x.moveTo(8, 72); x.quadraticCurveTo(10, 48, 32, 46); x.quadraticCurveTo(54, 48, 56, 72); x.fill();     // skuldre
    x.fillStyle = '#c9a17e'; x.beginPath(); x.arc(32, 34, 10, 0, 7); x.fill();                                           // ansigt
    x.fillStyle = P.Helmet; x.beginPath(); x.arc(32, 31, 13, Math.PI, 0); x.fill(); x.fillRect(17, 30, 30, 4);            // hjelm
    x.strokeStyle = '#0c0f12'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, 58); x.lineTo(60, 44); x.stroke();   // våben
    if (ROLE_MARK[role]) { x.fillStyle = ROLE_MARK[role].color; x.fillRect(0, 60, 64, 12); }
    x.strokeStyle = sel ? '#ffffff' : P.Accent; x.lineWidth = sel ? 9 : 7; x.strokeRect(0, 0, 64, 72);
    t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    decalTex.set(key, t);
    return t;
  }
  function showDecal(u) {
    const s = u.in;
    if (!u.decal) { u.decal = new THREE.Mesh(decalGeo, new THREE.MeshBasicMaterial({ toneMapped: false })); scene.add(u.decal); }
    u.decal.material.map = decalTexture(u.team, u.role, u.selected);
    u.decal.position.set(s.wx + s.nx * 0.07, s.y, s.wz + s.nz * 0.07);
    u.decal.rotation.y = Math.atan2(s.nx, s.nz);
    u.decal.scale.set(s.w * 1.12, s.h * 1.12, 1);
    u.decal.visible = true;
  }

  // Mærke over taget (antal og tunge våben) og en farvet kant om husets fod
  const outlineMat = new THREE.MeshBasicMaterial({ color: TEAMS.player.accent, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  function badgeTexture(n, mg, sn) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const x = c.getContext('2d');
    const w = 92 + (mg ? 52 : 0) + (sn ? 52 : 0), x0 = (256 - w) / 2;
    x.fillStyle = 'rgba(16,21,26,0.94)'; x.strokeStyle = TEAMS.player.accent; x.lineWidth = 4;
    x.beginPath(); x.roundRect(x0 + 2, 6, w - 4, 52, 26); x.fill(); x.stroke();
    let cx = x0 + 30;
    x.fillStyle = TEAMS.player.accent;
    x.beginPath(); x.arc(cx, 27, 9, Math.PI, 0); x.fill(); x.fillRect(cx - 11, 26, 22, 3);
    x.beginPath(); x.arc(cx, 33, 6, 0, Math.PI); x.fill();
    x.beginPath(); x.moveTo(cx - 13, 49); x.quadraticCurveTo(cx - 12, 40, cx, 41); x.quadraticCurveTo(cx + 12, 40, cx + 13, 49); x.fill();
    x.fillStyle = '#ffffff'; x.font = 'bold 28px Segoe UI, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
    x.fillText(String(n), cx + 18, 33);
    cx = x0 + 104;
    x.font = 'bold 20px Segoe UI, sans-serif';
    if (mg) {
      x.strokeStyle = ROLE_MARK.mg.color; x.lineWidth = 6; x.setLineDash([11, 6]); x.beginPath(); x.arc(cx, 32, 10, 0, 7); x.stroke(); x.setLineDash([]);
      x.fillText(String(mg), cx + 17, 33); cx += 52;
    }
    if (sn) {
      x.strokeStyle = ROLE_MARK.sniper.color; x.lineWidth = 5; x.beginPath();
      for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { x.moveTo(cx + ax * 4, 32 + ay * 4); x.lineTo(cx + ax * 13, 32 + ay * 13); }
      x.stroke(); x.fillText(String(sn), cx + 17, 33);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  // en bred stribe på jorden hele vejen rundt om husets fod
  function footRibbon(b) {
    const pos = [], p = b.p, n = p.length, W = 0.7;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const ex = (dx / len) * W, ez = (dz / len) * W, nx = (dz / len) * W, nz = (-dx / len) * W;
      const a = [p[i] - ex, p[i + 1] - ez], c = [p[j] + ex, p[j + 1] + ez];
      pos.push(a[0], 0.14, a[1], c[0], 0.14, c[1], c[0] + nx, 0.14, c[1] + nz, a[0], 0.14, a[1], c[0] + nx, 0.14, c[1] + nz, a[0] + nx, 0.14, a[1] + nz);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }
  const marked = [];      // huse der har eller har haft soldater
  function refreshHouse(b) {
    const inside = units.filter((u) => u.alive && u.inB === b);
    if (!b.mark) {
      if (!inside.length) return;
      const g = footRibbon(b);
      const outline = new THREE.Mesh(g, outlineMat);
      outline.renderOrder = 2;
      const badge = new THREE.Sprite(new THREE.SpriteMaterial({ sizeAttenuation: false, depthTest: false, transparent: true }));
      badge.scale.set(0.13, 0.0325, 1);
      badge.position.set(b.box.cx, topOf(b) + 3, b.box.cz);
      badge.renderOrder = 21;
      scene.add(outline, badge);
      b.mark = { outline, badge, key: '' };
      marked.push(b);
    }
    b.mark.outline.visible = b.mark.badge.visible = inside.length > 0;
    if (!inside.length) return;
    const mg = inside.filter((u) => u.role === 'mg').length, sn = inside.filter((u) => u.role === 'sniper').length;
    const key = inside.length + '/' + mg + '/' + sn;
    if (key === b.mark.key) return;
    b.mark.key = key;
    if (b.mark.badge.material.map) b.mark.badge.material.map.dispose();
    b.mark.badge.material.map = badgeTexture(inside.length, mg, sn);
    b.mark.badge.material.needsUpdate = true;
  }
  function enterNow(u) {
    const { b, slot } = u.enter;
    u.enter = null; u.in = slot; u.inB = b;
    u.x = slot.x; u.z = slot.z; u.path = null;
    u.face = u.faceTo = u.baseFace = Math.atan2(slot.nx, slot.nz);
    u.body.visible = false; u.ring.visible = false;
    showDecal(u);
    refreshHouse(b);
  }
  // Forlader huset (eller opgiver at gå derhen). dead: soldaten faldt på sin plads.
  function vacate(u, dead = false) {
    if (u.enter) { u.enter.slot.taken = null; u.enter = null; }
    if (!u.in) return;
    const s = u.in, b = u.inB;
    s.taken = null; u.in = null; u.inB = null;
    if (u.decal) u.decal.visible = false;
    u.body.visible = true;
    if (!dead) { u.ring.visible = true; [u.x, u.z] = doorOf(s); }
    refreshHouse(b);
  }
  // Sender soldater ind i et hus. De får vinduerne nærmest det sted, der blev klikket på.
  function garrison(list, b, hx, hz) {
    list = list.filter((u) => u.alive && !u.broken && u.team === 'player' && !u.isVehicle);
    if (b.fire || b.burnt) return { sent: 0, left: list.length, slots: 0, fire: !!b.fire, burnt: !!b.burnt };
    const need = list.filter((u) => u.inB !== b && !(u.enter && u.enter.b === b));
    const free = slotsOf(b).filter((s) => !s.taken).sort((a, c) => Math.hypot(a.wx - hx, a.wz - hz) - Math.hypot(c.wx - hx, c.wz - hz));
    let sent = 0;
    for (const u of need) {
      const s = free[sent];
      if (!s) break;
      release(u);
      const [dx, dz] = doorOf(s);
      const path = nav.findPath(u.x, u.z, dx, dz);
      if (!path && Math.hypot(u.x - dx, u.z - dz) > 4) { free.splice(sent, 1); continue; }
      s.taken = u; u.enter = { b, slot: s }; u.queue.length = 0; u.dest = [dx, dz];
      if (path) { u.path = path; u.pi = 0; } else enterNow(u);
      sent++;
    }
    return { sent, left: need.length - sent, slots: slotsOf(b).length };
  }

  // ---------- Morterer, eksplosioner og brand ----------
  const shells = [], burning = [], burnt = [];
  const addCrater = createCraters(scene);
  const marks = createMarks(scene);
  const sootMat = new THREE.MeshBasicMaterial({ color: '#0d0c0b', transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
  // sigtemærker: cirklen granaterne lander i, og en ring der viser morterernes rækkevidde
  const aimMat = new THREE.MeshBasicMaterial({ color: '#ff9d3c', transparent: true, opacity: 0.85, depthWrite: false, depthTest: false, toneMapped: false });
  const aimFill = new THREE.MeshBasicMaterial({ color: '#ff9d3c', transparent: true, opacity: 0.16, depthWrite: false, depthTest: false, toneMapped: false });
  const aimRing = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 48).rotateX(-Math.PI / 2), aimMat);
  const aimDisc = new THREE.Mesh(new THREE.CircleGeometry(0.93, 48).rotateX(-Math.PI / 2), aimFill);
  const rangeRing = new THREE.Mesh(new THREE.RingGeometry(0.992, 1, 96).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff9d3c', transparent: true, opacity: 0.45, depthWrite: false, depthTest: false, toneMapped: false }));
  for (const m of [aimRing, aimDisc, rangeRing]) { m.position.y = 0.3; m.renderOrder = 18; m.visible = false; scene.add(m); }
  const spreadAt = (d) => 5 + 0.03 * d;
  const mortarsOf = (list) => list.filter((u) => u.alive && !u.broken && u.role === 'mortar' && !u.riding);
  // Viser sigtet for de valgte morterer (eller for et kast: mode = 'frag' / 'smoke'). Uden x skjules det.
  function aim(list, x, z, mode = 'mortar') {
    if (mode !== 'mortar' && x !== undefined && x !== null) {
      const smoke = mode === 'smoke', ok = throwers(list, x, z, mode).length > 0, r = smoke ? SMOKESCREEN.r : GRENADE.blast;
      aimRing.visible = aimDisc.visible = true; rangeRing.visible = false;
      aimRing.position.set(x, 0.3, z); aimDisc.position.set(x, 0.3, z);
      aimRing.scale.setScalar(r); aimDisc.scale.setScalar(r);
      aimMat.color.set(ok ? (smoke ? '#dfe7ea' : '#ff9d3c') : '#ff4d3d'); aimFill.color.copy(aimMat.color);
      return;
    }
    const ms = x === undefined || x === null ? [] : mortarsOf(list);
    aimRing.visible = aimDisc.visible = rangeRing.visible = ms.length > 0;
    if (!ms.length) return;
    let cx = 0, cz = 0, ok = false;
    for (const u of ms) { cx += u.x; cz += u.z; const d = Math.hypot(u.x - x, u.z - z); if (d >= MORTAR.min && d <= MORTAR.max && !u.in && u.ammo > 0) ok = true; }
    cx /= ms.length; cz /= ms.length;
    const r = spreadAt(Math.hypot(cx - x, cz - z)) + MORTAR.blast * 0.5;
    aimRing.position.set(x, 0.3, z); aimDisc.position.set(x, 0.3, z);
    aimRing.scale.setScalar(r); aimDisc.scale.setScalar(r);
    aimMat.color.set(ok ? '#ff9d3c' : '#ff4d3d'); aimFill.color.set(ok ? '#ff9d3c' : '#ff4d3d');
    rangeRing.position.set(cx, 0.3, cz); rangeRing.scale.setScalar(MORTAR.max);
  }
  // Ildopgave: hver morter i listen skyder en salve mod punktet
  function fireMission(list, x, z) {
    const r = { firing: 0, far: 0, near: 0, empty: 0, housed: 0 };
    for (const u of mortarsOf(list)) {
      const d = Math.hypot(u.x - x, u.z - z);
      if (u.in) r.housed++;
      else if (u.ammo <= 0) r.empty++;
      else if (d > MORTAR.max) r.far++;
      else if (d < MORTAR.min) r.near++;
      else { u.mission = { x, z, left: MORTAR.salvo }; u.path = null; u.queue.length = 0; r.firing++; }
    }
    return r;
  }
  function launch(u, ms) {
    const d = Math.hypot(ms.x - u.x, ms.z - u.z), r = spreadAt(d) * Math.sqrt(rand()), a = rand() * Math.PI * 2;
    shells.push({ x: ms.x + Math.sin(a) * r, z: ms.z + Math.cos(a) * r, t: 2.5 + d / 100, warned: false });
    u.ammo--; ms.left--;
    u.mcool = MORTAR.reload * (u.team === 'enemy' ? 2 : 1);
    u.firedT = now;
    hearShot(u);
    snd('thump', u.x, u.z);
    const dx = (ms.x - u.x) / (d || 1), dz = (ms.z - u.z) / (d || 1);
    puff(u.x + dx * 1.6, 2.2, u.z + dz * 1.6, '#ffd98a', 4.5, 0.12, true);
    puff(u.x + dx * 1.6, 2.4, u.z + dz * 1.6, '#b9b3a6', 3.5, 0.9, false);
    tracer(u.x + dx * 1.6, 2.2, u.z + dz * 1.6, u.x + dx * 7, 16, u.z + dz * 7);
  }
  // ---------- Eksplosioner ----------
  // Trykbølge på jorden og et kort lysglimt, der kaster lys på huse og træer
  const waves = [], flashes = [0, 1].map(() => { const l = new THREE.PointLight('#ffb264', 0, 70, 2); l.userData.t = 1; scene.add(l); return l; });
  const waveGeo = new THREE.RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2);
  function blastFx(x, y, z, pw, roof) {
    puff(x, y + 1, z, '#ffd27a', 17 * pw, 0.3, true);
    if (!nearCam(x, z)) return;
    const l = flashes.reduce((a, c) => (c.userData.t > a.userData.t ? c : a));
    l.position.set(x, y + 3, z); l.userData.t = 0; l.userData.p = pw;
    let w = waves.find((w) => !w.m.visible);
    if (!w && waves.length < 8) { w = { m: new THREE.Mesh(waveGeo, new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0, depthWrite: false })) }; w.m.renderOrder = 3; scene.add(w.m); waves.push(w); }
    if (w && !roof) { w.m.visible = true; w.m.position.set(x, 0.2, z); w.t = 0; w.r = 13 * pw; }
    // ildkugle
    for (let i = 0; i < 7 * pw; i++) fire.emit(FLAME, x + (rand() - 0.5) * 3 * pw, y + rand() * 0.8, z + (rand() - 0.5) * 3 * pw, { w: (4 + rand() * 3.5) * pw, h: (5 + rand() * 5) * pw, life: 0.3 + rand() * 0.3, vy: 3 + rand() * 4 });
    // jord og støv slynges op og ud, og en mørk røgsøjle bliver hængende
    const dust = roof ? SMOKE_GREY : DUST;
    for (let i = 0; i < 12 * pw; i++) {
      const a = rand() * 6.283, sp = (2 + rand() * 7) * pw;
      fire.emit(SMOKE, x + Math.cos(a) * 1.2, y + 0.4 + rand(), z + Math.sin(a) * 1.2, { w: (2.4 + rand() * 2.6) * pw, grow: 2.6, life: 2 + rand() * 2.2, vx: Math.cos(a) * sp, vy: (4 + rand() * 9) * pw, vz: Math.sin(a) * sp, col: dust, k: 0.85 });
    }
    for (let i = 0; i < 5 * pw; i++) fire.emit(SMOKE, x + (rand() - 0.5) * 2, y + 1 + rand() * 2, z + (rand() - 0.5) * 2, { w: (3.5 + rand() * 3) * pw, grow: 2.4, life: 4 + rand() * 3, vy: 2.5 + rand() * 3, col: SMOKE_BLACK, k: 0.8 });
    // gnister og glødende stumper
    for (let i = 0; i < 18 * pw; i++) {
      const a = rand() * 6.283, sp = 4 + rand() * 13;
      fire.emit(EMBER, x, y + 0.5, z, { w: 0.2 + rand() * 0.25, life: 0.5 + rand() * 0.9, vx: Math.cos(a) * sp, vy: 5 + rand() * 12, vz: Math.sin(a) * sp, col: EMBER_COL });
    }
  }
  // Ruder inden for r meter af et brag knuses
  function breakPane(b, w) {
    if (!b.broken) b.broken = new Set();
    if (b.broken.has(w.key)) return;
    b.broken.add(w.key);
    marks.glass(w.x, w.y, w.z, w.nx, w.nz, w.w, w.h, b);
  }
  function shatter(x, z, r) {
    const seen = new Set();
    for (let iz = Math.floor((z - r) / HC); iz <= Math.floor((z + r) / HC); iz++) for (let ix = Math.floor((x - r) / HC); ix <= Math.floor((x + r) / HC); ix++) {
      for (const b of houseCells.get(hkey(ix, iz)) || []) {
        if (seen.has(b) || b.ruin) continue;
        seen.add(b);
        for (const w of windowsNear(b, x, z, r)) breakPane(b, w);
      }
    }
  }
  // Et skud slår ind i en husmur ved (x, z) i retningen (dx, dz): et hul i pudset, eller en knust rude
  function wallMark(x, z, dx, dz) {
    const b = buildingAt(x + dx * 0.4, z + dz * 0.4, 0);
    if (!b || b.ruin) return;
    const w = wallAt(b, x, z);
    if (!w || Math.hypot(w.x - x, w.z - z) > 1.2) return;
    const y = 0.35 + rand() * Math.min(b.o.wallH - 0.5, 3);
    const pane = windowAt(b, w, y);
    if (pane) breakPane(b, pane); else marks.hole(w.x, y, w.z, w.nx, w.nz, 0.3 + rand() * 0.32, b);
  }
  // o = SHELL (mortergranat) eller FRAG (håndgranat); o.inside: kastet ind ad et vindue
  function explode(x, z, o = SHELL) {
    const hb = buildingAt(x, z, 0), R = o.R, far = R * 2.5, y = hb ? (o.inside ? 1.2 : topOf(hb)) : 0.6;
    blastFx(x, y, z, o.power, !!hb && !o.inside);
    if (!hb && !nav.isBlocked(x, z)) {
      addCrater(x, z, o.crater[0] + rand() * o.crater[1], rand);
    }
    snd(o.power >= 1 ? 'boom' : 'frag', x, z);
    veh.shelled(x, z, o.power);
    for (const e of units) {
      if (!e.alive || e.riding) continue;
      const d = Math.hypot(e.x - x, e.z - z);
      if (d > far) continue;
      // mure skærmer: er granaten slået ned i et hus, rammer den dem derinde; ellers er folk i huse godt beskyttet
      const prot = e.in ? (e.inB === hb ? 1 : 0.2) : hb ? 0.3 : 1;
      if (d < R) {
        const p = (1 - d / R) * prot * (e.posture === 2 ? 0.55 : 1);
        if (rand() < p * 1.3) { e.hp -= p > 0.55 ? 3 : p > 0.25 ? 2 : 1; if (e.hp <= 0) { kill(e, false, { x, z, blast: o.power }); continue; } e.anim.flinch = 1; }
      }
      const k = prot * (1 - d / far);
      suppress(e, 0.7 * k, { x, z });
      addShock(e, 0.35 * k);
    }
    if (hb && rand() < o.fire) ignite(hb);
    // slagets spor: knuste ruder, væltede hegn og lygtepæle, afsvedne træer, og biler der bryder i brand
    shatter(x, z, R * (o.inside ? 1 : 1.7));
    if (!o.inside) for (const c of world.scar(x, z, hb ? o.scar * 0.55 : o.scar)) wrecks.push({ x: c.x, z: c.z, t: 0, e: [0, 0], seed: rand() * 9 });
    if (api.onBlast) api.onBlast(x, z, o.power);
  }
  // Huset bryder i brand: alle derinde flygter ud, og ingen kan gå ind
  function ignite(b, t0 = 0) {
    if (b.fire || b.burnt) return;
    const glowS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#ff6a1a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    glowS.position.set(b.box.cx, topOf(b) * 0.7, b.box.cz);
    scene.add(glowS);
    b.fire = { t: t0, glow: glowS, size: Math.max(8, Math.min(40, Math.max(b.box.hu, b.box.hv) * 2.2)), bb: polyBounds(b.p), emit: [0, 0, 0, 0] };
    burning.push(b);
    state.fires++;
    for (const u of units) {
      if (!u.alive) continue;
      if (u.enter && u.enter.b === b) vacate(u);
      if (u.inB !== b) continue;
      const s = u.in;
      vacate(u);
      const [fx, fz] = nav.nearestFree(u.x + s.nx * 28 + (rand() - 0.5) * 12, u.z + s.nz * 28 + (rand() - 0.5) * 12);
      const path = nav.findPath(u.x, u.z, fx, fz);
      if (path) { u.path = path; u.pi = 0; u.queue.length = 0; u.dest = [fx, fz]; }
      u.mission = null;
      addShock(u, 0.3);
    }
  }
  // Flammer, røg og gnister tegnes af fire.js. To flakkende lys kastes fra de nærmeste brande.
  const fire = createFire(scene);
  const fireLights = [0, 1].map(() => { const l = new THREE.PointLight('#ff7a2a', 0, 90, 2); scene.add(l); return l; });
  const COLLAPSE = 0.55;          // så langt inde i branden styrter taget sammen
  function inHouse(b, bb) {
    for (let i = 0; i < 5; i++) { const x = bb.x0 + rand() * (bb.x1 - bb.x0), z = bb.z0 + rand() * (bb.z1 - bb.z0); if (pointInPoly(b.p, x, z)) return [x, z]; }
    return [b.box.cx, b.box.cz];
  }
  // tagets højde over et punkt i huset
  function roofAt(b, x, z) {
    const { o, box } = b;
    if (!o.gabled) return o.wallH + (o.parapet || 0);
    const v = (x - box.cx) * box.vx + (z - box.cz) * box.vz;
    return o.wallH + o.roofH * Math.max(0, 1 - Math.abs(v) / Math.max(box.hv, 0.01));
  }
  const SMOKE_BLACK = [0.022, 0.02, 0.019], SMOKE_GREY = [0.075, 0.07, 0.066], DUST = [0.16, 0.135, 0.11], EMBER_COL = [1, 0.42, 0.08];
  // Taget styrter sammen: huset bliver til en ruin, og en sky af gnister og støv står op
  function collapse(b) {
    b.ruin = true;
    marks.clear(b);
    charBuilding(b, 1);
    world.rebuildBuilding(b);
    const f = b.fire, top = b.o.wallH;
    for (let i = 0; i < 50; i++) {
      const [x, z] = inHouse(b, f.bb);
      fire.emit(EMBER, x, top * (0.4 + rand() * 0.6), z, { w: 0.3 + rand() * 0.3, life: 1.5 + rand() * 2, vx: (rand() - 0.5) * 9, vy: 6 + rand() * 12, vz: (rand() - 0.5) * 9, col: EMBER_COL });
    }
    for (let i = 0; i < 16; i++) {
      const [x, z] = inHouse(b, f.bb), dx = x - b.box.cx, dz = z - b.box.cz, d = Math.hypot(dx, dz) || 1;
      fire.emit(SMOKE, x, 1 + rand() * 2, z, { w: 5 + rand() * 4, grow: 2.2, life: 4 + rand() * 3, vx: (dx / d) * 5, vy: 1.5 + rand() * 2, vz: (dz / d) * 5, col: DUST, k: 0.8 });
    }
    for (let i = 0; i < 18; i++) {
      const [x, z] = inHouse(b, f.bb);
      fire.emit(FLAME, x, 0.3, z, { w: 3 + rand() * 3, h: 9 + rand() * 6, life: 0.8 + rand() * 0.6, vy: 3 + rand() * 3 });
    }
  }
  function burnFx(b, dt) {
    const f = b.fire, o = b.o, k = Math.min(1, f.t / 6) * Math.min(1, (MORTAR.burn - f.t) / 10);
    const ruin = !!b.ruin, scale = Math.sqrt(Math.max(1, b.area) / 90), e = f.emit;
    const top = ruin ? o.wallH * 0.5 : topOf(b);
    // flammetunger fra tag og loft, efter sammenstyrtningen fra bunden af ruinen
    e[0] += dt * (8 + 9 * scale) * k * (ruin ? 0.8 : 1);
    while (e[0] >= 1) {
      e[0]--;
      const [x, z] = inHouse(b, f.bb);
      const y = ruin ? rand() * o.wallH * 0.35 : roofAt(b, x, z) - 0.6 - rand() * 0.8;
      const w = (3.2 + rand() * 3) * Math.min(1.6, 0.75 + scale * 0.35) * (0.55 + 0.45 * k) * (ruin ? 0.7 : 1);
      fire.emit(FLAME, x, y, z, { w, h: w * (1.5 + rand() * 0.9), life: 0.8 + rand() * 0.7, vy: 1.2 + rand() * 2 });
    }
    // flammer der slår ud af vinduerne
    const slots = slotsOf(b);
    if (!ruin && slots.length && f.t > 3) {
      e[1] += dt * slots.length * 0.9 * k;
      while (e[1] >= 1) {
        e[1]--;
        const s = slots[(rand() * slots.length) | 0];
        fire.emit(FLAME, s.wx + s.nx * 0.2, s.y - s.h * 0.45, s.wz + s.nz * 0.2, { w: s.w * (0.8 + rand() * 0.5), h: 2.6 + rand() * 1.6, life: 0.6 + rand() * 0.5, vx: s.nx * 1.2, vy: 1.6 + rand(), vz: s.nz * 1.2, drag: 1.5 });
      }
    }
    // tyk, sort røg der bliver grå, når ilden dør ud
    const late = Math.max(0, (f.t - MORTAR.burn * 0.75) / (MORTAR.burn * 0.25));
    e[2] += dt * (2.2 + 2.6 * scale) * Math.max(0.3, k);
    while (e[2] >= 1) {
      e[2]--;
      const [x, z] = inHouse(b, f.bb), w = (5 + rand() * 4) * Math.min(1.8, 0.8 + scale * 0.3);
      const c = SMOKE_BLACK.map((v, i) => v + (SMOKE_GREY[i] - v) * late);
      fire.emit(SMOKE, x, top + 1 + rand() * 2, z, { w, grow: 3.2, life: 8 + rand() * 4, vy: 4 + rand() * 3, col: c, k: 0.9 - 0.3 * late });
    }
    // gnister
    e[3] += dt * (3 + 3 * scale) * k;
    while (e[3] >= 1) {
      e[3]--;
      const [x, z] = inHouse(b, f.bb);
      fire.emit(EMBER, x, top, z, { w: 0.22 + rand() * 0.2, life: 1.5 + rand() * 2, vx: (rand() - 0.5) * 2, vy: 4 + rand() * 6, vz: (rand() - 0.5) * 2, col: EMBER_COL });
    }
  }
  // ---------- Håndgranater og røg ----------
  const wrecks = [];        // bilvrag, der brænder ud
  const flying = [];        // granater i luften eller liggende med brændende lunte
  const grenadeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 });
  const smokeRingMat = new THREE.MeshBasicMaterial({ color: '#e8eef0', transparent: true, opacity: 0.2, depthWrite: false });
  const smokeRingGeo = new THREE.RingGeometry(0.965, 1, 56).rotateX(-Math.PI / 2);
  const SMOKE_WHITE = [0.4, 0.41, 0.41];
  const friendsNear = (team, x, z, r) => units.some((o) => o.alive && o.team === team && (o.x - x) ** 2 + (o.z - z) ** 2 < r * r);
  // Hvem i listen kan kaste til (x, z)? Nærmeste først.
  function throwers(list, x, z, kind) {
    const smoke = kind === 'smoke', range = smoke ? SMOKESCREEN.range : GRENADE.range, min = smoke ? 3 : GRENADE.min;
    return list.filter((u) => u.alive && !u.broken && !u.riding && (smoke ? u.smokes : u.frags) > 0 && now - u.grenT > 1.5)
      .map((u) => [Math.hypot(u.x - x, u.z - z), u]).filter(([d]) => d >= min && d <= range).sort((a, b) => a[0] - b[0]).map(([, u]) => u);
  }
  // Soldaten kaster mod (x, z). Granaten kan ikke flyve gennem huse: den falder ned foran muren,
  // medmindre der kastes fra klos hold ind i et hus med vinduer – så ryger den ind ad vinduet.
  function toss(u, x, z, kind) {
    const d0 = Math.hypot(x - u.x, z - u.z) || 1, err = 0.5 + d0 * 0.045;
    x += (rand() - 0.5) * 2 * err; z += (rand() - 0.5) * 2 * err;
    const dx = (x - u.x) / d0, dz = (z - u.z) / d0;
    let inside = false;
    const t = nav.rayHit(u.x, u.z, x, z, u.in ? 1.3 : 0.4, 0);
    if (t < 1) {
      const wx = u.x + (x - u.x) * t, wz = u.z + (z - u.z) * t, b = buildingAt(wx + dx * 0.5, wz + dz * 0.5, 0);
      if (b && !b.ruin && !b.fire && buildingAt(x, z, 0) === b && t * d0 < 24) { inside = true; x = wx + dx * Math.min(2.2, d0 * (1 - t)); z = wz + dz * Math.min(2.2, d0 * (1 - t)); wallMark(wx, wz, dx, dz); }
      else { x = wx - dx * 1.3; z = wz - dz * 1.3; }
    }
    const d = Math.hypot(x - u.x, z - u.z);
    let f = flying.find((f) => !f.live && f.kind === kind);
    if (!f) { f = { mesh: new THREE.Mesh(world.props[kind === 'smoke' ? 'smoke_can' : 'grenade'], grenadeMat), kind }; f.mesh.scale.setScalar(3.2); f.mesh.castShadow = true; scene.add(f.mesh); flying.push(f); }
    f.mesh.visible = false;
    Object.assign(f, { ax: u.x + dx * 0.6, az: u.z + dz * 0.6, bx: x, bz: z, t: -0.28, T: 0.55 + d / 30, h: 1.6 + d * 0.17, fuse: kind === 'smoke' ? 0.25 : 0.45 + rand() * 0.4, inside, team: u.team, live: true });
    if (kind === 'smoke') u.smokes--; else u.frags--;
    u.grenT = now; u.anim.throw = 1;
    u.cool = Math.max(u.cool, 1.1);
    if (!u.moving) u.faceTo = Math.atan2(dx, dz);
    return true;
  }
  // Ordre fra spilleren: de nærmeste af de valgte soldater kaster (to håndgranater eller én røggranat pr. klik)
  function throwOrder(list, x, z, kind) {
    const have = list.filter((u) => u.alive && !u.broken && (kind === 'smoke' ? u.smokes : u.frags) > 0).length;
    const can = throwers(list, x, z, kind);
    let thrown = 0;
    for (const u of can.slice(0, kind === 'smoke' ? 1 : 2)) if (toss(u, x, z, kind)) thrown++;
    return { thrown, have, near: can.length };
  }
  function popSmoke(x, z, t = 0) {
    const ring = new THREE.Mesh(smokeRingGeo, smokeRingMat);
    ring.position.set(x, 0.16, z); ring.renderOrder = 2; ring.scale.setScalar(0.01);
    scene.add(ring);
    smokes.push({ x, z, t, r: 0, e: 0, ring });
  }
  function updateGrenades(dt) {
    for (const f of flying) {
      if (!f.live) continue;
      f.t += dt;
      if (f.t < 0) continue;                    // armen svinger stadig
      const k = Math.min(1, f.t / f.T);
      f.mesh.visible = true;
      f.mesh.position.set(f.ax + (f.bx - f.ax) * k, 2.3 * (1 - k) + 0.16 * k + 4 * f.h * k * (1 - k), f.az + (f.bz - f.az) * k);
      if (k < 1) { f.mesh.rotation.x += dt * 11; f.mesh.rotation.z += dt * 7; }
      if (f.t >= f.T + f.fuse) {
        f.live = false; f.mesh.visible = false;
        if (f.kind === 'smoke') { popSmoke(f.bx, f.bz); puff(f.bx, 0.8, f.bz, '#e9eef0', 3, 0.5, false); }
        else explode(f.bx, f.bz, { ...FRAG, inside: f.inside });
      }
    }
    for (let i = smokes.length - 1; i >= 0; i--) {
      const s = smokes[i], S = SMOKESCREEN;
      s.t += dt;
      if (s.t >= S.life) { scene.remove(s.ring); smokes.splice(i, 1); continue; }
      const k = Math.min(1, s.t / S.grow) * Math.min(1, (S.life - s.t) / S.fade);
      s.r = S.r * k;
      s.ring.scale.setScalar(Math.max(0.01, s.r));
      // skyen holdes tæt af nye røgtotter; i starten vælter røgen ud af dåsen
      s.e += dt * (s.t < 3 ? 16 : 9) * Math.max(0.25, k);
      while (s.e >= 1) {
        s.e--;
        const a = rand() * 6.283, d = Math.sqrt(rand()) * s.r * 0.78;
        fire.emit(SMOKE, s.x + Math.cos(a) * d, 0.8 + rand() * 2.4, s.z + Math.sin(a) * d, { w: 5 + rand() * 4.5, grow: 0.9, life: 5.5 + rand() * 3, vx: Math.cos(a) * 0.5, vy: 0.5 + rand() * 0.7, vz: Math.sin(a) * 0.5, col: SMOKE_WHITE, k: 0.86 });
      }
    }
    for (let i = wrecks.length - 1; i >= 0; i--) {
      const w = wrecks[i];
      w.t += dt;
      if (w.t > 46) { wrecks.splice(i, 1); continue; }
      if (!nearCam(w.x, w.z)) continue;
      const k = Math.min(1, w.t / 2) * Math.min(1, (46 - w.t) / 14);
      w.e[0] += dt * 7 * k; w.e[1] += dt * 2.2 * Math.max(0.35, k);
      while (w.e[0] >= 1) { w.e[0]--; fire.emit(FLAME, w.x + (rand() - 0.5) * 2.4, 0.7 + rand() * 0.6, w.z + (rand() - 0.5) * 2.4, { w: 1.5 + rand() * 1.6, h: 2.6 + rand() * 2.2, life: 0.6 + rand() * 0.5, vy: 1.2 + rand() * 1.5 }); }
      while (w.e[1] >= 1) { w.e[1]--; fire.emit(SMOKE, w.x + (rand() - 0.5) * 1.5, 2 + rand(), w.z + (rand() - 0.5) * 1.5, { w: 2.6 + rand() * 2, grow: 3, life: 6 + rand() * 3, vy: 3 + rand() * 2, col: SMOKE_BLACK, k: 0.85 }); }
    }
    for (const w of waves) {
      if (!w.m.visible) continue;
      w.t += dt * 2.6;
      if (w.t >= 1) { w.m.visible = false; continue; }
      w.m.scale.setScalar(1 + w.r * Math.sqrt(w.t));
      w.m.material.opacity = 0.5 * (1 - w.t) * (1 - w.t);
    }
    for (const l of flashes) { l.userData.t = Math.min(1, l.userData.t + dt * 4.5); l.intensity = 1500 * (l.userData.p || 1) * (1 - l.userData.t) ** 2; }
  }
  // Nærmeste ild til kameraet (til lyden af brand): { x, z, k } eller null
  function nearestFire() {
    let best = null, bd = Infinity;
    const see = (x, z, k) => { const d = Math.hypot(x - cam.x, z - cam.z); if (k > 0.05 && d < bd) { bd = d; best = { x, z, k }; } };
    for (const b of burning) see(b.box.cx, b.box.cz, Math.min(1, b.fire.t / 6) * Math.min(1, (MORTAR.burn - b.fire.t) / 10));
    for (const w of wrecks) see(w.x, w.z, 0.6 * Math.min(1, w.t / 2) * Math.min(1, (46 - w.t) / 14));
    return best;
  }

  // ---------- Panserværnsraketter ----------
  const rockets = [];
  function fireRocket(u, v, st) {
    const d = Math.hypot(v.x - u.x, v.z - u.z) || 1, dx = (v.x - u.x) / d, dz = (v.z - u.z) / d;
    u.at--; u.atCool = AT.reload; u.firedT = now; u.anim.kick = 0.12;
    v.inbound = (v.inbound || 0) + 1;
    if (u.launcher && u.at <= 0) u.launcher.visible = false;      // røret er tomt og smides
    hearShot(u);
    snd('whoosh', u.x, u.z);
    const chance = 0.8 * (v.speed > 2 ? 0.6 : 1) * (1 - 0.4 * (d / AT.range)) * (1 - 0.7 * u.supp) * (st ? 1.1 : 1);
    let r = rockets.find((r) => !r.live);
    if (!r) { r = { mesh: new THREE.Mesh(world.props.rocket, propMat) }; r.mesh.scale.setScalar(1.6); scene.add(r.mesh); rockets.push(r); }
    const over = 5 + rand() * 9, side = (rand() - 0.5) * 7;
    Object.assign(r, { live: true, ax: u.x + dx, ay: 2, az: u.z + dz, v, hit: rand() < Math.min(0.9, chance), bx: v.x + dx * over - dz * side, bz: v.z + dz * over + dx * side, t: 0, T: d / AT.speed, e: 0 });
    r.mesh.visible = true;
    // glimt forude og bagblæst bagud
    puff(u.x + dx * 1.2, 2.1, u.z + dz * 1.2, '#ffd98a', 5, 0.12, true);
    for (let i = 0; i < 6; i++) fire.emit(SMOKE, u.x - dx * (1.5 + i * 0.7), 1.6, u.z - dz * (1.5 + i * 0.7), { w: 1.6 + i * 0.4, grow: 2.5, life: 1.2 + rand(), vx: -dx * 5, vy: 0.6, vz: -dz * 5, col: SMOKE_GREY, k: 0.6 });
  }
  const rv = new THREE.Vector3();
  function updateRockets(dt) {
    for (const r of rockets) {
      if (!r.live) continue;
      r.t += dt;
      const k = Math.min(1, r.t / r.T), tx = r.hit && r.v.alive ? r.v.x : r.bx, tz = r.hit && r.v.alive ? r.v.z : r.bz, ty = r.hit ? 1.5 : 0.3;
      const x = r.ax + (tx - r.ax) * k, y = r.ay + (ty - r.ay) * k + Math.sin(Math.PI * k) * 0.8, z = r.az + (tz - r.az) * k;
      r.mesh.position.set(x, y, z);
      r.mesh.lookAt(rv.set(tx, ty, tz));
      r.e += dt * 55;
      while (r.e >= 1) { r.e--; fire.emit(SMOKE, x + (rand() - 0.5) * 0.3, y, z + (rand() - 0.5) * 0.3, { w: 0.7 + rand() * 0.5, grow: 2.2, life: 0.9 + rand() * 0.8, vy: 0.4, col: SMOKE_WHITE, k: 0.5 }); }
      if (k < 1) continue;
      r.live = false; r.mesh.visible = false;
      r.v.inbound = Math.max(0, (r.v.inbound || 0) - 1);
      if (r.hit && r.v.alive) {
        blastFx(tx, 1.2, tz, 0.45, false);
        snd('frag', tx, tz, 1.2);
        if (api.onBlast) api.onBlast(tx, tz, 0.5);
        veh.hit(r.v, rand() < 0.6 ? 3 : 2, { x: r.ax, z: r.az });
      } else explode(tx, tz, { ...FRAG, R: 4.5, scar: 2.5 });
    }
  }

  function updateFire(dt, camDist, camX, camZ) {
    updateGrenades(dt);
    updateRockets(dt);
    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i];
      s.t -= dt;
      if (!s.wh && s.t < 1.25) { s.wh = true; snd('whistle', s.x, s.z); }
      if (!s.warned && s.t < 0.35) { s.warned = true; tracer(s.x + 3, 46, s.z - 3, s.x, 0.5, s.z); }
      if (s.t <= 0) { shells.splice(i, 1); explode(s.x, s.z); }
    }
    const near = Math.max(350, camDist * 1.6);
    for (let i = burning.length - 1; i >= 0; i--) {
      const b = burning[i], f = b.fire;
      f.t += dt;
      const k = Math.min(1, f.t / 6) * Math.min(1, (MORTAR.burn - f.t) / 10);      // blusser op, brænder, dør ud
      f.glow.scale.setScalar(f.size * 1.1 * (0.85 + 0.12 * Math.sin(now * 9 + i) + 0.08 * Math.sin(now * 23)) * Math.max(0.2, k));
      f.glow.material.opacity = 0.32 * k;
      // huset sværtes langsomt, og ved sammenstyrtningen er det helt sort
      const ch = Math.min(1, f.t / (MORTAR.burn * COLLAPSE));
      if (!b.ruin && ch - (b.char || 0) > 0.02) charBuilding(b, ch);
      if (!b.ruin && f.t >= MORTAR.burn * COLLAPSE) { collapse(b); f.glow.position.y = b.o.wallH * 0.4; }
      if (Math.abs(b.box.cx - camX) < near && Math.abs(b.box.cz - camZ) < near) burnFx(b, dt);
      if (f.t >= MORTAR.burn) {
        scene.remove(f.glow); f.glow.material.dispose();
        b.fire = null; b.burnt = true;
        burning.splice(i, 1); burnt.push(b);
        b.soot = new THREE.Mesh(footRibbon(b), sootMat);
        b.soot.renderOrder = 2;
        scene.add(b.soot);
      }
    }
    // lys fra de to brande nærmest kameraet
    const lit = burning.slice().sort((p, q) => Math.hypot(p.box.cx - camX, p.box.cz - camZ) - Math.hypot(q.box.cx - camX, q.box.cz - camZ));
    fireLights.forEach((l, j) => {
      const b = lit[j];
      if (!b) { l.intensity = 0; return; }
      const f = b.fire, k = Math.min(1, f.t / 6) * Math.min(1, (MORTAR.burn - f.t) / 10);
      l.position.set(b.box.cx, topOf(b) + 7, b.box.cz);
      l.intensity = (110 + 4 * f.size) * k * (0.8 + 0.14 * Math.sin(now * 11 + j * 2) + 0.08 * Math.sin(now * 29));
    });
    // udbrændte ruiner ryger svagt resten af slaget
    for (const b of burnt) {
      if (Math.abs(b.box.cx - camX) > near || Math.abs(b.box.cz - camZ) > near || rand() > dt * 1.6) continue;
      const [x, z] = inHouse(b, b.bb || (b.bb = polyBounds(b.p)));
      fire.emit(SMOKE, x, 1 + rand() * 2, z, { w: 3 + rand() * 3, grow: 2.5, life: 7 + rand() * 3, vy: 1.8 + rand(), col: SMOKE_GREY, k: 0.45 });
      if (rand() < 0.3) fire.emit(EMBER, x, 0.5, z, { w: 0.2, life: 1 + rand(), vy: 1 + rand() * 2, col: EMBER_COL });
    }
    fire.update(dt, now);
  }

  // Fjendens fremrykning: grupperne marcherer mod din styrke, standser og kæmper ved kontakt
  // og rykker videre, når der ikke længere er mål i sigte. Én gruppe behandles pr. opdatering.
  let aiNext = 0;
  function advanceEnemy() {
    if (!attack || !enemySquads.length) return;
    const sq = enemySquads[aiNext++ % enemySquads.length];
    const m = sq.members.filter((u) => u.alive && !u.broken);
    if (!m.length) return;
    if (m.some((u) => u.target || u.vtarget)) {
      sq.quietT = now;
      if (sq.marching) { for (const u of m) { u.path = null; u.queue.length = 0; } sq.marching = false; }
      return;
    }
    if (now - sq.quietT < 4) return;
    let px = 0, pz = 0, n = 0;
    for (const u of units) if (u.alive && u.team === 'player') { px += u.x; pz += u.z; n++; }
    if (!n) return;
    px /= n; pz /= n;
    let cx = 0, cz = 0;
    for (const u of m) { cx += u.x; cz += u.z; }
    cx /= m.length; cz /= m.length;
    // grupperne kommer på bred front: hver gruppe har sin egen plads på tværs af fremrykningsretningen
    const dx = px - cx, dz = pz - cz, d = Math.hypot(dx, dz) || 1;
    const k = Math.min(1, d / 300), gx = px - (dz / d) * sq.side * k, gz = pz + (dx / d) * sq.side * k;
    const moving = m.some((u) => u.path);
    if (moving && sq.goal && Math.hypot(sq.goal[0] - gx, sq.goal[1] - gz) < 120) return;   // målet har ikke flyttet sig nok til en ny ordre
    if (!moving && Math.hypot(gx - cx, gz - cz) < 30) { sq.marching = false; return; }
    if (order(m, gx, gz, false, true)) { sq.marching = true; sq.goal = [gx, gz]; }
  }

  function update(dt, camDist, camX = 0, camZ = 0) {
    cam.x = camX; cam.z = camZ; cam.d = camDist;
    if (dt > 0) { advanceEnemy(); updateFire(dt, camDist, camX, camZ); }
    const poseRange = Math.max(200, camDist * 1.3);   // soldater langt uden for billedet animeres ikke
    now += dt;
    // Hvilke fjender kan dine soldater se lige nu? Bygninger spærrer for udsynet.
    spotTimer -= dt;
    if (spotTimer <= 0) {
      spotTimer = 0.25;
      for (const e of units) {
        if (!e.alive) continue;
        if (e.riding) { e.spotted = false; continue; }      // dem bagi en vogn ses ikke
        const c = conceal(e), loud = now - e.firedT < 3;
        let seen = false;
        for (const o of units) {
          if (o.team === e.team || !o.alive || o.riding) continue;
          const r = Math.max(15, o.w.sight * c), dx = e.x - o.x, dz = e.z - o.z, d2 = dx * dx + dz * dz;
          if (d2 >= r * r) continue;
          // synsfelt: bagud ses kun det helt nære, medmindre målet afslører sig ved at skyde
          const ang = Math.abs(angDiff(o.face, Math.atan2(dx, dz)));
          let f = FOV_MUL[ang < FOV_FRONT ? 0 : ang < FOV_SIDE ? 1 : 2];
          if (loud) f = Math.max(f, 0.5);
          if (o.broken) f *= 0.5;
          const rf = Math.max(15, r * f);
          if (d2 < rf * rf && sees(o.x, o.z, e.x, e.z)) { seen = true; break; }
        }
        if (!seen) seen = veh.observes(e, c);
        if (e.team === 'enemy' && state.fog) { if (seen) setGhost(e, false); else if (e.spotted) setGhost(e, true); }
        e.spotted = seen;
      }
    }
    const markerOpacity = smoothstep(330, 520, camDist);
    // skiltene over besatte huse ses kun tæt på; længere ude tager soldaternes egne mærker over
    for (const b of marked) { b.mark.badge.material.opacity = 1 - markerOpacity; b.mark.badge.visible = b.mark.outline.visible && markerOpacity < 0.98; }
    for (const u of units) {
      if (!u.alive) {
        if (u.fall < 1) {
          u.fall = Math.min(1, u.fall + dt * (u.throwH ? 1.15 : 1.55));
          // kroppen vælter som et træ: først langsomt, så hurtigere, og den giver sig lidt, når den rammer jorden
          const k = u.fall, hit = 0.82, g = Math.min(1, (k / hit) ** 2) * (k > hit ? 1 - 0.07 * Math.sin((Math.PI * (k - hit)) / (1 - hit)) : 1);
          const a = u.anim, kind = u.deadKind || 0;
          a.move = 0; a.aim *= 1 - k; a.flinch = 0; a.throw = 0; a.prone = u.deadProne;
          if (u.deadProne) {
            // en liggende soldat bliver liggende, men ruller om på siden, så han ikke ligner en levende
            u.body.rotation.x = 0;
            u.body.rotation.z = g * u.deadRoll * (u.deadVar % 3 === 2 ? 0.25 : 1.35);
            u.body.position.y = g * 0.12;
          } else if (kind === 2) {
            // synker i knæ og vælter om på siden
            a.kneel = Math.max(a.kneel, Math.min(1, k * 3.2));
            const r = Math.max(0, (k - 0.22) / 0.78), g2 = Math.min(1, (r / hit) ** 2) * (r > hit ? 1 - 0.07 * Math.sin((Math.PI * (r - hit)) / (1 - hit)) : 1);
            u.body.rotation.x = 0.22 * g2;
            u.body.rotation.z = g2 * u.deadRoll * 1.47;
            u.body.position.y = g2 * 0.3;
          } else {
            a.kneel *= 1 - k;
            u.body.rotation.x = (kind === 1 ? 1.5 : -1.5) * g;
            u.body.rotation.z = 0.12 * g * u.deadRoll;
            u.body.position.y = g * (kind === 1 ? 0.26 : 0.4);
          }
          // slynget væk af en eksplosion
          // kroppen drejer lidt i faldet, så de faldne ikke ligger på linje
          const e = 1 - (1 - k) * (1 - k);
          u.body.rotation.y = u.deadFace + u.spin * e;
          if (u.throwH) {
            u.body.position.x = u.throwX * e; u.body.position.z = u.throwZ * e;
            u.body.position.y += u.throwH * Math.sin(Math.PI * Math.min(1, k * 1.15));
          }
          if (u.rig) poseFall(u.rig, a, k, kind, u.deadRoll, u.deadVar);
          if (u.fall >= 1 && u.throwH) { u.x += u.throwX; u.z += u.throwZ; u.body.position.x = u.body.position.z = 0; u.throwH = 0; u.g.position.set(u.x, 0, u.z); }
        }
        continue;
      }
      if (u.riding) { u.supp = 0; u.moving = false; u.target = null; continue; }      // sidder i en vogn
      const w = u.w;
      // nedkæmpning klinger af, når der ikke længere skydes efter soldaten
      if (now - u.lastIncoming > 1.2) u.supp = Math.max(0, u.supp - 0.14 * dt);
      // chokket lægger sig langsomt i ro; en soldat på flugt samler sig, når han er kommet væk og får fred
      if (u.broken) { if (!u.path && now - u.lastIncoming > 6) { u.broken = false; u.shock = 0.5; state.rallies++; } }
      else if (now - u.lastIncoming > 3) u.shock = Math.max(0, u.shock - 0.04 * dt);
      const pinned = u.supp >= PINNED;
      // fjenden søger selv dækning under beskydning
      if (u.team === 'enemy') u.stance = u.target || u.supp > 0.2 ? (u.hp <= 1 ? 2 : 1) : 0;
      const wantStance = u.broken ? (u.path ? 0 : 2) : pinned ? 2 : u.stance;     // en nedkæmpet soldat kaster sig ned, uanset ordre
      // effektiv stilling lige nu: knælende soldater rejser sig for at løbe, liggende kravler
      const st = u.anim.prone > 0.5 ? 2 : u.anim.kneel > 0.5 && !u.moving ? 1 : 0;
      u.posture = st;
      // bevægelse
      u.moving = false;
      let step = 0;
      if (u.path) {
        step = (u.broken ? u.speed * 1.15 : wantStance === 2 ? CRAWL_SPEED : u.speed * (1 - 0.3 * u.supp)) * dt;
        // sidder soldaten fast i en klump? Tjek hvert sekund, om han er kommet frem, som han burde
        if (!u.chk) u.chk = { x: u.x, z: u.z, want: 0, t: 0, n: 0 };
        const c = u.chk;
        c.want += step; c.t += dt;
        if (c.t >= 1) {
          if (Math.hypot(u.x - c.x, u.z - c.z) < c.want * 0.3) c.n++; else c.n = 0;
          if (c.n >= 2) u.passT = now + 2.5;          // fast: gå igennem de andre et øjeblik
          // stadig fast tæt på målet: pladsen er optaget, så bliv stående her
          if (c.n >= 4 && Math.hypot(u.dest ? u.dest[0] - u.x : 0, u.dest ? u.dest[1] - u.z : 0) < 6 && !u.queue.length && !u.enter) { u.path = null; c.n = 0; }
          c.x = u.x; c.z = u.z; c.want = 0; c.t = 0;
        }
      } else if (u.chk) u.chk.n = 0;
      if (u.path) {
        while (u.path && step > 0) {
          const wp = u.path[u.pi];
          const dx = wp[0] - u.x, dz = wp[1] - u.z, d = Math.hypot(dx, dz);
          if (d <= step) {
            u.x = wp[0]; u.z = wp[1]; step -= d;
            if (++u.pi >= u.path.length) {
              u.path = null;
              const q = u.queue.shift();      // næste rutepunkt i køen
              if (q) { const p = nav.findPath(u.x, u.z, q[0], q[1], { lane: q[2] }); if (p) { u.path = p; u.pi = 0; } }
            }
          }
          else { u.x += (dx / d) * step; u.z += (dz / d) * step; u.faceTo = Math.atan2(dx, dz); step = 0; }
        }
        u.moving = true;
        if (!u.path && u.enter) enterNow(u);
      }
      u.still = u.moving ? 0 : u.still + dt;
      // mål og ild
      let aiming = false;
      if (state.combat && !u.broken) {
        u.scan -= dt;
        if (u.scan <= 0) {
          u.scan = 0.3;
          let best = null, bd = w.range;
          for (const e of units) {
            if (!e.alive || e.team === u.team || !e.spotted || e.riding) continue;
            const d = Math.hypot(e.x - u.x, e.z - u.z);
            if (d < bd && sees(u.x, u.z, e.x, e.z)) { bd = d; best = e; }
          }
          u.vtarget = u.at > 0 ? veh.targetFor(u, AT.range) : null;
          // et nyt mål uden for synsfeltet koster et øjebliks reaktionstid
          if (best && best !== u.target && Math.abs(angDiff(u.face, Math.atan2(best.x - u.x, best.z - u.z))) > FOV_FRONT) u.cool = Math.max(u.cool, 0.8);
          u.target = best;
        }
        if (u.target && (!u.target.alive || u.target.riding)) u.target = null;
        if (u.vtarget && (!u.vtarget.alive || u.at <= 0)) u.vtarget = null;
        u.cool -= dt; u.atCool -= dt;
        const vt = u.vtarget;
        if (vt && u.atCool <= 0 && !u.moving && !u.hold && !vt.inbound && Math.hypot(vt.x - u.x, vt.z - u.z) > AT.min) {      // én raket ad gangen mod hver vogn
          // en fjendtlig vogn i sigte: panserværnsvåbnet går forud for riflen
          const aim = Math.atan2(vt.x - u.x, vt.z - u.z);
          u.alertT = now; aiming = true; u.faceTo = aim;
          if (dt > 0 && u.still >= AT.setup && now - u.surpriseT >= SURPRISE && u.supp < PINNED && Math.abs(angDiff(u.face, aim)) < 0.3) {
            if (sees(u.x, u.z, vt.x, vt.z)) fireRocket(u, vt, st); else u.vtarget = null;
          }
        } else if (u.target) {
          const e = u.target;
          u.alertT = now;
          const aim = Math.atan2(e.x - u.x, e.z - u.z);
          const dist = Math.hypot(e.x - u.x, e.z - u.z);
          const holding = u.hold && dist > HOLD_RANGE && u.supp < 0.2;       // hold ild: vent på ordre, men svar igen under beskydning
          const stunned = now - u.surpriseT < SURPRISE;                       // overrasket: kan ikke svare igen endnu
          const ready = (w.moveFire || !u.moving) && u.still >= w.setup;      // tunge våben skal i stilling først
          aiming = !holding && (w.moveFire || !u.moving);
          if (!u.moving && !holding) u.faceTo = aim;
          // sigtelinjen prøves igen i skudøjeblikket: er der kommet en bygning imellem, opgives målet
          if (u.cool <= 0 && !sees(u.x, u.z, e.x, e.z)) { u.target = null; u.scan = 0; }
          else if (dt > 0 && u.cool <= 0 && !holding && !stunned && ready && u.frags > 0 && dist < GRENADE.range && dist > GRENADE.min && now - u.grenT > GRENADE.cool && now - e.grenIn > 3.5
            && st < 2 && (e.in || e.posture === 2 || coverOf(e, u) === 2) && rand() < 0.45 && !friendsNear(u.team, e.x, e.z, GRENADE.blast + 2.5)) {
            // fjenden sidder godt i dækning tæt på: en håndgranat gør mere end rifler
            toss(u, e.in ? e.x - e.in.nx * 1.2 : e.x, e.in ? e.z - e.in.nz * 1.2 : e.z, 'frag');      // ind ad vinduet til den, der står bag det
            e.grenIn = now;
          }
          else if (dt > 0 && u.cool <= 0 && !holding && !stunned && ready && (u.moving || Math.abs(angDiff(u.face, aim)) < 0.35)) {
            if (u.burst <= 0) u.burst = w.burst[0] + Math.floor(rand() * (w.burst[1] - w.burst[0] + 1));
            u.burst--;
            u.cool = (u.burst > 0 ? w.rate : w.gap[0] + rand() * (w.gap[1] - w.gap[0])) * (1 + 1.5 * u.supp);
            u.anim.kick = u.role === 'sniper' ? 0.09 : 0.05;
            u.firedT = now;
            const [mh, mf] = MUZZLE[st];
            const mx = u.x + Math.sin(aim) * mf - Math.cos(aim) * 0.15, mz = u.z + Math.cos(aim) * mf + Math.sin(aim) * 0.15, my = mh * SCALE;
            const ep = e.posture ?? 0;
            const cv = coverOf(e, u);
            const surprise = now - e.alertT > 6 || now - e.surpriseT < SURPRISE ? 2.2 : 1;   // baghold: målet aner ikke uråd
            const off = Math.abs(angDiff(e.face, Math.atan2(u.x - e.x, u.z - e.z)));
            const flank = off > FOV_SIDE ? 1.5 : off > FOV_FRONT ? 1.2 : 1;                  // ild i siden eller ryggen
            hearShot(u);
            snd(u.role === 'mg' ? 'mg' : u.role === 'sniper' ? 'sniper' : 'rifle', u.x, u.z);
            if (!u.in) { const ca = aim - 1.5 + (rand() - 0.5), cd = 0.7 + rand() * 0.9; marks.casing(u.x + Math.sin(ca) * cd, u.z + Math.cos(ca) * cd, rand() * 6.283); }
            const chance = w.acc * (u.moving ? 0.4 : STEADY[st]) * (u.role === 'mg' && st === 2 ? 1.4 : 1) * (e.moving ? 0.7 : 1)
              * COVER[ep] * COVER_MUL[cv] * (1 - 0.4 * (dist / w.range)) * (1 - 0.8 * u.supp) * surprise * flank;
            const hit = rand() < Math.min(0.9, chance);
            // skuddet trykker målet og dem lige omkring ned, også når det ikke rammer
            const push = w.supp * (cv ? 0.6 : 1) * (surprise > 1 ? 1.6 : 1) * (hit ? 1.5 : 1);
            const hr = HEAR * w.loud;
            for (const o of units) {
              if (o === e || !o.alive || o.team !== e.team || o.riding) continue;
              const dx = o.x - e.x, dz = o.z - e.z;
              if (dx * dx + dz * dz < w.suppR * w.suppR) suppress(o, push * 0.5, u, cv);
              else if (o.team === 'enemy' && !o.target && now - o.lastIncoming > 4 && (o.x - u.x) ** 2 + (o.z - u.z) ** 2 < hr * hr) {
                // fjender i nærheden hører skuddet og vender sig lidt efter mod lyden
                o.threatDir = Math.atan2(u.x - o.x, u.z - o.z) + (rand() - 0.5) * 0.5;
                if (now - o.threatT > 10) o.threatT = now + 1;      // ny alarm: et øjebliks forsinkelse
                else if (now >= o.threatT) o.threatT = now;
              }
            }
            suppress(e, push, u, cv);
            if (hit) addShock(e, SHOCK_HIT);
            if (hit) {
              tracer(mx, my, mz, e.x, BODY_Y[ep] * SCALE, e.z);
              e.hp -= w.dmg;
              puff(e.x, BODY_Y[ep] * SCALE, e.z, '#b9aa92', 2.2, 0.35, false);
              if (e.in && rand() < 0.5) wallMark(e.in.wx + (rand() - 0.5) * 0.6, e.in.wz + (rand() - 0.5) * 0.6, -e.in.nx, -e.in.nz);
              if (e.hp <= 0) kill(e, false, u); else e.anim.flinch = 1;
            } else if (cv && rand() < 0.6) {
              // skuddet går i dækningen foran målet
              const k = 1.2 + rand() * 1.6, wx = e.x - Math.sin(aim) * k + (rand() - 0.5) * 1.2, wz = e.z - Math.cos(aim) * k + (rand() - 0.5) * 1.2;
              tracer(mx, my, mz, wx, 0.9, wz);
              puff(wx, 1.0, wz, cv === 1 ? '#6f8f4a' : '#cfcbc2', 2.0, 0.4, false);
              if (e.in) wallMark(e.in.wx + e.in.nz * (rand() - 0.5) * 3, e.in.wz - e.in.nx * (rand() - 0.5) * 3, -e.in.nx, -e.in.nz);
            } else {
              const sp = 1.5 + dist * 0.03, ox = (rand() - 0.5) * sp * 2, oz = (rand() - 0.5) * sp * 2;
              const over = 4 + rand() * 14;
              const tx = e.x + ox + Math.sin(aim) * over, tz = e.z + oz + Math.cos(aim) * over;
              // forbiere stopper i den første væg, de rammer
              const t = nav.rayHit(u.x, u.z, tx, tz, 1, 0);
              if (t < 1) {
                const wx = u.x + (tx - u.x) * t, wz = u.z + (tz - u.z) * t, wy = Math.max(0.4, my * (1 - t) + 0.1 * t);
                tracer(mx, my, mz, wx, wy, wz);
                puff(wx, wy, wz, '#c9c2b4', 2.0, 0.4, false);
                wallMark(wx, wz, Math.sin(aim), Math.cos(aim));
              } else {
                tracer(mx, my, mz, tx, 0.1, tz);
                if (!nav.isBlocked(tx, tz)) puff(tx, 0.4, tz, '#a89b84', 2.6, 0.55, false);
              }
            }
            puff(mx, my, mz, '#ffd98a', u.role === 'mg' ? 3.0 : 2.4, 0.07, true);
          }
        } else u.burst = 0;
      } else { u.target = null; u.vtarget = null; }
      // fjenden lægger røg mellem sig og ilden, når den bliver trykket ned i det åbne
      if (u.team === 'enemy' && u.smokes > 0 && u.supp > 0.45 && !u.in && !u.broken && dt > 0 && now - u.grenT > 5 && now - u.threatT < 3 && now >= u.threatT && rand() < dt * 0.1) {
        const px = u.x + Math.sin(u.threatDir) * 13, pz = u.z + Math.cos(u.threatDir) * 13;
        if (!smokes.some((s) => Math.hypot(s.x - px, s.z - pz) < 26) && !flying.some((f) => f.live && f.kind === 'smoke' && Math.hypot(f.bx - px, f.bz - pz) < 26)) toss(u, px, pz, 'smoke');
      }
      // morter: fjenden skyder selv mod soldater, den kan se; dine skyder de ildopgaver, du giver
      if (u.role === 'mortar') {
        u.mcool -= dt;
        if (u.tube) { u.tube.visible = !u.moving && u.still > 0.6 && !u.in; u.tube.rotation.y = u.face; }
        if (u.team === 'enemy' && !u.mission && u.mcool <= 0 && !u.moving && state.combat && !u.broken) {
          u.mcool = 2;
          let best = null, bd = MORTAR.max;
          for (const e of units) {
            if (!e.alive || e.team !== 'player' || !e.spotted) continue;
            const d = Math.hypot(e.x - u.x, e.z - u.z);
            if (d > MORTAR.min && d < bd) { bd = d; best = e; }
          }
          if (best) u.mission = { x: best.x, z: best.z, left: 1 };
        }
        const ms = u.mission;
        if (ms && (u.in || u.broken || u.ammo <= 0 || ms.left <= 0)) u.mission = null;
        else if (ms && !u.moving) {
          u.faceTo = Math.atan2(ms.x - u.x, ms.z - u.z);
          if (u.still >= MORTAR.setup && u.mcool <= 0 && dt > 0 && state.combat) launch(u, ms);
        }
      }
      // uden mål: vend front mod der, hvor ilden kom fra. Fjendens poster afsøger ellers deres sektor.
      if (!u.target && !u.moving && !u.broken) {
        if (now >= u.threatT && now - u.threatT < 10 && now - u.surpriseT >= SURPRISE) { u.faceTo = u.threatDir; if (u.team === 'enemy') u.baseFace = u.threatDir; }
        else if (u.team === 'enemy') u.faceTo = u.baseFace + Math.sin(now * 0.3 + u.sweep) * 0.5;
      }

      if (u.in && !u.target && now - u.threatT >= 10) u.faceTo = Math.atan2(u.in.nx, u.in.nz);     // tilbage til at se ud ad vinduet
      // drej og animer
      u.face += clamp(angDiff(u.face, u.faceTo), -dt * 9, dt * 9);
      u.body.rotation.y = u.face;
      const a = u.anim;
      if (u.moving) a.phase += dt * 10.5;
      a.kneel += ((wantStance === 1 ? 1 : 0) - a.kneel) * Math.min(1, dt * 7);
      a.prone += ((wantStance === 2 ? 1 : 0) - a.prone) * Math.min(1, dt * (pinned ? 7 : 4.5));
      a.move += ((u.moving ? 1 : 0) - a.move) * Math.min(1, dt * 9);
      a.aim += ((aiming ? 1 : 0) - a.aim) * Math.min(1, dt * 7);
      u.suppRing.visible = u.supp > 0.05 || u.broken;
      if (u.suppRing.visible) { u.suppRing.material.opacity = u.broken ? 0.95 : 0.25 + 0.7 * u.supp; u.suppRing.material.color.set(u.broken ? '#ff4d8d' : pinned ? '#ff7a2a' : '#ffd23d'); }
      u.cone.rotation.y = u.face;
      a.kick *= Math.exp(-dt * 22);
      a.flinch *= Math.exp(-dt * 6);
      if (a.throw > 0) a.throw = Math.max(0, a.throw - dt * 1.7);
      if (u.rig && Math.abs(u.x - camX) < poseRange && Math.abs(u.z - camZ) < poseRange) poseRig(u.rig, a);
    }
    // hold lidt afstand til hinanden. Den der står stille, viger for den der går,
    // og to der mødes, træder begge til højre, så de ikke skubber hinanden lige tilbage.
    const heading = (u) => {
      if (!u.path || !u.moving) return null;
      const wp = u.path[u.pi], dx = wp[0] - u.x, dz = wp[1] - u.z, d = Math.hypot(dx, dz);
      return d > 1e-3 ? [dx / d, dz / d] : null;
    };
    for (let i = 0; i < units.length; i++) {
      const a = units[i];
      if (!a.alive || a.in || a.riding || a.passT > now) continue;
      const ha = heading(a);
      for (let j = i + 1; j < units.length; j++) {
        const b = units[j];
        if (!b.alive || b.in || b.riding || b.passT > now) continue;
        let dx = b.x - a.x, dz = b.z - a.z, d2 = dx * dx + dz * dz;
        if (d2 > 1.7) continue;
        if (d2 < 1e-6) { const r = rand() * 6.283; dx = Math.cos(r) * 0.01; dz = Math.sin(r) * 0.01; d2 = 1e-4; }   // står præcis samme sted
        const d = Math.sqrt(d2), k = ((1.3 - d) / d) * Math.min(1, dt * 8);
        if (k <= 0) continue;
        const hb = heading(b);
        const wa = ha && !hb ? 0.2 : !ha && hb ? 0.8 : 0.5;          // hvor stor en del af skubbet a tager
        let ax = a.x - dx * k * wa, az = a.z - dz * k * wa, bx = b.x + dx * k * (1 - wa), bz = b.z + dz * k * (1 - wa);
        // den anden står i vejen forude: gå udenom til højre
        const side = 1.6 * dt;
        if (ha && ha[0] * dx + ha[1] * dz > 0) { ax += ha[1] * side; az -= ha[0] * side; }
        if (hb && -(hb[0] * dx + hb[1] * dz) > 0) { bx += hb[1] * side; bz -= hb[0] * side; }
        if (!nav.isBlocked(ax, az)) { a.x = ax; a.z = az; }
        if (!nav.isBlocked(bx, bz)) { b.x = bx; b.z = bz; }
      }
    }
    for (const u of units) {
      u.g.position.set(u.x, 0, u.z);
      u.g.visible = (u.team === 'player' || !state.fog || u.spotted) && !u.riding;   // fjender, ingen af dine soldater har opdaget, vises ikke
      u.marker.material.opacity = u.alive ? markerOpacity : 0;
      u.marker.visible = u.alive && markerOpacity > 0.01;
    }
    veh.update(dt, markerOpacity);

    for (const e of units) {
      if (!e.ghost || !e.ghost.visible) continue;
      const k = (now - e.ghostT) / GHOST_LIFE;
      if (k >= 1 || !state.fog) e.ghost.visible = false;
      else e.ghost.material.opacity = 0.9 * (1 - k * k);
    }
    for (const p of sounds) {
      if (!p.s.visible) continue;
      p.t += dt;
      const k = p.t / 6;
      if (k >= 1) { p.s.visible = false; continue; }
      p.s.scale.setScalar(0.022 + 0.03 * Math.min(1, p.t * 1.5));
      p.s.material.opacity = 1 - k * k;
    }
    for (const t of tracers) {
      if (!t.mesh.visible) continue;
      t.d += dt * 420;
      if (t.d >= t.len) { t.mesh.visible = false; continue; }
      t.mesh.position.lerpVectors(t.a, t.b, t.d / t.len);
    }
    for (const p of puffs) {
      if (!p.s.visible) continue;
      p.t += dt;
      const k = p.t / p.life;
      if (k >= 1) { p.s.visible = false; continue; }
      p.s.scale.setScalar(p.size * (p.additive ? 1 : 0.5 + k));
      p.s.material.opacity = (p.additive ? 1 : 0.55) * (1 - k);
      if (!p.additive) p.s.position.y += dt * 1.2;
    }
    if (pingT < 1) {
      pingT = Math.min(1, pingT + dt * 1.6);
      ping.scale.setScalar(1 + pingT * 3.5);
      ping.material.opacity = (1 - pingT) * 0.9;
    }
  }

  function setStance(list, stance) {
    for (const u of list) if (u.alive) u.stance = stance;
  }
  // Hold ild: soldaterne skyder ikke, før ordren hæves (eller fjenden er helt tæt på)
  function setHold(list, on) {
    for (const u of list) if (u.alive) u.hold = on;
  }

  // Døde soldater: grå og mørke, så de skiller sig ud fra levende
  const deadMats = new Map();
  function deadMaterial(m) {
    let d = deadMats.get(m);
    if (!d) { d = m.clone(); d.color = new THREE.Color('#6e6a66'); d.roughness = 1; deadMats.set(m, d); }
    return d;
  }
  // from = skytten eller { x, z, blast } for en eksplosion: afgør hvilken vej soldaten falder
  function kill(u, quiet = false, from = null) {
    u.alive = false;
    u.mission = null; u.board = null; u.vtarget = null;
    if (u.tube) u.tube.visible = false;
    vacate(u, true);
    u.deadProne = u.anim.prone > 0.5 ? 1 : 0;
    u.deadRoll = rand() < 0.5 ? -1 : 1;
    u.deadKind = 0; u.deadFace = u.face; u.throwX = u.throwZ = u.throwH = 0; u.spin = (rand() - 0.5) * 1.1;
    u.deadVar = (rand() * 12) | 0;
    if (from && !u.deadProne) {
      // skudt forfra: bagover. Bagfra: forover. Fra siden (eller knælende): synker sammen væk fra skuddet.
      const off = angDiff(u.face, Math.atan2(from.x - u.x, from.z - u.z)), ab = Math.abs(off);
      u.deadKind = ab < 1.0 ? 0 : ab > 2.2 ? 1 : 2;
      if (u.deadKind === 2) u.deadRoll = off > 0 ? 1 : -1;
      else if (u.anim.kneel > 0.5 || rand() < 0.22) u.deadKind = 2;
      if (from.blast) {
        const d = Math.hypot(u.x - from.x, u.z - from.z) || 1, push = from.blast * (2 + rand() * 3) * clamp(1.15 - d / 10, 0.25, 1);
        const tx = ((u.x - from.x) / d) * push, tz = ((u.z - from.z) / d) * push;
        if (!u.inB && !nav.isBlocked(u.x + tx, u.z + tz) && nav.rayHit(u.x, u.z, u.x + tx, u.z + tz, 0, 0) >= 1) { u.throwX = tx; u.throwZ = tz; u.throwH = 0.6 + push * 0.4; u.spin = (rand() - 0.5) * 5; u.deadKind = rand() < 0.5 ? 0 : 1; }
      }
    }
    if (u.rig) u.rig.root.traverse((o) => { if (o.isMesh) o.material = deadMaterial(o.material); });
    u.path = null;
    u.target = null;
    u.queue.length = 0;
    u.broken = false;
    u.cone.visible = false;
    setGhost(u, false);
    // kammerater tæt på rystes af tabet
    if (!quiet) for (const o of units) if (o !== u && o.team === u.team && (o.x - u.x) ** 2 + (o.z - u.z) ** 2 < DEATH_R * DEATH_R) addShock(o, SHOCK_DEATH);
    u.spotted = true;          // den faldne bliver liggende synligt
    u.suppRing.visible = false;
    setSelected(u, false);
    u.ring.visible = false;
    u.marker.visible = false;
  }

  // ---------- Gem og hent slaget ----------
  // Soldaterne skabes altid i samme rækkefølge, så de gemmes blot som en liste i den orden.
  const r1 = (v) => Math.round(v * 10) / 10;
  function save() {
    const bi = new Map(world.buildings.map((b, i) => [b, i]));
    return {
      v: 1, now, state: { ...state },
      units: units.map((u) => {
        const o = { x: r1(u.x), z: r1(u.z), f: Math.round(u.face * 100) / 100, hp: u.hp, a: u.alive ? 1 : 0 };
        if (!u.alive) { o.dp = u.deadProne; o.dr = u.deadRoll; if (u.deadKind) o.dk = u.deadKind; o.dv = u.deadVar; o.ds = Math.round(u.spin * 100) / 100; return o; }
        if (u.hasAT) o.at = u.at;
        o.gr = [u.frags, u.smokes];
        if (u.group) o.g = u.group;
        if (u.stance) o.st = u.stance;
        if (u.hold) o.h = 1;
        if (u.role === 'mortar') o.am = u.ammo;
        if (u.broken) o.br = 1;
        if (u.shock > 0.01) o.sh = Math.round(u.shock * 100) / 100;
        if (u.supp > 0.01) o.su = Math.round(u.supp * 100) / 100;
        if (u.path && u.dest) o.d = u.dest.map(r1);
        if (u.queue.length) o.q = u.queue.map((q) => q.map(r1));
        if (u.mission) o.m = [r1(u.mission.x), r1(u.mission.z), u.mission.left];
        const inn = u.in ? { b: u.inB, s: u.in } : u.enter ? { b: u.enter.b, s: u.enter.slot } : null;
        if (inn) o.in = [bi.get(inn.b), slotsOf(inn.b).indexOf(inn.s), u.in ? 1 : 0];
        return o;
      }),
      burning: burning.map((b) => [bi.get(b), Math.round(b.fire.t * 10) / 10]),
      burnt: burnt.map((b) => bi.get(b)),
      craters: addCrater.save(),
      scars: world.saveScars(), marks: marks.save(), smokes: smokes.map((s) => [r1(s.x), r1(s.z), r1(s.t)]),
      veh: veh.save(),
      squads: enemySquads.map((q) => (q.marching && q.goal ? q.goal.map(r1) : 0)),
    };
  }
  function load(d) {
    if (!d || d.v !== 1 || !d.units || d.units.length !== units.length) return false;
    now = d.now || 0;
    const B = world.buildings;
    for (const i of d.burnt || []) {
      const b = B[i];
      if (!b) continue;
      b.ruin = true; b.burnt = true; b.char = 1;
      burnt.push(b);
      b.soot = new THREE.Mesh(footRibbon(b), sootMat); b.soot.renderOrder = 2; scene.add(b.soot);
      world.rebuildBuilding(b);
    }
    for (const [i, t] of d.burning || []) {
      const b = B[i];
      if (!b) continue;
      ignite(b, t);
      if (t >= MORTAR.burn * COLLAPSE) { b.ruin = true; charBuilding(b, 1); world.rebuildBuilding(b); b.fire.glow.position.y = b.o.wallH * 0.4; }
      else charBuilding(b, Math.min(1, t / (MORTAR.burn * COLLAPSE)));
    }
    addCrater.load(d.craters || []);
    world.loadScars(d.scars || []);
    for (const s of d.smokes || []) popSmoke(s[0], s[1], s[2]);
    marks.load(d.marks || {}, (x, y, z, ang) => {
      const b = buildingAt(x - Math.sin(ang) * 0.5, z - Math.cos(ang) * 0.5, 0);
      if (b && d.marks.g) { const w = wallAt(b, x, z), pane = w && windowAt(b, w, y); if (pane) (b.broken || (b.broken = new Set())).add(pane.key); }
      return b;
    });
    d.units.forEach((o, i) => {
      const u = units[i];
      u.x = o.x; u.z = o.z; u.face = u.faceTo = u.baseFace = o.f; u.body.rotation.y = o.f; u.hp = o.hp;
      if (!o.a) {
        u.anim.prone = o.dp; kill(u, true);
        u.deadProne = o.dp; u.deadRoll = o.dr; u.deadKind = o.dk || 0; u.fall = 0.97;
        if (o.dv !== undefined) { u.deadVar = o.dv; u.spin = o.ds || 0; }
        u.at = 0;
        return;
      }
      u.group = o.g || 0; u.stance = o.st || 0; u.hold = !!o.h; u.broken = !!o.br; u.shock = o.sh || 0; u.supp = o.su || 0;
      if (o.am !== undefined) u.ammo = o.am;
      if (o.gr) { u.frags = o.gr[0]; u.smokes = o.gr[1]; }
      if (o.at !== undefined && u.hasAT) { u.at = o.at; if (u.launcher) u.launcher.visible = u.at > 0; }
      if (u.group) setGroup([u], u.group);
      if (u.stance === 2) u.anim.prone = 1; else if (u.stance === 1) u.anim.kneel = 1;
      if (o.m) u.mission = { x: o.m[0], z: o.m[1], left: o.m[2] };
      if (o.in && B[o.in[0]] && !B[o.in[0]].fire && !B[o.in[0]].burnt) {
        const b = B[o.in[0]], s = slotsOf(b)[o.in[1]];
        if (s && !s.taken) {
          s.taken = u; u.enter = { b, slot: s };
          if (o.in[2]) { enterNow(u); return; }
          const [dx, dz] = doorOf(s), path = nav.findPath(u.x, u.z, dx, dz);
          u.dest = [dx, dz];
          if (path) { u.path = path; u.pi = 0; } else enterNow(u);
          return;
        }
      }
      if (o.q) u.queue = o.q;
      if (o.d) {
        const path = nav.findPath(u.x, u.z, o.d[0], o.d[1]);
        if (path) { u.path = path; u.pi = 0; u.dest = o.d; }
      }
    });
    veh.load(d.veh);
    (d.squads || []).forEach((g, i) => { if (g && enemySquads[i]) { enemySquads[i].goal = g; enemySquads[i].marching = true; } });
    for (const k of ['combat', 'fog', 'fires', 'breaks', 'rallies', 'heard', 'ghosts']) if (k in (d.state || {})) state[k] = d.state[k];
    return true;
  }

  // ---------- Køretøjer ----------
  veh = createVehicles({
    scene, nav, rand, units, world, state, W: ROLES.apc, accent: { player: TEAMS.player.accent, enemy: TEAMS.enemy.accent }, markerFor,
    release, select: setSelected, now: () => now, fire, kill, addShock, blastFx, wrecks, sound: snd, blast: (x, z, p) => { if (api.onBlast) api.onBlast(x, z, p); },
    sees, coverOf, suppress, tracer, puff, wallMark, nearCam, squads: enemySquads,
  });
  {
    // vognene holder på vejen ved hver sin styrke: dine bag kompagniet, fjendens ved hver sin gruppe
    const parked = [];
    const park = (team, cx, cz, face, min, squadI = -1) => {
      let best = null, bd = Infinity;
      for (const v of verts) {
        const d = Math.hypot(v[0] - cx, v[1] - cz);
        if (d < min || d >= bd || parked.some((p) => Math.hypot(p[0] - v[0], p[1] - v[1]) < 10)) continue;
        if (units.some((u) => (u.x - v[0]) ** 2 + (u.z - v[1]) ** 2 < 36)) continue;
        bd = d; best = v;
      }
      if (!best) return;
      parked.push(best);
      veh.make(team, best[0], best[1], face, squadI);
    };
    const nOf = (c) => (c >= 12 ? Math.max(1, Math.round(c / APC.per)) : 0);
    const toFoe = Math.atan2(enemyBase[0] - start[0], enemyBase[1] - start[1]);
    for (let i = 0; i < nOf(counts.player); i++) park('player', start[0], start[1], toFoe, 16);
    const ne = nOf(counts.enemy);
    for (let i = 0; i < ne; i++) { const si = Math.floor((i * spots.length) / ne), sp = spots[si]; park('enemy', sp[0], sp[1], Math.atan2(start[0] - sp[0], start[1] - sp[1]), 8, si); }
  }
  // Hvor mange er tilbage, og hvor mange er faldet? { player: { alive, dead, apc, apcLost }, enemy: { ... } }
  function tally() {
    const t = { player: { alive: 0, dead: 0, apc: 0, apcLost: 0 }, enemy: { alive: 0, dead: 0, apc: 0, apcLost: 0 } };
    for (const u of units) t[u.team][u.alive ? 'alive' : 'dead']++;
    for (const v of veh.list) t[v.team][v.alive ? 'apc' : 'apcLost']++;
    return t;
  }

  Object.assign(api, { units, vehicles: veh.list, board: veh.board, unload: veh.unload, tally, nearestFire, update, order, garrison, pickBuilding, aim, fireMission, throwOrder, ignite, explode, face, setSelected, setStance, setHold, setGroup, setModel, state, start, save, load });
  return api;
}
