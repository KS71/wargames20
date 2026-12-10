// Pansrede mandskabsvogne (PMV): otte hjul, plads til otte soldater bagi og et tungt maskingevær i en
// fjernbetjent våbenstation på taget. Vognen kører tre gange så hurtigt, som en soldat løber, og holder
// sig til vejene. Rifler bider ikke på panseret; den nedkæmpes med panserværnsvåben eller en fuldtræffer
// fra en morter. Bliver den ramt med soldater om bord, går det ud over dem.
import * as THREE from 'three';
import { clamp } from './util.js';
import { SMOKE, EMBER } from './fire.js';

export const APC = { seats: 8, hp: 3, speed: 13, sight: 320, per: 25 };      // per: én vogn pr. så mange soldater
const COVER = [1, 0.6, 0.4], COVER_MUL = [1, 0.6, 0.4];
const WHEELS_Z = [2.55, 1.05, -0.75, -2.25], WHEEL_X = 1.2, WHEEL_R = 0.62;
const TINT = { player: '#7b8c5e', enemy: '#b39a72' }, BURNT = '#2c2925';
const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

function badgeTexture(n) {
  const c = document.createElement('canvas');
  c.width = 96; c.height = 48;
  const x = c.getContext('2d');
  x.fillStyle = 'rgba(16,21,26,0.92)'; x.strokeStyle = '#8dc4ff'; x.lineWidth = 3;
  x.beginPath(); x.roundRect(3, 4, 90, 40, 20); x.fill(); x.stroke();
  x.fillStyle = '#8dc4ff'; x.beginPath(); x.arc(27, 20, 7, 0, 7); x.fill();
  x.beginPath(); x.moveTo(15, 38); x.quadraticCurveTo(16, 28, 27, 29); x.quadraticCurveTo(38, 28, 39, 38); x.fill();
  x.fillStyle = '#fff'; x.font = 'bold 24px Segoe UI, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
  x.fillText(String(n), 48, 25);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// c = alt det, køretøjerne låner fra units.js (scene, soldater, sigtelinjer, effekter, lyd)
export function createVehicles(c) {
  const { scene, nav, rand, units, world, state, W } = c;
  const P = world.props, list = [];
  const mats = {}, deadMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: BURNT, roughness: 1, metalness: 0 });
  for (const t in TINT) mats[t] = new THREE.MeshStandardMaterial({ vertexColors: true, color: TINT[t], roughness: 0.78, metalness: 0.15 });
  const ringGeo = new THREE.RingGeometry(4.25, 4.6, 48).rotateX(-Math.PI / 2);
  const badges = new Map();
  const badge = (n) => { let t = badges.get(n); if (!t) badges.set(n, (t = badgeTexture(n))); return t; };

  function make(team, x, z, face, squad = -1) {
    const g = new THREE.Group(), body = new THREE.Group();
    g.add(body);
    const mesh = (geo) => { const m = new THREE.Mesh(geo, mats[team]); m.castShadow = true; m.receiveShadow = true; return m; };
    const hull = mesh(P.apc_hull);
    body.add(hull);
    const wheels = [];
    for (const wz of WHEELS_Z) for (const sx of [-1, 1]) {
      const pivot = new THREE.Group(), w = mesh(P.apc_wheel);
      pivot.position.set(sx * WHEEL_X, WHEEL_R, wz);
      pivot.rotation.y = sx > 0 ? 0 : Math.PI;
      pivot.add(w);
      body.add(pivot);
      wheels.push([w, sx]);
    }
    const turret = mesh(P.apc_turret);
    turret.position.set(0, 2.22, 0.3);
    body.add(turret);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: c.accent[team], transparent: true, opacity: 0.7, depthWrite: false }));
    ring.position.y = 0.13; ring.renderOrder = 2;
    g.add(ring);
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: null, sizeAttenuation: false, depthTest: false, transparent: true, opacity: 0 }));
    marker.scale.setScalar(0.022); marker.position.y = 5; marker.renderOrder = 20;
    g.add(marker);
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: badge(0), sizeAttenuation: false, depthTest: false, transparent: true }));
    tag.scale.set(0.05, 0.025, 1); tag.position.y = 4.6; tag.renderOrder = 21; tag.visible = false;
    g.add(tag);
    g.position.set(x, 0, z);
    body.rotation.y = face;
    scene.add(g);
    const v = {
      isVehicle: true, role: 'apc', w: W, team, x, z, face, faceTo: face, alive: true, hp: APC.hp, selected: false, group: 0, hold: false,
      // felter soldater også har, så vognen kan stå i de samme lister
      broken: false, supp: 0, stance: 0, frags: 0, smokes: 0, ammo: 0, at: 0, in: null, riding: null,
      riders: [], boarding: [], path: null, pi: 0, dest: null, queue: [], speed: 0, limit: 1, moving: false,
      target: null, cool: rand() * 1.5, burst: 0, scan: rand() * 0.4, ta: face, spotted: false, firedT: -99, hitT: -99, squad, think: rand() * 1.5, smoke: 0,
      g, body, hull, wheels, turret, ring, marker, tag, n: -1,
    };
    marker.material.map = c.markerFor(v);
    list.push(v);
    return v;
  }

  function setSelected(v, on) {
    if (v.selected === on) return;
    v.selected = on;
    v.ring.material.color.set(on ? '#ffffff' : c.accent[v.team]);
    v.ring.material.opacity = on ? 0.95 : 0.7;
    v.marker.material.map = c.markerFor(v);
    v.marker.scale.setScalar(on ? 0.026 : 0.022);
  }

  function drive(v, x, z, queue = false) {
    [x, z] = nav.nearestFree(x, z);
    if (queue && v.path) { v.queue.push([x, z]); v.dest = [x, z]; return true; }
    const path = nav.findPath(v.x, v.z, x, z, { road: true });
    if (!path) return false;
    v.path = path; v.pi = 0; v.queue.length = 0; v.dest = [x, z];
    return true;
  }
  // Flere vogne stiller sig på linje på tværs af køreretningen
  function order(vs, x, z, queue = false) {
    vs = vs.filter((v) => v.alive);
    if (!vs.length) return 0;
    let cx = 0, cz = 0;
    for (const v of vs) { cx += v.x; cz += v.z; }
    cx /= vs.length; cz /= vs.length;
    const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1;
    let moved = 0;
    vs.forEach((v, i) => { const s = (i - (vs.length - 1) / 2) * 9; v.limit = 1; if (drive(v, x - (dz / d) * s, z + (dx / d) * s, queue)) moved++; });
    return moved;
  }

  const rear = (v, back = 4.6) => [v.x - Math.sin(v.face) * back, v.z - Math.cos(v.face) * back];
  const room = (v) => APC.seats - v.riders.length - v.boarding.length;
  // Soldaterne løber hen til vognens bagende og stiger ind
  function board(us, v) {
    us = us.filter((u) => u.alive && !u.isVehicle && !u.broken && u.team === v.team && u.riding !== v && u.board !== v);
    let sent = 0;
    if (!v.alive) return { sent, left: us.length };
    const [rx, rz] = nav.nearestFree(...rear(v));
    for (const u of us) {
      if (room(v) <= 0) break;
      c.release(u);
      const path = nav.findPath(u.x, u.z, rx, rz);
      if (!path && Math.hypot(u.x - rx, u.z - rz) > 5) continue;
      u.board = v; u.queue.length = 0; u.dest = [rx, rz]; u.path = path || null; u.pi = 0;
      v.boarding.push(u);
      sent++;
    }
    return { sent, left: us.length - sent };
  }
  function mount(u, v) {
    u.board = null; u.riding = v; u.path = null; u.queue.length = 0; u.target = null; u.vtarget = null; u.burst = 0;
    u.x = v.x; u.z = v.z;
    c.select(u, false);
    v.riders.push(u);
  }
  // Én soldat stiger ud bag vognen
  function leave(u, i = 0) {
    const v = u.riding;
    if (!v) return;
    v.riders.splice(v.riders.indexOf(u), 1);
    u.riding = null;
    const f = [Math.sin(v.face), Math.cos(v.face)], back = 4.8 + (i >> 1) * 1.4, side = (i % 2 ? 1 : -1) * 1.1;
    [u.x, u.z] = nav.nearestFree(v.x - f[0] * back + f[1] * side, v.z - f[1] * back - f[0] * side);
    u.face = u.faceTo = u.baseFace = v.face + Math.PI + side * 0.5;
    u.still = 0; u.cool = Math.max(u.cool, 0.8); u.path = null; u.dest = null;
    u.g.position.set(u.x, 0, u.z);
  }
  function unload(vs) {
    let n = 0;
    for (const v of vs) if (v.alive) { [...v.riders].forEach((u, i) => { leave(u, i); n++; }); for (const u of v.boarding) u.board = null; v.boarding.length = 0; }
    return n;
  }

  // Træffer: dmg 1 = let skade, 3 = ødelagt på stedet
  function hit(v, dmg, from) {
    if (!v.alive) return;
    v.hp -= dmg; v.hitT = c.now();
    if (v.hp <= 0) destroy(v, false);
    else for (let i = 0; i < 6; i++) c.fire.emit(EMBER, v.x, 1.8, v.z, { w: 0.25, life: 0.5 + rand() * 0.5, vx: (rand() - 0.5) * 9, vy: 3 + rand() * 6, vz: (rand() - 0.5) * 9, col: [1, 0.5, 0.1] });
  }
  function destroy(v, quiet) {
    v.alive = false; v.hp = 0; v.path = null; v.speed = 0; v.moving = false; v.target = null; v.queue.length = 0;
    setSelected(v, false);
    v.ring.visible = v.marker.visible = v.tag.visible = false;
    v.body.traverse((o) => { if (o.isMesh) o.material = deadMat; });
    v.turret.rotation.set(0.1, v.turret.rotation.y + 0.7, -0.14);
    v.body.rotation.z = 0.035;
    v.spotted = true;      // vraget bliver stående synligt
    for (const u of v.boarding) u.board = null;
    v.boarding.length = 0;
    const crew = [...v.riders];
    crew.forEach((u, i) => leave(u, i));
    if (quiet) return;
    // dem bagi: halvdelen omkommer, resten kommer ud sårede og rystede
    for (const u of crew) {
      if (rand() < 0.5) c.kill(u, false, { x: v.x, z: v.z, blast: 0.5 });
      else { u.hp = Math.max(1, u.hp - 1); u.supp = 1; u.lastIncoming = c.now(); c.addShock(u, 0.5); u.anim.flinch = 1; }
    }
    for (const u of units) if (u.alive && u.team === v.team && (u.x - v.x) ** 2 + (u.z - v.z) ** 2 < 500) c.addShock(u, 0.2);
    c.blastFx(v.x, 1.2, v.z, 0.95, false);
    c.wrecks.push({ x: v.x, z: v.z, t: 0, e: [0, 0], seed: rand() * 9 });
    c.sound('boom', v.x, v.z, 1);
    c.blast(v.x, v.z, 0.9);
  }
  // En granat slår ned ved (x, z): kun en fuldtræffer fra en mortergranat gør skade
  function shelled(x, z, power) {
    if (power < 1) return;
    for (const v of list) {
      if (!v.alive) continue;
      const d = Math.hypot(v.x - x, v.z - z);
      if (d < 3.4) hit(v, d < 1.6 ? 2 : 1, { x, z });
    }
  }
  // Nærmeste synlige fjendtlige vogn inden for rækkevidde af soldaten u (til panserværnsvåben)
  function targetFor(u, range) {
    let best = null, bd = range;
    for (const v of list) {
      if (!v.alive || v.team === u.team || !v.spotted) continue;
      const d = Math.hypot(v.x - u.x, v.z - u.z);
      if (d < bd && c.sees(u.x, u.z, v.x, v.z)) { bd = d; best = v; }
    }
    return best;
  }
  // Kan en vogn fra det andet hold se soldaten e? (k = hvor let e er at få øje på)
  function observes(e, k) {
    for (const v of list) {
      if (!v.alive || v.team === e.team) continue;
      const r = Math.max(15, APC.sight * k), d2 = (e.x - v.x) ** 2 + (e.z - v.z) ** 2;
      if (d2 < r * r && c.sees(v.x, v.z, e.x, e.z)) return true;
    }
    return false;
  }

  // Fjendens vogne følger hver sin gruppe og støtter den med maskingeværet
  function think(v) {
    const sqs = c.squads;
    if (!sqs.length) return;
    const centre = (q) => { let x = 0, z = 0, n = 0; for (const u of q.members) if (u.alive) { x += u.x; z += u.z; n++; } return n ? [x / n, z / n] : null; };
    let p = v.squad >= 0 ? centre(sqs[v.squad]) : null;
    if (!p) {
      let bd = Infinity;
      sqs.forEach((q, i) => { const cc = centre(q); if (!cc) return; const d = Math.hypot(cc[0] - v.x, cc[1] - v.z); if (d < bd) { bd = d; v.squad = i; p = cc; } });
      if (!p) return;
    }
    if (v.target) { v.path = null; return; }
    const d = Math.hypot(p[0] - v.x, p[1] - v.z);
    if (d < 30 || (v.path && v.dest && Math.hypot(v.dest[0] - p[0], v.dest[1] - p[1]) < 30)) return;
    v.limit = d > 120 ? 0.75 : 0.4;      // holder trit med soldaterne
    drive(v, p[0] + ((v.x - p[0]) / d) * 12, p[1] + ((v.z - p[1]) / d) * 12);
  }

  let spotT = 0;
  function update(dt, markerOpacity) {
    const now = c.now();
    spotT -= dt;
    if (spotT <= 0 && dt > 0) {
      spotT = 0.3;
      for (const v of list) {
        if (!v.alive) continue;
        const R = v.speed > 1 || now - v.firedT < 3 ? 420 : 300;
        let seen = false;
        for (const o of units) {
          if (!o.alive || o.team === v.team || o.riding) continue;
          if ((o.x - v.x) ** 2 + (o.z - v.z) ** 2 < R * R && c.sees(o.x, o.z, v.x, v.z)) { seen = true; break; }
        }
        if (!seen) for (const o of list) if (o.alive && o.team !== v.team && (o.x - v.x) ** 2 + (o.z - v.z) ** 2 < 380 * 380 && c.sees(o.x, o.z, v.x, v.z)) { seen = true; break; }
        v.spotted = seen;
      }
    }
    for (const v of list) {
      v.g.visible = v.team === 'player' || !state.fog || v.spotted;
      if (!v.alive) continue;
      v.marker.material.opacity = markerOpacity;
      v.marker.visible = markerOpacity > 0.01;
      if (v.team === 'player' && v.riders.length !== v.n) { v.n = v.riders.length; v.tag.material.map = badge(v.n); }
      v.tag.visible = v.team === 'player' && v.riders.length > 0 && markerOpacity < 0.98;
      v.tag.material.opacity = 1 - markerOpacity;
      if (dt <= 0) continue;
      if (v.team === 'enemy') { v.think -= dt; if (v.think <= 0) { v.think = 1.5; think(v); } }

      // ---------- kørsel ----------
      let step = 0;
      if (v.path) {
        const wp = v.path[v.pi], dx = wp[0] - v.x, dz = wp[1] - v.z, d = Math.hypot(dx, dz);
        const err = d > 0.3 ? angDiff(v.face, Math.atan2(dx, dz)) : 0, ae = Math.abs(err);
        v.face += clamp(err, -dt * 1.7, dt * 1.7);
        let want = APC.speed * v.limit * (v.hp < APC.hp ? 0.6 : 1);
        want = ae > 0.9 ? 1.6 : want * (1 - 0.65 * (ae / 0.9));
        if (v.pi === v.path.length - 1 && !v.queue.length) want = Math.min(want, 1.5 + d * 0.9);      // bremser op før målet
        v.speed += clamp(want - v.speed, -dt * 9, dt * 4.5);
        step = v.speed * dt;
        if (d <= step) {
          v.x = wp[0]; v.z = wp[1];
          if (++v.pi >= v.path.length) {
            v.path = null;
            const q = v.queue.shift();
            if (q) drive(v, q[0], q[1]);
          }
        } else { v.x += (dx / d) * step; v.z += (dz / d) * step; }
      } else v.speed = Math.max(0, v.speed - dt * 9);
      v.moving = v.speed > 0.5;
      for (const [w, sx] of v.wheels) w.rotation.x += (step / WHEEL_R) * sx;
      for (const u of v.riders) { u.x = v.x; u.z = v.z; }
      // soldater, der står i vejen, træder til side
      if (v.moving) {
        const fx = Math.sin(v.face), fz = Math.cos(v.face);
        for (const u of units) {
          if (!u.alive || u.in || u.riding) continue;
          const dx = u.x - v.x, dz = u.z - v.z;
          if (Math.abs(dx) > 6 || Math.abs(dz) > 6) continue;
          const f = dx * fx + dz * fz, s = dx * fz - dz * fx;
          if (f < -4.2 || f > 5 || Math.abs(s) > 2) continue;
          const k = (s >= 0 ? 1 : -1) * Math.min(1, dt * 6) * (2 - Math.abs(s)), nx = u.x + fz * k, nz = u.z - fx * k;
          if (!nav.isBlocked(nx, nz)) { u.x = nx; u.z = nz; }
        }
      }
      // ---------- på vej ind ----------
      if (v.boarding.length) {
        const [rx, rz] = rear(v, 4);
        for (let i = v.boarding.length - 1; i >= 0; i--) {
          const u = v.boarding[i];
          if (!u.alive || u.board !== v || u.broken) { if (u.board === v) u.board = null; v.boarding.splice(i, 1); continue; }
          const d = Math.hypot(u.x - rx, u.z - rz);
          if (d < 2.6 || (!u.path && d < 7)) { v.boarding.splice(i, 1); mount(u, v); }
          else if (!u.path) { u.board = null; v.boarding.splice(i, 1); }      // kunne ikke nå frem
        }
      }
      // ---------- maskingeværet ----------
      let aim = v.face;
      if (state.combat) {
        v.scan -= dt;
        if (v.scan <= 0) {
          v.scan = 0.4;
          let best = null, bd = W.range;
          for (const e of units) {
            if (!e.alive || e.team === v.team || !e.spotted || e.riding) continue;
            const d = Math.hypot(e.x - v.x, e.z - v.z);
            if (d < bd && c.sees(v.x, v.z, e.x, e.z)) { bd = d; best = e; }
          }
          v.target = best;
        }
        if (v.target && (!v.target.alive || v.target.riding)) v.target = null;
        v.cool -= dt;
        const e = v.target;
        if (e) {
          aim = Math.atan2(e.x - v.x, e.z - v.z);
          const dist = Math.hypot(e.x - v.x, e.z - v.z);
          const holding = v.hold && dist > 40 && now - v.hitT > 6;
          if (v.cool <= 0 && !holding && Math.abs(angDiff(v.ta, aim)) < 0.12) {
            if (!c.sees(v.x, v.z, e.x, e.z)) { v.target = null; v.scan = 0; }
            else {
              if (v.burst <= 0) v.burst = W.burst[0] + Math.floor(rand() * (W.burst[1] - W.burst[0] + 1));
              v.burst--;
              v.cool = v.burst > 0 ? W.rate : W.gap[0] + rand() * (W.gap[1] - W.gap[0]);
              v.firedT = now;
              const mx = v.x + Math.sin(v.face) * 0.3 + Math.sin(aim) * 1.75, mz = v.z + Math.cos(v.face) * 0.3 + Math.cos(aim) * 1.75, my = 2.8;
              const ep = e.posture ?? 0, cv = c.coverOf(e, v);
              const chance = W.acc * (v.moving ? 0.5 : 1) * (e.moving ? 0.7 : 1) * COVER[ep] * COVER_MUL[cv] * (1 - 0.4 * (dist / W.range));
              const hitE = rand() < chance, push = W.supp * (cv ? 0.6 : 1) * (hitE ? 1.5 : 1);
              for (const o of units) {
                if (o === e || !o.alive || o.team !== e.team || o.riding) continue;
                if ((o.x - e.x) ** 2 + (o.z - e.z) ** 2 < W.suppR * W.suppR) c.suppress(o, push * 0.5, v, cv);
              }
              c.suppress(e, push, v, cv);
              if (hitE) {
                c.tracer(mx, my, mz, e.x, 1.2, e.z);
                c.puff(e.x, 1.2, e.z, '#b9aa92', 2.6, 0.35, false);
                c.addShock(e, 0.2);
                e.hp -= W.dmg;
                if (e.hp <= 0) c.kill(e, false, v); else e.anim.flinch = 1;
              } else {
                const sp = 1.5 + dist * 0.03, tx = e.x + (rand() - 0.5) * sp * 2 + Math.sin(aim) * (3 + rand() * 12), tz = e.z + (rand() - 0.5) * sp * 2 + Math.cos(aim) * (3 + rand() * 12);
                const t = nav.rayHit(v.x, v.z, tx, tz, 1, 0);
                if (t < 1) {
                  const wx = v.x + (tx - v.x) * t, wz = v.z + (tz - v.z) * t;
                  c.tracer(mx, my, mz, wx, 1, wz); c.puff(wx, 1, wz, '#c9c2b4', 2.4, 0.4, false); c.wallMark(wx, wz, Math.sin(aim), Math.cos(aim));
                } else { c.tracer(mx, my, mz, tx, 0.1, tz); if (!nav.isBlocked(tx, tz)) c.puff(tx, 0.4, tz, '#a89b84', 3, 0.55, false); }
              }
              c.puff(mx, my, mz, '#ffd98a', 3.6, 0.07, true);
              c.sound('hmg', v.x, v.z, 1);
            }
          }
        } else v.burst = 0;
      } else v.target = null;
      v.ta += clamp(angDiff(v.ta, aim), -dt * 2.6, dt * 2.6);
      v.turret.rotation.y = v.ta - v.face;
      v.body.rotation.y = v.face;
      v.g.position.set(v.x, 0, v.z);
      // en skadet vogn ryger
      if (v.hp < APC.hp && c.nearCam(v.x, v.z)) {
        v.smoke += dt * 3;
        while (v.smoke >= 1) { v.smoke--; c.fire.emit(SMOKE, v.x + (rand() - 0.5), 2.4, v.z + (rand() - 0.5), { w: 1.6 + rand() * 1.4, grow: 2.4, life: 3 + rand() * 2, vy: 2 + rand() * 1.5, col: [0.03, 0.03, 0.03], k: 0.7 }); }
      }
    }
  }

  const r1 = (n) => Math.round(n * 10) / 10;
  function save() {
    const ui = new Map(units.map((u, i) => [u, i]));
    return list.map((v) => {
      const o = { x: r1(v.x), z: r1(v.z), f: Math.round(v.face * 100) / 100, hp: v.hp };
      if (v.riders.length) o.r = v.riders.map((u) => ui.get(u));
      if (v.path && v.dest) o.d = v.dest.map(r1);
      if (v.hold) o.h = 1;
      if (v.group) o.g = v.group;
      return o;
    });
  }
  function load(d) {
    if (!d || d.length !== list.length) return;
    d.forEach((o, i) => {
      const v = list[i];
      v.x = o.x; v.z = o.z; v.face = v.ta = o.f; v.hp = o.hp; v.hold = !!o.h; v.group = o.g || 0;
      v.body.rotation.y = v.face; v.g.position.set(v.x, 0, v.z);
      if (v.group) v.marker.material.map = c.markerFor(v);
      if (v.hp <= 0) return destroy(v, true);
      for (const j of o.r || []) if (units[j] && units[j].alive) mount(units[j], v);
      if (o.d) drive(v, o.d[0], o.d[1]);
    });
  }

  return { list, make, order, board, unload, leave, hit, shelled, targetFor, observes, setSelected, update, save, load };
}
