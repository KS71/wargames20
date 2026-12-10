import * as THREE from 'three';
import { rng, clamp, lerp, smoothstep, initMap } from './util.js';
import { createWorld } from './world.js';
import { buildNav } from './nav.js';
import { createUnits, STANCES, ROLES, MORTAR, GRENADE, SMOKESCREEN, AT } from './units.js';
import { APC } from './vehicles.js';
import { createSound } from './sound.js';
import { createPost } from './post.js';
import { loadSoldier } from './soldier.js';
import { wind } from './scenery.js';

const data = window.MAP_DATA;
const M = initMap(data);   // kortets ramme og flisegitter (vender også y mod nord til z mod syd)

const params = new URLSearchParams(location.search);
const rand = rng(20261206);

// ---------- Renderer og scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
document.getElementById('view').appendChild(renderer.domElement);
const canvas = renderer.domElement;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#171b20');
const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 4, 40000);

scene.add(new THREE.HemisphereLight('#cfe0ff', '#6f6a58', 1.05));
const sun = new THREE.DirectionalLight('#ffeacc', 3.6);
const SUN_DIR = new THREE.Vector3(-0.62, 0.6, 0.5).normalize();
sun.castShadow = true;
const SM = parseInt(params.get('sm') ?? '2048');
sun.shadow.mapSize.set(SM, SM);
if (params.has("st")) renderer.shadowMap.type = [THREE.BasicShadowMap, THREE.PCFShadowMap, THREE.PCFSoftShadowMap, THREE.VSMShadowMap][+params.get("st")];
sun.shadow.bias = parseFloat(params.get('sb') ?? '-0.00012');
sun.shadow.normalBias = 0.12;
sun.shadow.radius = 2.5;
scene.add(sun, sun.target);

// ---------- Verden ----------
const world = createWorld(scene, data, M, renderer, rand);
const slab = new THREE.Mesh(new THREE.BoxGeometry(M.w, 60, M.h), new THREE.MeshStandardMaterial({ color: '#2b2622', roughness: 1 }));
slab.position.set(M.cx, -30.6, M.cz);
scene.add(slab);

const nav = buildNav(M, data, world.buildings);
// Styrkerne vælges i panelet øverst; "Start forfra" genindlæser siden med de valgte tal
const count = (key, def) => { const v = parseInt(params.get(key) ?? ''); return Number.isFinite(v) ? clamp(v, 1, 500) : def; };
// Slaget gemmes i browseren, så det fortsætter, når siden åbnes igen. Afprøvninger gemmer ikke.
const SAVE_KEY = 'wg-save';
const testing = ['debug', 'auto', 'house', 'swap', 'blasts', 'burn'].some((k) => params.has(k)) && !params.has('keep');   // keep=1: afprøvning med gem
let saved = null;
if (!testing) try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch {}
// uden valg i adressen fortsætter det gemte slag med de styrker, det blev startet med
const pick = (key, sk) => (params.has(key) || !saved ? params.get(key) : saved.counts[sk]);
const counts = {
  player: params.has('egne') || !saved ? count('egne', 100) : saved.counts.player,
  enemy: params.has('fjender') || !saved ? count('fjender', 100) : saved.counts.enemy,
  side: pick('start', 'side') === 'syd' ? 'syd' : 'nord',
  mode: pick('fjende', 'mode') === 'forsvar' ? 'forsvar' : 'angreb',
};
const army = createUnits(scene, nav, data, rand, M, world, counts);
const same = saved && ['player', 'enemy', 'side', 'mode'].every((k) => saved.counts[k] === counts[k]);
const resumed = same && army.load(saved.battle);
{
  const $ = (id) => document.getElementById(id);
  const el = $('setup'), own = $('nOwn'), foe = $('nFoe'), ownR = $('nOwnR'), foeR = $('nFoeR');
  let side = counts.side, mode = counts.mode;
  const fix = (v, def) => clamp(parseInt(v) || def, 1, 500);
  own.value = ownR.value = counts.player; foe.value = foeR.value = counts.enemy;
  for (const [num, rng] of [[own, ownR], [foe, foeR]]) {
    num.addEventListener('input', () => { rng.value = num.value; });
    rng.addEventListener('input', () => { num.value = rng.value; });
  }
  // det igangværende slag vises i den lukkede bjælke
  $('sumOwn').textContent = counts.player; $('sumFoe').textContent = counts.enemy;
  $('sumText').textContent = `· du i ${counts.side} · fjenden ${counts.mode === 'forsvar' ? 'forsvarer' : 'angriber'}`;
  $('setupToggle').addEventListener('click', () => el.classList.toggle('open'));
  if (params.has('menu')) el.classList.add('open');

  // Minikort: kommunens omrids, hvor man klikker på den ende, man vil starte i
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const p of data.boundary) for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); }
  const pad = 420, W = x1 - x0 + pad * 2, H = z1 - z0 + pad * 2, zm = (z0 + z1) / 2;
  const land = data.boundary.map((p) => { const k = Math.max(1, Math.floor(p.length / 2 / 240)); let d = ''; for (let i = 0; i < p.length; i += 2 * k) d += (d ? 'L' : 'M') + Math.round(p[i]) + ' ' + Math.round(p[i + 1]); return d + 'Z'; }).join('');
  // et punkt midt i kommunen i den givne højde (0 = nord, 1 = syd)
  const spot = (t) => { const z = z0 + (z1 - z0) * t; let sx = 0, n = 0; for (const p of data.boundary) for (let i = 0; i < p.length; i += 2) if (Math.abs(p[i + 1] - z) < (z1 - z0) * 0.1) { sx += p[i]; n++; } return [n ? sx / n : (x0 + x1) / 2, z]; };
  const N = spot(0.15), S = spot(0.85);
  $('minimap').innerHTML = `<svg viewBox="${x0 - pad} ${z0 - pad} ${W} ${H}"><defs><marker id="mh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff8f84"/></marker></defs>` +
    `<path class="land" d="${land}"/>` +
    `<rect class="half" data-side="nord" x="${x0 - pad}" y="${z0 - pad}" width="${W}" height="${zm - z0 + pad}"/><rect class="half" data-side="syd" x="${x0 - pad}" y="${zm}" width="${W}" height="${z1 - zm + pad}"/>` +
    `<text x="${x0 - pad + 120}" y="${z0 - pad + 640}">N</text><text x="${x0 - pad + 120}" y="${z1 + pad - 160}">S</text>` +
    `<line class="march" stroke="#ff8f84" stroke-width="110" stroke-dasharray="260 200" marker-end="url(#mh)"/><circle class="guard" r="900" fill="rgba(255,143,132,0.12)" stroke="#ff8f84" stroke-width="80" stroke-dasharray="220 180"/>` +
    `<circle class="dot foe" r="330" fill="#ff8f84" stroke="#10151a" stroke-width="90"/><circle class="dot own" r="330" fill="#8dc4ff" stroke="#10151a" stroke-width="90"/></svg>`;
  const svg = $('minimap').firstChild, q = (c) => svg.querySelector(c);
  const paint = () => {
    const me = side === 'syd' ? S : N, them = side === 'syd' ? N : S;
    q('.dot.own').setAttribute('cx', me[0]); q('.dot.own').setAttribute('cy', me[1]);
    q('.dot.foe').setAttribute('cx', them[0]); q('.dot.foe').setAttribute('cy', them[1]);
    q('.guard').setAttribute('cx', them[0]); q('.guard').setAttribute('cy', them[1]);
    q('.guard').style.display = mode === 'forsvar' ? '' : 'none';
    const m = q('.march'), t = 0.82;
    m.setAttribute('x1', them[0]); m.setAttribute('y1', them[1] + Math.sign(me[1] - them[1]) * 500);
    m.setAttribute('x2', them[0] + (me[0] - them[0]) * t); m.setAttribute('y2', them[1] + (me[1] - them[1]) * t);
    m.style.display = mode === 'forsvar' ? 'none' : '';
    el.querySelectorAll('[data-side]').forEach((b) => b.classList.toggle('on', b.dataset.side === side));
    el.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
    $('sideText').textContent = side === 'syd' ? 'Du starter i syd' : 'Du starter i nord';
  };
  paint();
  const restart = () => {
    stopSaving = true;
    try { localStorage.removeItem(SAVE_KEY); } catch {}
    const p = new URLSearchParams(location.search);
    p.set('egne', fix(own.value, counts.player)); p.set('fjender', fix(foe.value, counts.enemy));
    p.set('start', side); p.set('fjende', mode);
    location.search = p.toString();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-side], [data-mode], [data-step]');
    if (!b) return;
    if (b.dataset.side) side = b.dataset.side;
    if (b.dataset.mode) mode = b.dataset.mode;
    if (b.dataset.step) { const num = $(b.dataset.for); num.value = fix(Math.round((fix(num.value, 1) + +b.dataset.step) / 10) * 10, 1); $(b.dataset.for + 'R').value = num.value; }
    paint();
  });
  $('restart').addEventListener('click', restart);
  // tasterne må ikke nå spillets genveje (tal vælger grupper, WASD flytter kortet), mens man skriver
  el.addEventListener('keydown', (e) => { if (e.code === 'Enter' && e.target.tagName === 'INPUT') restart(); e.stopPropagation(); });
  el.addEventListener('keyup', (e) => e.stopPropagation());

  // Hjælpen kan foldes sammen; valget huskes i browseren
  const help = $('help');
  try { if (localStorage.getItem('wg-help') === '0') help.classList.add('closed'); } catch {}
  $('helpToggle').addEventListener('click', () => { const c = help.classList.toggle('closed'); try { localStorage.setItem('wg-help', c ? '0' : '1'); } catch {} });
}
// dine soldater og dine vogne; begge kan vælges og få ordrer
const players = [...army.units.filter((u) => u.team === 'player'), ...army.vehicles.filter((v) => v.team === 'player')];
const ownVehicles = players.filter((u) => u.isVehicle);

// ---------- Efterbehandling ----------
// Kan slås fra med knappen "Effekter" (eller ?fx=0), hvis maskinen ikke kan følge med
const post = createPost(renderer, scene, camera);
renderer.info.autoReset = false;
let fxOn = true;
try { fxOn = localStorage.getItem('wg-fx') !== '0'; } catch {}
if (params.has('fx')) fxOn = params.get('fx') !== '0';
if (params.has('nohud')) document.body.classList.add('nohud');      // afprøvning: billeder uden paneler
// eksplosioner tæt på ryster kameraet
let shake = 0;
army.onBlast = (x, z, power) => {
  const k = power * clamp(1 - Math.hypot(x - cam.x, z - cam.z) / (cam.dist * 1.5 + 80), 0, 1);
  shake = Math.min(1.3, shake + k * 0.9);
  post.flash(k * 0.3);
};
const stats = { buildings: world.buildings.length, ...nav.stats() };

// ---------- Lyd ----------
// Mens slaget spoles frem (efter en pause i en skjult fane), er der stille
const sound = createSound();
army.onSound = (kind, x, z, vol) => { if (owed < 1.5 && !paused) sound.play(kind, x, z, vol); };

// ---------- Kamera ----------
const cam = {
  x: army.start[0], z: army.start[1],
  dist: parseFloat(params.get('zoom') ?? '260'), want: 0,
  yaw: parseFloat(params.get('yaw') ?? '0'), wantYaw: 0,
};
// et gemt slag åbner, hvor kameraet var
if (resumed && saved.cam && !params.has('x')) Object.assign(cam, saved.cam);
if (params.has('x')) cam.x = parseFloat(params.get('x'));
if (params.has('z')) cam.z = parseFloat(params.get('z'));
cam.want = cam.dist; cam.wantYaw = cam.yaw;
const MIN_DIST = 38, MAX_DIST = Math.max(M.w, M.h) * 1.9;
const clampX = (x) => clamp(x, M.x0, M.x1), clampZ = (z) => clamp(z, M.z0, M.z1);

function placeCamera() {
  const el = lerp(47, 70, smoothstep(60, 1000, cam.dist)) * (Math.PI / 180);
  const h = Math.cos(el) * cam.dist;
  camera.position.set(cam.x + Math.sin(cam.yaw) * h, Math.sin(el) * cam.dist, cam.z + Math.cos(cam.yaw) * h);
  camera.lookAt(cam.x, 0, cam.z);
  const near = Math.max(4, cam.dist * 0.08);
  if (Math.abs(camera.near - near) > near * 0.2) { camera.near = near; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld();
}

const sRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), SUN_DIR).normalize();
const sUp = new THREE.Vector3().crossVectors(SUN_DIR, sRight).normalize();
const tmp = new THREE.Vector3();
let shadowExt = 0;
function placeSun() {
  sun.castShadow = cam.dist < 2800;
  const want = clamp(cam.dist * 0.8, 60, 760);
  const ext = 60 * Math.pow(1.3, Math.ceil(Math.log(want / 60) / Math.log(1.3)));
  const sc = sun.shadow.camera;
  if (ext !== shadowExt) {
    shadowExt = ext;
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext;
    sc.near = 10; sc.far = 3200;
    sc.updateProjectionMatrix();
  }
  // lås skyggekortet til hele texels, så skyggerne ikke flimrer når kameraet flyttes
  const texel = (ext * 2) / sun.shadow.mapSize.x;
  tmp.set(cam.x, 0, cam.z);
  const a = Math.round(tmp.dot(sRight) / texel) * texel, b = Math.round(tmp.dot(sUp) / texel) * texel, c = tmp.dot(SUN_DIR);
  sun.target.position.set(0, 0, 0).addScaledVector(sRight, a).addScaledVector(sUp, b).addScaledVector(SUN_DIR, c);
  sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 1500);
}

const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2();
function groundAt(px, py) {
  ndc.set((px / window.innerWidth) * 2 - 1, -(py / window.innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const p = new THREE.Vector3();
  return ray.ray.intersectPlane(plane, p) ? p : null;
}
// hvor stor en vogn er på skærmen (pixels fra midten), og hvilken af dine vogne musen peger på
function vehicleRadius(v) { return clamp((3.6 * window.innerHeight) / (0.536 * camera.position.distanceTo(tmp.set(v.x, 1.2, v.z))), 24, 240); }
function vehicleAt(px, py) {
  for (const v of ownVehicles) {
    if (!v.alive) continue;
    const r = vehicleRadius(v), [sx, sy, ok] = screenOf(v);
    if (ok && Math.hypot(sx - px, sy - py) < r) return v;
  }
  return null;
}
function screenOf(u) {
  tmp.set(u.x, 1.2, u.z).project(camera);
  return [(tmp.x + 1) * 0.5 * window.innerWidth, (1 - tmp.y) * 0.5 * window.innerHeight, tmp.z < 1];
}

// ---------- Styring ----------
const boxEl = document.getElementById('selbox'), infoEl = document.getElementById('sel');
const selected = () => players.filter((u) => u.selected);
const stanceBtns = [...document.querySelectorAll('#stance button')].slice(0, 3);
function setStance(i) { army.setStance(selected(), i); refreshInfo(); }
stanceBtns.forEach((b, i) => b.addEventListener('click', () => setStance(i)));
const holdBtn = document.getElementById('hold'), unloadBtn = document.getElementById('unload');
function unload() { const n = army.unload(selected().filter((u) => u.isVehicle)); refreshInfo(); if (n) { infoEl.textContent = `${n} soldater er steget ud`; setTimeout(() => { if (!aimMode) refreshInfo(); }, 2500); } }
unloadBtn.addEventListener('click', unload);
function toggleHold() { const sel = selected(); army.setHold(sel, !(sel.length && sel.every((u) => u.hold))); refreshInfo(); }
holdBtn.addEventListener('click', toggleHold);
// Sigte: morter (G), håndgranat (T) eller røg (R). Knappen slår sigtet til; næste venstreklik på kortet er målet
const aimBtns = { mortar: document.getElementById('mortar'), frag: document.getElementById('frag'), smoke: document.getElementById('smoke') };
const mortarBtn = aimBtns.mortar;
const canAim = { mortar: (u) => u.alive && u.role === 'mortar', frag: (u) => u.alive && u.frags > 0, smoke: (u) => u.alive && u.smokes > 0 };
const aimHelp = {
  mortar: `Vælg mål: klik på kortet (${MORTAR.min}–${MORTAR.max} m). Granaterne lander tilfældigt i cirklen. Esc fortryder.`,
  frag: `Håndgranat: klik på et mål højst ${GRENADE.range} m fra de valgte soldater. Den kan kastes ind ad vinduet på et hus tæt på. Esc fortryder.`,
  smoke: `Røg: klik hvor røgen skal ligge (højst ${SMOKESCREEN.range} m væk). Ingen kan se eller skyde gennem skyen. Esc fortryder.`,
};
let aimMode = null;
function setAim(mode) {
  aimMode = mode && selected().some(canAim[mode]) ? mode : null;
  for (const k in aimBtns) aimBtns[k].classList.toggle('on', aimMode === k);
  canvas.style.cursor = '';
  if (aimMode) { const p = groundAt(mouse.x, mouse.y); army.aim(selected(), p?.x, p?.z, aimMode); infoEl.textContent = aimHelp[aimMode]; }
  else { army.aim([]); refreshInfo(); }
}
for (const k in aimBtns) aimBtns[k].addEventListener('click', () => setAim(aimMode === k ? null : k));
function fireAim(p, keep) {
  if (aimMode === 'mortar') return fireMortars(p, keep);
  const smoke = aimMode === 'smoke', what = smoke ? 'røggranat' : 'håndgranat';
  // peger musen på et hus, kastes håndgranaten ind i det (ellers ville klikket ramme jorden bag huset)
  const house = smoke ? null : army.pickBuilding(ray.ray.origin, ray.ray.direction);
  const r = army.throwOrder(selected(), house ? house.x : p.x, house ? house.z : p.z, aimMode);
  if (!keep || !r.thrown) setAim(null);
  infoEl.textContent = r.thrown ? `${r.thrown} ${what}${r.thrown > 1 ? 'er' : ''} kastet`
    : r.have ? `Ingen af de valgte kan kaste dertil (højst ${smoke ? SMOKESCREEN.range : GRENADE.range} m${smoke ? '' : `, mindst ${GRENADE.min} m`})` : `De valgte har ingen ${what}er tilbage`;
  setTimeout(() => { if (!aimMode) refreshInfo(); }, 3000);
}
function fireMortars(p, keep) {
  const r = army.fireMission(selected(), p.x, p.z);
  if (!keep || !r.firing) setAim(null);
  const why = r.far ? 'målet er for langt væk' : r.near ? 'målet er for tæt på' : r.housed ? 'morterer kan ikke skyde inde fra et hus' : r.empty ? 'ikke flere granater' : '';
  infoEl.textContent = r.firing ? `${r.firing} ${r.firing === 1 ? 'morter' : 'morterer'} skyder${why ? ` – resten kan ikke: ${why}` : ''}` : `Ingen morterer kan skyde: ${why}`;
  setTimeout(() => { if (!aimMode) refreshInfo(); }, 3000);
}
function refreshInfo() {
  const n = selected().length, alive = players.filter((u) => u.alive && !u.isVehicle).length;
  const sel = selected();
  const same = n && sel.every((u) => u.stance === sel[0].stance) ? ` (${STANCES[sel[0].stance]})` : '';
  const roles = Object.keys(ROLES).map((r) => [sel.filter((u) => u.role === r).length, ROLES[r].name]).filter(([c]) => c).map(([c, name]) => `${c} ${name}`).join(', ');
  const pinned = sel.filter((u) => u.supp >= 0.65 && !u.broken).length;
  const fled = sel.filter((u) => u.broken).length;
  const allHold = n > 0 && sel.every((u) => u.hold);
  const housed = sel.filter((u) => u.in).length;
  const tubes = sel.filter((u) => u.role === 'mortar'), shells = tubes.reduce((a, u) => a + u.ammo, 0);
  mortarBtn.classList.toggle('none', !tubes.length);
  for (const [k, key] of [['frag', 'frags'], ['smoke', 'smokes']]) {
    const c = sel.reduce((a, u) => a + (u.alive ? u[key] : 0), 0);
    aimBtns[k].classList.toggle('none', !c);
    aimBtns[k].querySelector('.cnt').textContent = c || '';
  }
  const rockets = sel.reduce((a, u) => a + (u.alive ? u.at : 0), 0);
  const aboard = sel.reduce((a, u) => a + (u.isVehicle && u.alive ? u.riders.length : 0), 0), wagons = sel.filter((u) => u.isVehicle && u.alive).length;
  unloadBtn.classList.toggle('none', !aboard);
  unloadBtn.querySelector('.cnt').textContent = aboard || '';
  if (aimMode && !sel.some(canAim[aimMode])) return setAim(null);
  if (!aimMode) infoEl.textContent = n ? `${roles}${same}${allHold ? ' · holder ilden' : ''}${pinned ? ` · ${pinned} nedkæmpet` : ''}${fled ? ` · ${fled} på flugt` : ''}${housed ? ` · ${housed} i hus` : ''}${tubes.length ? ` · ${shells} granater` : ''}${rockets ? ` · ${rockets} panserværnsraketter` : ''}${wagons ? ` · ${aboard} af ${wagons * APC.seats} pladser i brug` : ''} – højreklik for at flytte` : `${alive} soldater – klik på en soldat, eller hold Shift og træk en ramme`;
  holdBtn.classList.toggle('on', allHold);
  stanceBtns.forEach((b, i) => b.classList.toggle('on', n > 0 && sel.every((u) => u.stance === i)));
  refreshGroups();
}
function selectOnly(list, additive) {
  if (!additive) for (const u of players) army.setSelected(u, false);
  for (const u of list) army.setSelected(u, true);
  refreshInfo();
}

// ---------- Grupper på tasterne 1-9 ----------
const groupsEl = document.getElementById('groups'), composeEl = document.getElementById('compose');
const SHORT = { rifle: 'R', mg: 'M', sniper: 'F', mortar: 'Mo', apc: 'PMV' };
const members = (n) => players.filter((u) => u.alive && u.group === n);
let groupsKey = '';
function refreshGroups() {
  const sel = selected();
  const rows = [];
  for (let n = 1; n <= 9; n++) {
    const m = members(n);
    if (!m.length) continue;
    const comp = Object.keys(ROLES).map((r) => [m.filter((u) => u.role === r).length, SHORT[r]]).filter(([c]) => c).map(([c, s]) => c + s).join(' ');
    const on = sel.length === m.length && m.every((u) => u.selected);
    const fled = m.filter((u) => u.broken).length;
    rows.push([n, comp, on, fled]);
  }
  const key = JSON.stringify(rows) + (sel.length > 0);
  if (key === groupsKey) return;
  groupsKey = key;
  groupsEl.innerHTML = rows.map(([n, comp, on, fled]) =>
    `<span class="chip${on ? ' on' : ''}${fled ? ' fled' : ''}" data-n="${n}"><b>${n}</b><span>${comp}</span>` +
    `<i data-add="${n}" title="Læg de valgte soldater i gruppe ${n}">+</i><i data-del="${n}" title="Opløs gruppe ${n}">×</i></span>`).join('') +
    `<span class="chip new" id="newgroup" title="Sammensæt en gruppe">+ Ny gruppe</span>`;
}
function selectGroup(n, additive) { const m = members(n); if (m.length) selectOnly(m, additive); return m; }
function jumpTo(list) {
  if (!list.length) return;
  cam.x = clampX(list.reduce((s, u) => s + u.x, 0) / list.length);
  cam.z = clampZ(list.reduce((s, u) => s + u.z, 0) / list.length);
}
function makeGroup(n, list, add) {
  if (!add) army.setGroup(players.filter((u) => u.group === n), 0);
  army.setGroup(list, n);
  refreshInfo();
}
const freeKey = () => { for (let n = 1; n <= 9; n++) if (!members(n).length) return n; return 9; };
groupsEl.addEventListener('click', (e) => {
  const t = e.target;
  if (t.dataset.add) return makeGroup(+t.dataset.add, selected(), true);
  if (t.dataset.del) { army.setGroup(players.filter((u) => u.group === +t.dataset.del), 0); return refreshInfo(); }
  if (t.closest('#newgroup')) return openCompose();
  const chip = t.closest('.chip');
  if (chip) selectGroup(+chip.dataset.n, e.shiftKey);
});
groupsEl.addEventListener('dblclick', (e) => { const chip = e.target.closest('.chip[data-n]'); if (chip) jumpTo(members(+chip.dataset.n)); });

// Sammensæt en gruppe: vælg antal af hver slags. Der tages fra de valgte soldater,
// eller fra dem uden gruppe, hvis ingen er valgt. De nærmeste midten af skærmen tages først.
let pool = [];
function openCompose(src) {
  const free = players.filter((u) => u.alive && !u.group && !u.broken);
  const sel = selected().filter((u) => !u.broken);
  // som udgangspunkt tages der fra soldater uden gruppe; de valgte bruges kun, hvis de selv er uden gruppe
  src ??= sel.length && sel.every((u) => !u.group) ? 'sel' : 'free';
  if (src === 'sel' && !sel.length) src = 'free';
  pool = src === 'sel' ? sel : free;
  pool.sort((a, b) => Math.hypot(a.x - cam.x, a.z - cam.z) - Math.hypot(b.x - cam.x, b.z - cam.z));
  const n = freeKey();
  composeEl.innerHTML = `<b>Ny gruppe</b><select class="src" data-src>` +
    `<option value="free"${src === 'free' ? ' selected' : ''}>fra soldater uden gruppe (${free.length})</option>` +
    (sel.length ? `<option value="sel"${src === 'sel' ? ' selected' : ''}>fra de valgte soldater (${sel.length})</option>` : '') + `</select>` +
    Object.keys(ROLES).map((r) => { const max = pool.filter((u) => u.role === r).length; return `<label>${ROLES[r].name}<input type="number" data-role="${r}" min="0" max="${max}" value="0"><em>af ${max}</em></label>`; }).join('') +
    `<label>tast<select data-key>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<option${k === n ? ' selected' : ''}>${k}</option>`).join('')}</select><em></em></label>` +
    `<div><button data-ok>Opret</button><button data-cancel>Luk</button></div>`;
  composeEl.style.display = 'block';
  composeEl.querySelector('input').select();
}
composeEl.addEventListener('change', (e) => { if (e.target.dataset.src !== undefined) openCompose(e.target.value); });
composeEl.addEventListener('click', (e) => {
  if (e.target.dataset.cancel !== undefined) composeEl.style.display = 'none';
  if (e.target.dataset.ok === undefined) return;
  const list = [];
  for (const inp of composeEl.querySelectorAll('input')) {
    const want = clamp(parseInt(inp.value) || 0, 0, +inp.max);
    list.push(...pool.filter((u) => u.alive && u.role === inp.dataset.role).slice(0, want));
  }
  composeEl.style.display = 'none';
  if (!list.length) return;
  makeGroup(+composeEl.querySelector('[data-key]').value, list, false);
  selectOnly(list, false);
});
composeEl.addEventListener('keydown', (e) => { if (e.code === 'Enter') composeEl.querySelector('[data-ok]').click(); if (e.code === 'Escape') composeEl.style.display = 'none'; e.stopPropagation(); });
composeEl.addEventListener('keyup', (e) => e.stopPropagation());

let paused = false;
const setTog = (btn, text, on) => { btn.querySelector('em').textContent = text; btn.classList.toggle('off', !on); };
const pauseBtn = document.getElementById('pause');
function togglePause() {
  paused = !paused;
  setTog(pauseBtn, paused ? 'til' : 'fra', paused);
}
pauseBtn.addEventListener('click', togglePause);
// Tempo: der er flere kilometer mellem styrkerne, så marchen kan spoles frem
let tempo = 1;
const tempoBtn = document.getElementById('tempo');
tempoBtn.addEventListener('click', () => {
  tempo = tempo === 1 ? 2 : tempo === 2 ? 4 : 1;
  setTog(tempoBtn, tempo + '×', tempo > 1);
});

let left = null, right = null, mid = null, mouse = { x: 0, y: 0 }, lastGroupKey = { n: 0, t: 0 };
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  // venstre knap: træk flytter kortet, Shift+træk tegner en ramme om soldater
  if (e.button === 0) left = { x: e.clientX, y: e.clientY, drag: false, box: e.shiftKey, anchor: groundAt(e.clientX, e.clientY) };
  else if (e.button === 2) right = { x: e.clientX, y: e.clientY, drag: false, anchor: groundAt(e.clientX, e.clientY) };
  else if (e.button === 1) { mid = { x: e.clientX, yaw: cam.wantYaw }; e.preventDefault(); }
});
canvas.addEventListener('pointermove', (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (aimMode) { const p = groundAt(e.clientX, e.clientY); army.aim(selected(), p?.x, p?.z, aimMode); }
  if (left) {
    if (Math.hypot(e.clientX - left.x, e.clientY - left.y) > 5) left.drag = true;
    if (left.drag && left.box) {
      const x0 = Math.min(left.x, e.clientX), y0 = Math.min(left.y, e.clientY);
      Object.assign(boxEl.style, { display: 'block', left: x0 + 'px', top: y0 + 'px', width: Math.abs(e.clientX - left.x) + 'px', height: Math.abs(e.clientY - left.y) + 'px' });
    } else if (left.drag && left.anchor) {
      canvas.style.cursor = 'grabbing';
      const p = groundAt(e.clientX, e.clientY);
      if (p) { cam.x = clampX(cam.x + left.anchor.x - p.x); cam.z = clampZ(cam.z + left.anchor.z - p.z); placeCamera(); }
    }
  }
  if (right) {
    if (Math.hypot(e.clientX - right.x, e.clientY - right.y) > 5) right.drag = true;
    if (right.drag && right.anchor) {
      const p = groundAt(e.clientX, e.clientY);
      if (p) {
        cam.x = clampX(cam.x + right.anchor.x - p.x);
        cam.z = clampZ(cam.z + right.anchor.z - p.z);
        placeCamera();
      }
    }
  }
  if (mid) cam.wantYaw = mid.yaw - (e.clientX - mid.x) * 0.006;
});
canvas.addEventListener('pointerup', (e) => {
  if (e.button === 0 && left) {
    canvas.style.cursor = '';
    if (aimMode && !left.drag) { const p = groundAt(e.clientX, e.clientY); if (p) fireAim(p, e.shiftKey); }
    else if (left.drag && !left.box) { /* kortet er flyttet; valget af soldater er uændret */ }
    else if (left.drag) {
      const x0 = Math.min(left.x, e.clientX), x1 = Math.max(left.x, e.clientX), y0 = Math.min(left.y, e.clientY), y1 = Math.max(left.y, e.clientY);
      selectOnly(players.filter((u) => { if (!u.alive || u.riding) return false; const [sx, sy, ok] = screenOf(u); return ok && sx >= x0 && sx <= x1 && sy >= y0 && sy <= y1; }), e.ctrlKey);
    } else {
      let best = null, bd = 1;
      for (const u of players) {
        if (!u.alive || u.riding) continue;
        const [sx, sy] = screenOf(u);
        const d = Math.hypot(sx - e.clientX, sy - e.clientY) / (u.isVehicle ? vehicleRadius(u) : 26);      // en vogn er større at ramme
        if (d < bd) { bd = d; best = u; }
      }
      selectOnly(best ? [best] : [], e.shiftKey);
    }
    boxEl.style.display = 'none';
    left = null;
  } else if (e.button === 2 && right) {
    if (!right.drag && aimMode) setAim(null);      // højreklik fortryder sigtet
    else if (!right.drag) {
      const p = groundAt(e.clientX, e.clientY);
      const sel = selected();
      // højreklik på en af dine vogne: de valgte soldater stiger ind
      const wagon = sel.some((u) => !u.isVehicle) ? vehicleAt(e.clientX, e.clientY) : null;
      if (wagon) {
        const r = army.board(sel, wagon);
        infoEl.textContent = r.sent ? `${r.sent} soldater stiger ind${r.left ? ` – ${r.left} er der ikke plads til (${APC.seats} pladser)` : ''}` : `Vognen er fuld (${APC.seats} pladser)`;
        setTimeout(() => { if (!aimMode) refreshInfo(); }, 3000);
        right = null;
        return;
      }
      // højreklik på et hus med vinduer: soldaterne går ind og tager plads ved vinduerne
      const hit = p && sel.length && !e.shiftKey ? army.pickBuilding(ray.ray.origin, ray.ray.direction) : null;
      if (hit) {
        const r = army.garrison(sel, hit.b, hit.x, hit.z);
        refreshInfo();
        if (r.left) { infoEl.textContent = r.slots ? `Huset har ${r.slots} vinduespladser – ${r.left} soldater blev udenfor` : 'Huset har ingen vinduer at stå ved'; setTimeout(refreshInfo, 3000); }
      } else if (p && M.activeAt(p.x, p.z)) army.order(sel, p.x, p.z, e.shiftKey);     // shift: læg rutepunktet i kø
    }
    right = null;
  } else if (e.button === 1) mid = null;
});
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const f = Math.pow(1.0016, e.deltaY);
  const before = cam.want;
  cam.want = clamp(cam.want * f, MIN_DIST, MAX_DIST);
  const k = 1 - cam.want / before;
  const p = groundAt(e.clientX, e.clientY);
  if (p && k > 0) { cam.x = clampX(cam.x + (p.x - cam.x) * k); cam.z = clampZ(cam.z + (p.z - cam.z) * k); }
}, { passive: false });

const keys = new Set();
window.addEventListener('keydown', (e) => {
  keys.add(e.code);
  if (e.code === 'AltLeft') e.preventDefault();     // ellers tager browserens menu fokus
  if (e.code === 'Escape') { if (aimMode) setAim(null); else selectOnly([], false); }
  const am = { KeyG: 'mortar', KeyT: 'frag', KeyR: 'smoke' }[e.code];
  if (am && !e.ctrlKey && !e.altKey) setAim(aimMode === am ? null : am);
  const st = { KeyZ: 0, KeyX: 1, KeyC: 2 }[e.code];
  if (st !== undefined && !e.ctrlKey) setStance(st);
  if (e.code === 'KeyH') toggleHold();
  if (e.code === 'KeyU') unload();
  if (e.code === 'KeyM') toggleSound();
  if (e.code === 'KeyP') togglePause();
  if (e.code === 'KeyF') { const p = groundAt(mouse.x, mouse.y); if (p) army.face(selected(), p.x, p.z); }
  // grupper: tal vælger (to tryk hopper derhen), Alt+tal laver gruppen af de valgte, Shift+tal lægger de valgte til
  const g = /^(Digit|Numpad)([1-9])$/.exec(e.code);
  if (g) {
    const n = +g[2];
    e.preventDefault();
    if (e.altKey || e.ctrlKey) makeGroup(n, selected(), false);
    else if (e.shiftKey) makeGroup(n, selected(), true);
    else {
      const m = selectGroup(n, false), t = performance.now();
      if (lastGroupKey.n === n && t - lastGroupKey.t < 400) jumpTo(m);
      lastGroupKey = { n, t };
    }
  }
  if (e.code === 'KeyA' && e.ctrlKey) { e.preventDefault(); selectOnly(players.filter((u) => u.alive), false); }
  if (e.code === 'Space') { e.preventDefault(); const s = selected()[0] ?? players.find((u) => u.alive); if (s) { cam.x = s.x; cam.z = s.z; } }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  post.setSize();
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
const sndBtn = document.getElementById('snd');
function toggleSound() { setTog(sndBtn, sound.toggle() ? 'til' : 'fra', sound.on); }
sndBtn.addEventListener('click', toggleSound);
setTog(sndBtn, sound.on ? 'til' : 'fra', sound.on);
// ---------- Tabstal øverst ----------
const scoreEl = document.getElementById('score');
let scoreKey = '';
function refreshScore() {
  const t = army.tally(), key = JSON.stringify(t);
  if (key === scoreKey) return;
  scoreKey = key;
  const side = (cls, name, s) => `<span class="${cls}"><em>${name}</em><b>${s.alive}</b> tilbage<i>${s.dead} faldne</i>${s.apc + s.apcLost ? `<u>PMV ${s.apc}/${s.apc + s.apcLost}</u>` : ''}</span>`;
  scoreEl.innerHTML = side('own', 'Dine', t.player) + side('foe', 'Fjenden', t.enemy);
}
const fxBtn = document.getElementById('fx');
const showFx = () => { setTog(fxBtn, fxOn ? 'til' : 'fra', fxOn); document.getElementById('vignette').style.display = fxOn ? 'none' : ''; };
fxBtn.addEventListener('click', () => { fxOn = !fxOn; try { localStorage.setItem('wg-fx', fxOn ? '1' : '0'); } catch {} showFx(); });
const fogBtn = document.getElementById('fog');
fogBtn.addEventListener('click', () => {
  army.state.fog = !army.state.fog;
  setTog(fogBtn, army.state.fog ? 'til' : 'fra', army.state.fog);
});
const combatBtn = document.getElementById('combat');
combatBtn.addEventListener('click', () => {
  army.state.combat = !army.state.combat;
  setTog(combatBtn, army.state.combat ? 'til' : 'fra', army.state.combat);
});
setTog(fogBtn, army.state.fog ? 'til' : 'fra', army.state.fog);
setTog(combatBtn, army.state.combat ? 'til' : 'fra', army.state.combat);
showFx();

// ---------- Version ----------
// Versionen vises i titelpanelet. Hvert 2. minut kigges der efter en nyere version online.
const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : { v: 'dev', built: '' };
{
  const el = document.getElementById('version');
  el.textContent = `version ${VERSION.v}`;
  el.title = VERSION.built ? `bygget ${VERSION.built}` : 'udviklingsudgave';
  const check = () => fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((o) => {
    if (typeof VERSION.v === 'number' && o.v > VERSION.v) {
      el.textContent = `version ${o.v} er klar – klik for at opdatere`;
      el.classList.add('old');
      el.title = 'Slaget er gemt og fortsætter efter opdateringen';
      el.onclick = () => { saveGame(); location.reload(); };
    }
  }).catch(() => {});
  if (location.protocol.startsWith('http')) { check(); setInterval(check, 120000); }
}

// ---------- Gem slaget ----------
// hvert 5. sekund og når siden lukkes eller skjules
let stopSaving = testing;
function saveGame() {
  if (stopSaving) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ counts, cam: { x: Math.round(cam.x), z: Math.round(cam.z), dist: Math.round(cam.dist), yaw: Math.round(cam.yaw * 100) / 100 }, battle: army.save() }));
  } catch (e) { console.warn('Slaget kunne ikke gemmes', e); }
}
setInterval(saveGame, 5000);
window.addEventListener('pagehide', saveGame);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveGame(); });

// ---------- Løkke ----------
// Hvad kan kameraet se af jorden? Det afgør hvilke fliser der skal bygges.
const view = { x0: 0, z0: 0, x1: 0, z1: 0, cx: 0, cz: 0, dist: 0 };
function updateWorld(budgetMs) {
  view.x0 = view.z0 = Infinity; view.x1 = view.z1 = -Infinity;
  const reach = cam.dist * 3;
  for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0], [0.5, 1]]) {
    let p = groundAt(sx * window.innerWidth, sy * window.innerHeight);
    if (!p || Math.hypot(p.x - cam.x, p.z - cam.z) > reach) {
      // strålen rammer ikke jorden inden for rimelig afstand: brug et punkt i den retning
      const q = p ?? new THREE.Vector3(cam.x, 0, cam.z - reach);
      const dx = q.x - cam.x, dz = q.z - cam.z, l = Math.hypot(dx, dz) || 1;
      p = new THREE.Vector3(cam.x + (dx / l) * reach, 0, cam.z + (dz / l) * reach);
    }
    view.x0 = Math.min(view.x0, p.x); view.x1 = Math.max(view.x1, p.x);
    view.z0 = Math.min(view.z0, p.z); view.z1 = Math.max(view.z1, p.z);
  }
  view.cx = cam.x; view.cz = cam.z; view.dist = cam.dist;
  return world.update(view, budgetMs);
}

let last = performance.now(), infoTimer = 0;
// Spillets ur følger den rigtige tid. Browseren holder op med at tegne i faner, man ikke ser på,
// så den tid, der er gået, regnes ud og spilles igennem bagefter (i bidder, så billedet ikke fryser).
const STEP = 0.05, MAX_OWED = 30 * 60;
let owed = params.has('gap') ? +params.get('gap') : 0;      // gap=60: afprøv indhentning af et minut
function clock(t) {
  const real = Math.max(0, (t - last) / 1000);
  last = t;
  if (!paused) owed = Math.min(MAX_OWED, owed + real * tempo);
  return real;
}
function simulate(budgetMs) {
  const t0 = performance.now();
  let n = 0;
  while (owed > 1e-4 && n < budgetMs * 8 && (n === 0 || performance.now() - t0 < budgetMs)) {
    const h = Math.min(STEP, owed);
    army.update(h, cam.dist, cam.x, cam.z);
    owed -= h; n++;
  }
  return n;
}
const catchEl = document.createElement('div');
catchEl.className = 'panel';
catchEl.style.cssText = 'top:98px;left:50%;transform:translateX(-50%);display:none;font-size:14px;white-space:nowrap';
document.body.appendChild(catchEl);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// mens fanen er skjult, kører slaget videre i baggrunden (browseren vækker siden ca. én gang i sekundet)
setInterval(() => { if (document.hidden) { clock(performance.now()); simulate(150); } }, 1000);
function frame(now) {
  const real = clock(now);
  const dt = Math.min(0.05, real);

  const pan = cam.dist * 0.9 * dt;
  let fx = 0, fz = 0;
  if (!keys.has('ControlLeft') && !keys.has('ControlRight')) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) fz -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) fz += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) fx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) fx += 1;
  }
  if (fx || fz) {
    const c = Math.cos(cam.yaw), s = Math.sin(cam.yaw);
    cam.x = clampX(cam.x + (fx * c + fz * s) * pan);
    cam.z = clampZ(cam.z + (-fx * s + fz * c) * pan);
  }
  if (keys.has('KeyQ')) cam.wantYaw += dt * 1.4;
  if (keys.has('KeyE')) cam.wantYaw -= dt * 1.4;
  const k = 1 - Math.exp(-dt * 12);
  cam.dist += (cam.want - cam.dist) * k;
  cam.yaw += (cam.wantYaw - cam.yaw) * k;

  placeCamera();
  if (shake > 0.003) {
    const a = shake * shake * cam.dist * 0.011;
    camera.position.x += Math.sin(now * 0.071) * a; camera.position.y += Math.sin(now * 0.093 + 1.3) * a * 0.6; camera.position.z += Math.cos(now * 0.083) * a;
    camera.updateMatrixWorld();
    shake *= Math.exp(-dt * 5);
  }
  placeSun();
  updateWorld(6);
  if (paused || owed <= 1e-4) army.update(0, cam.dist, cam.x, cam.z);
  else simulate(owed > 1 ? 30 : 12);
  catchEl.style.display = owed > 2 ? '' : 'none';
  if (owed > 2) catchEl.textContent = `Spoler frem til nu … ${mmss(owed)} spilletid tilbage`;
  infoTimer -= dt;
  if (infoTimer <= 0) { infoTimer = 0.5; refreshInfo(); refreshScore(); }
  // lyd: øret sidder i kameraet; motorlyd fra den nærmeste kørende vogn, man kan se, og knitren fra nærmeste brand
  sound.listen(camera.position.x, camera.position.y, camera.position.z, (x, z) => tmp.set(x, 1, z).project(camera).x);
  {
    let eng = null, bd = Infinity;
    if (!paused) for (const v of army.vehicles) {
      if (!v.alive || !v.g.visible || v.speed < 0.3) continue;
      const d = Math.hypot(v.x - cam.x, v.z - cam.z);
      if (d < bd) { bd = d; eng = { x: v.x, z: v.z, speed: v.speed / APC.speed }; }
    }
    sound.ambient(eng, paused ? null : army.nearestFire());
  }
  wind.value = now / 1000;
  renderer.info.reset();      // tælles pr. billede, også når billedet tegnes i flere trin
  if (fxOn) post.render(dt, now / 1000, cam.dist); else renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
placeCamera();
refreshInfo();
refreshScore();
for (let i = 0; i < 12 && updateWorld(120) > 0; i++);   // byg fliserne omkring startstedet før første billede
loadSoldier()
  .then((makeRig) => army.setModel(makeRig))
  .catch((e) => console.error('Soldatmodellen kunne ikke indlæses', e))
  .finally(() => { document.getElementById('loading').remove(); requestAnimationFrame(frame); });

// Til test: ?auto=1 vælger alle og sender dem af sted
window.__game = { army, nav, cam, stats, players, world, M };
if (params.has('auto')) {
  setTimeout(() => {
    selectOnly(players, false);
    const moved = army.order(players, army.start[0] + parseFloat(params.get('dx') ?? '90'), army.start[1] + parseFloat(params.get('dz') ?? '-60'));
    document.title = `moved=${moved} stats=${JSON.stringify(stats)} units=${army.units.length}`;
  }, 300);
}
// afprøvning: ?blasts=6 slår granater ned omkring kameraets midte (cam.x, cam.z)
if (params.has('blasts')) setTimeout(() => { for (let i = 0; i < +params.get('blasts'); i++) army.explode(cam.x + (Math.random() - 0.5) * 50, cam.z + (Math.random() - 0.5) * 50); }, 300);
// afprøvning: ?kast=frag eller ?kast=smoke lader soldaterne kaste 20 m frem (dx, dz flytter målet)
if (params.has('kast')) setTimeout(() => {
  const r = army.throwOrder(players, army.start[0] + parseFloat(params.get('dx') ?? '0'), army.start[1] + parseFloat(params.get('dz') ?? '30'), params.get('kast'));
  document.title = 'kast ' + JSON.stringify(r);
}, 300);
// afprøvning: ?moede=60 stiller fjenden op så mange meter syd for din styrke, så kampen begynder med det samme
if (params.has('moede')) setTimeout(() => {
  const d = +params.get('moede') || 60, foes = army.units.filter((u) => u.team === 'enemy');
  const mx = +params.get('mx') || 0;
  foes.forEach((u, i) => { [u.x, u.z] = nav.nearestFree(army.start[0] + mx + ((i % 12) - 6) * 5 + (i * 7 % 5), army.start[1] + d + Math.floor(i / 12) * 6); u.face = u.faceTo = u.baseFace = Math.atan2(-mx, -d); });
  army.vehicles.filter((v) => v.team === 'enemy').forEach((v, i) => { [v.x, v.z] = nav.nearestFree(army.start[0] + mx + (i - 1.5) * 14, army.start[1] + d - 8); v.face = v.ta = Math.atan2(-mx, -d); v.path = null; });
}, 200);
// afprøvning: ?swap=1 lader to halvdele af styrken bytte plads tværs gennem hinanden
if (params.has('swap')) setTimeout(() => {
  const ps = players.filter((u) => u.role !== 'mortar'), h = ps.length >> 1, A = ps.slice(0, h), B = ps.slice(h);
  const c = (l) => [l.reduce((s, u) => s + u.x, 0) / l.length, l.reduce((s, u) => s + u.z, 0) / l.length];
  const ca = c(A), cb = c(B), d = +params.get('swap');
  army.order(A, cb[0] + d, cb[1]); army.order(B, ca[0] - d, ca[1]);
}, 300);
// afprøvning: ?pmv=1 lader de nærmeste soldater stige ind i den første vogn; ?pmv=2 kører den i stedet km meter frem
if (params.has('pmv')) setTimeout(() => {
  const v = ownVehicles[0], near = players.filter((u) => !u.isVehicle).sort((a, b) => Math.hypot(a.x - v.x, a.z - v.z) - Math.hypot(b.x - v.x, b.z - v.z)).slice(0, 10);
  const km = +params.get('km') || 150;
  if (+params.get('pmv') > 1) document.title = 'pmv drive ' + army.order([v], v.x + Math.sin(v.face) * km, v.z + Math.cos(v.face) * km) + ' path ' + (v.path ? v.path.length : null);
  else document.title = 'pmv ' + JSON.stringify(army.board(near, v));
  if (!params.has('x')) { cam.x = v.x; cam.z = v.z; }
}, 300);
// afprøvning: ?gade=90 stiller fjendens vogne (og en gruppe soldater) på vejen så mange meter fra din første vogn
if (params.has('gade')) setTimeout(() => {
  const v = ownVehicles[0], d = +params.get('gade') || 90;
  const path = nav.findPath(v.x, v.z, v.x + Math.sin(v.face) * 400, v.z + Math.cos(v.face) * 400, { road: true }) || [];
  const pts = [];
  let px = v.x, pz = v.z, run = 0;
  for (const [x, z] of path) { const l = Math.hypot(x - px, z - pz); for (let t = 4; t < l; t += 4) pts.push([px + (x - px) * t / l, pz + (z - pz) * t / l, run + t]); run += l; px = x; pz = z; }
  const at = (m) => pts.find((p) => p[2] >= m) || pts[pts.length - 1];
  army.vehicles.filter((w) => w.team === 'enemy').forEach((w, i) => { const p = at(d + i * 14); w.x = p[0]; w.z = p[1]; w.face = w.ta = Math.atan2(v.x - p[0], v.z - p[1]); w.path = null; w.squad = -2; w.think = 1e9; });
  army.units.filter((u) => u.team === 'enemy').slice(0, 12).forEach((u, i) => { const p = at(d + 8 + i * 2); [u.x, u.z] = nav.nearestFree(p[0] + (i % 3 - 1) * 2.5, p[1] + (i % 2) * 2); });
  if (!params.has('x')) { cam.x = (v.x + at(d)[0]) / 2; cam.z = (v.z + at(d)[1]) / 2; }
  document.title = 'gade ' + pts.length;
}, 250);
// afprøvning: ?lydtest=1 starter lyden uden et klik (kræver --autoplay-policy=no-user-gesture-required)
if (params.has('lydtest')) setTimeout(() => window.dispatchEvent(new Event('pointerdown')), 100);
let testHouse = null;
if (params.has('house')) {
  // afprøvning: send alle ind i det nærmeste hus med vinduer
  setTimeout(() => {
    let best = null, bd = Infinity;
    for (const b of world.buildings) { if (!b.o.windows) continue; const d = Math.hypot(b.box.cx - army.start[0], b.box.cz - army.start[1]); if (d < bd && d > +params.get('house')) { bd = d; best = b; } }
    const r = army.garrison(players.filter((u) => u.role !== 'mortar'), best, best.box.cx, best.box.cz + 50);
    testHouse = best;
    cam.x = best.box.cx; cam.z = best.box.cz;
    if (params.has('burn')) army.ignite(best, +params.get('burn'));   // afprøvning: sæt ild til huset, så og så mange sekunder inde i branden
    document.title = 'house ' + JSON.stringify(r);
  }, 300);
}
if (params.has('debug')) {
  setTimeout(() => {
    const sim = parseInt(params.get('sim') ?? '0');
    const t0 = performance.now();
    let fireLog = '';
    for (let i = 0; i < sim; i++) {
      army.update(0.05, 300, cam.x, cam.z);
      // afprøvning: lad mortererne skyde på det besatte hus midt i simuleringen
      if (testHouse && i === +params.get('shell')) fireLog = JSON.stringify(army.fireMission(players, testHouse.box.cx, testHouse.box.cz)) + ' housedBefore=' + players.filter((u) => u.in).length;
    }
    const simMs = Math.round(performance.now() - t0);
    if (params.has('lydtest')) {
      // afprøvning: spil én af hver lyd ved kameraets midte, så hele lydkæden bliver prøvet
      sound.listen(camera.position.x, camera.position.y, camera.position.z, () => 0.3);
      for (const k of ['rifle', 'mg', 'sniper', 'hmg', 'boom', 'frag', 'thump', 'whoosh', 'whistle']) sound.play(k, cam.x, cam.z);
      sound.ambient({ x: cam.x, z: cam.z, speed: 0.5 }, { x: cam.x, z: cam.z, k: 1 });
    }
    if (params.has('keep') && sim) saveGame();      // afprøvning af gem og hent: gem straks efter simuleringen
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const el = document.createElement('pre');
    el.id = 'debug';
    el.textContent = JSON.stringify({
      gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '?',
      shadowMap: !!sun.shadow.map, mapSize: sun.shadow.map ? [sun.shadow.map.width, sun.shadow.map.height] : null,
      sunPos: sun.position.toArray().map(Math.round), target: sun.target.position.toArray().map(Math.round),
      tally: army.tally(), score: (refreshScore(), scoreEl.textContent), lyd: sound.stats(), veh: army.vehicles.map((v) => [v.team[0], Math.round(v.x), Math.round(v.z), v.hp, v.riders.length, v.path ? 1 : 0, v.spotted ? 1 : 0].join('/')).join(' '), rockets: army.units.reduce((a, u) => a + u.at, 0),
      ext: shadowExt, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, world: world.stats(), title: document.title,
      moving: players.filter((u) => u.path).length, resumed, saveKB: Math.round((localStorage.getItem(SAVE_KEY) || '').length / 1024), deadP: players.filter((u) => !u.alive).length, posHash: players.reduce((a, u) => a + u.x + u.z, 0).toFixed(1), craters: 0, fireLog, house: testHouse && { fire: !!testHouse.fire, burnt: !!testHouse.burnt, t: testHouse.fire && testHouse.fire.t, char: testHouse.char, ruin: !!testHouse.ruin, refs: testHouse.refs && testHouse.refs.length }, housed: players.filter((u) => u.in).length, shellsLeft: army.units.filter((u) => u.role === 'mortar').reduce((a, u) => a + u.ammo, 0), entering: players.filter((u) => u.enter).length, simMs, foe: (() => { const f = army.units.filter((u) => u.team === 'enemy' && u.alive); return { alive: f.length, z: Math.round(f.reduce((a, u) => a + u.z, 0) / (f.length || 1)), moving: f.filter((u) => u.path).length, fighting: f.filter((u) => u.target).length }; })(), state: army.state, broken: army.units.filter((u) => u.broken).length, shocked: army.units.filter((u) => u.alive && u.shock > 0.3).length, ghosts: army.units.filter((u) => u.ghost && u.ghost.visible).length, alive: army.units.filter((u) => u.alive).length, aliveP: players.filter((u) => u.alive).length, pos: players.map((u) => [Math.round(u.x), Math.round(u.z), u.path ? 1 : 0].join('/')).join(' '), firstPlayer: [players[0].x, players[0].z].map(Math.round), start: army.start,
    });
    document.body.appendChild(el);
    console.log('DEBUG ' + el.textContent);      // kan læses fra browserens log, også når siden ikke kan gemmes
  }, parseFloat(params.get('debug')) || 1000);
}
