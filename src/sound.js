// Lyd. Alt laves i browseren (ingen lydfiler): skud, nedslag, morterer, raketter, motor og knitrende ild
// regnes ud som korte lydstumper ved start og afspilles med styrke, klang og forsinkelse efter afstanden
// til kameraet. Zoomer man ind på en kamp, høres den tydeligt; langt væk bliver den til dumpe drøn.
// Browsere tillader først lyd efter et klik eller tastetryk, så lyden starter ved første tryk.

// ---------- Lydstumperne (rene funktioner, så de kan afprøves uden browser) ----------
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; }; }
function finish(a, peak = 0.9) {
  let m = 0;
  for (let i = 0; i < a.length; i++) { a[i] = Math.tanh(a[i]); if (Math.abs(a[i]) > m) m = Math.abs(a[i]); }
  const k = m > 0 ? peak / m : 1, n = a.length, fade = Math.min(400, n >> 2);
  for (let i = 0; i < n; i++) a[i] *= k * Math.min(1, (n - i) / fade);
  return a;
}
// Et skud: et skarpt knald, et dunk fra våbnet og en hale af ekko mellem husene
function shot(sr, o) {
  const n = Math.floor(sr * o.len), a = new Float32Array(n), r = rnd(o.seed);
  let lp = 0, hpPrev = 0, hp = 0, tail = 0;
  const echo = [[0.085, 0.3], [0.16, 0.17], [0.27, 0.1]].map(([t, g]) => [Math.floor(sr * t * (o.room ?? 1)), g]);
  const crack = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr, w = r();
    hp = 0.86 * (hp + w - hpPrev); hpPrev = w;                              // lyse del af knaldet
    lp += (w - lp) * o.body;                                                 // mørkere del
    crack[i] = (hp * o.bright + lp * (1 - o.bright) * 2.2) * Math.exp(-t / o.snap);
    const f = o.thump * (0.45 + 0.55 * Math.exp(-t / 0.03));
    const th = Math.sin(6.283 * f * t) * Math.exp(-t / o.thumpLen) * o.thumpAmt;
    tail += (w - tail) * 0.07;
    a[i] = crack[i] * 1.6 + th + tail * Math.exp(-t / o.tail) * o.tailAmt * Math.min(1, t / 0.02);
  }
  for (const [d, g] of echo) { let e = 0; for (let i = d; i < n; i++) { e += (crack[i - d] - e) * 0.25; a[i] += e * g * 1.6; } }
  return finish(a);
}
// En eksplosion: dybt bump, et brøl af støj der bliver mørkere, og småting der regner ned bagefter
function boom(sr, o) {
  const n = Math.floor(sr * o.len), a = new Float32Array(n), r = rnd(o.seed);
  let lp = 0, lp2 = 0, deb = 0, ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, w = r();
    const cut = 0.012 + 0.5 * Math.exp(-t / o.dark);
    lp += (w - lp) * cut; lp2 += (lp - lp2) * cut;
    ph += (6.283 * (o.sub * (0.4 + 0.6 * Math.exp(-t / 0.12)))) / sr;
    const sub = Math.sin(ph) * Math.exp(-t / o.subLen) * 1.5;
    const click = t < 0.004 ? w * 1.5 : 0;
    if (t > 0.12 && t < o.len * 0.6 && r() > 1 - 0.004 * o.debris) deb = r() * 0.5;
    deb *= 0.94;
    a[i] = click + sub + lp2 * 5 * Math.exp(-t / o.roar) + deb * Math.exp(-t / 0.8);
  }
  return finish(a);
}
function thump(sr) {      // morteren affyres: et hult "dunk"
  const n = Math.floor(sr * 0.5), a = new Float32Array(n), r = rnd(5);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    lp += (r() - lp) * 0.1;
    a[i] = Math.sin(6.283 * (70 + 90 * Math.exp(-t / 0.025)) * t) * Math.exp(-t / 0.07) + lp * 2.5 * Math.exp(-t / 0.05) + lp * 0.5 * Math.exp(-t / 0.2);
  }
  return finish(a);
}
function whoosh(sr) {     // raketten: et brag og en hvislen, der fjerner sig
  const n = Math.floor(sr * 1.1), a = new Float32Array(n), r = rnd(9);
  let lp = 0, bp = 0, lo = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, w = r();
    lo += (w - lo) * 0.05;
    lp += (w - lp) * (0.25 + 0.3 * Math.exp(-t / 0.3)); bp += (lp - bp) * 0.35;
    a[i] = lo * 4 * Math.exp(-t / 0.06) + Math.sin(6.283 * 95 * t) * Math.exp(-t / 0.05) + (lp - bp) * 2.2 * Math.exp(-t / 0.35) * Math.min(1, t / 0.01);
  }
  return finish(a);
}
function whistle(sr) {    // mortergranaten på vej ned
  const n = Math.floor(sr * 1.3), a = new Float32Array(n), r = rnd(3);
  let ph = 0, lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, k = t / 1.3;
    ph += (6.283 * (2100 - 1250 * k * k + 18 * Math.sin(t * 40))) / sr;
    lp += (r() - lp) * 0.3;
    a[i] = (Math.sin(ph) * 0.7 + lp * 0.5) * k * k * Math.min(1, (1.3 - t) / 0.03);
  }
  return finish(a, 0.5);
}
function engine(sr) {     // dieselmotor i tomgang; stumpen kan gentages uden søm
  const n = sr, a = new Float32Array(n), r = rnd(21);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    let v = 0;
    for (let h = 1; h <= 7; h++) v += Math.sin(6.283 * 31 * h * t + h * 1.7) / h;
    const pulse = 0.6 + 0.4 * Math.sin(6.283 * 15 * t) ** 2;
    lp += (r() - lp) * 0.06;
    a[i] = v * 0.5 * pulse + lp * 1.2 * (0.7 + 0.3 * Math.sin(6.283 * 31 * t));
  }
  const m = a.reduce((p, v) => Math.max(p, Math.abs(v)), 0);
  for (let i = 0; i < n; i++) a[i] *= 0.8 / m;
  return a;
}
function crackle(sr) {    // brand: et dybt sus og knitren
  const n = sr * 3, a = new Float32Array(n), r = rnd(33);
  let lo = 0, lo2 = 0, pop = 0, hp = 0, prev = 0;
  for (let i = 0; i < n; i++) {
    const w = r();
    lo += (w - lo) * 0.012; lo2 += (lo - lo2) * 0.05;
    if (r() > 0.9988) pop = r() * (0.3 + 0.7 * Math.abs(r()));
    pop *= 0.9;
    hp = 0.9 * (hp + pop - prev); prev = pop;
    a[i] = lo2 * 9 + hp * 0.9;
  }
  const x = Math.floor(sr * 0.25);      // enden blandes over i begyndelsen
  for (let i = 0; i < x; i++) { const k = i / x; a[i] = a[i] * k + a[n - x + i] * (1 - k); }
  const out = a.subarray(0, n - x), m = out.reduce((p, v) => Math.max(p, Math.abs(v)), 0);
  for (let i = 0; i < out.length; i++) out[i] *= 0.8 / m;
  return out;
}
export function synth(sr) {
  const S = (o) => shot(sr, { len: 0.8, seed: 1, bright: 0.55, body: 0.3, snap: 0.012, thump: 170, thumpLen: 0.035, thumpAmt: 0.7, tail: 0.22, tailAmt: 1.3, ...o });
  return {
    rifle: [S({ seed: 11 }), S({ seed: 12, snap: 0.014, thump: 155 }), S({ seed: 13, bright: 0.6, thump: 185 })],
    mg: [S({ seed: 21, bright: 0.45, thump: 130, thumpAmt: 0.95, snap: 0.016 }), S({ seed: 22, bright: 0.45, thump: 122, thumpAmt: 0.95, snap: 0.017 })],
    sniper: [S({ seed: 31, len: 1.5, bright: 0.5, snap: 0.02, thump: 110, thumpLen: 0.06, thumpAmt: 1.1, tail: 0.5, tailAmt: 2.0, room: 1.5 })],
    hmg: [S({ seed: 41, len: 0.9, bright: 0.35, body: 0.2, snap: 0.022, thump: 85, thumpLen: 0.06, thumpAmt: 1.4, tail: 0.3, tailAmt: 1.6 }), S({ seed: 42, len: 0.9, bright: 0.35, body: 0.2, snap: 0.023, thump: 80, thumpLen: 0.06, thumpAmt: 1.4, tail: 0.3, tailAmt: 1.6 })],
    boom: [boom(sr, { len: 3, seed: 51, sub: 62, subLen: 0.45, dark: 0.35, roar: 0.6, debris: 1 }), boom(sr, { len: 3, seed: 52, sub: 54, subLen: 0.5, dark: 0.4, roar: 0.7, debris: 1 })],
    frag: [boom(sr, { len: 1.8, seed: 61, sub: 95, subLen: 0.2, dark: 0.22, roar: 0.3, debris: 0.6 })],
    thump: [thump(sr)], whoosh: [whoosh(sr)], whistle: [whistle(sr)], engine: [engine(sr)], fire: [crackle(sr)],
  };
}

// styrke pr. slags, og hvor tit den samme slags højst må lyde (sekunder)
const KIND = {
  rifle: [0.5, 0.035], mg: [0.6, 0.05], sniper: [0.9, 0.1], hmg: [0.85, 0.06], boom: [3.2, 0.06], frag: [2, 0.06],
  thump: [1.1, 0.1], whoosh: [1.4, 0.1], whistle: [0.5, 0.25],
};
const NEAR = 85, MAX_VOICES = 26;

export function createSound() {
  let ctx = null, master = null, bufs = null, on = true, voices = 0, loops = null, played = 0;
  const last = {}, ear = { x: 0, y: 100, z: 0, pan: null };
  try { on = localStorage.getItem('wg-lyd') !== '0'; } catch {}

  function start() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.003; comp.release.value = 0.2;
    master = ctx.createGain();
    master.gain.value = on ? 0.8 : 0;
    master.connect(comp); comp.connect(ctx.destination);
    const raw = synth(ctx.sampleRate);
    bufs = {};
    for (const k in raw) bufs[k] = raw[k].map((a) => { const b = ctx.createBuffer(1, a.length, ctx.sampleRate); b.copyToChannel(a, 0); return b; });
    // to lyde, der kører hele tiden og skrues op og ned: motor og brand
    loops = {};
    for (const k of ['engine', 'fire']) {
      const src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = bufs[k][0]; src.loop = true;
      lp.type = 'lowpass'; lp.frequency.value = 4000;
      g.gain.value = 0;
      src.connect(lp); lp.connect(g); g.connect(master);
      src.start();
      loops[k] = { src, lp, g };
    }
  }
  for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, start, { capture: true });

  const dist = (x, z) => Math.hypot(x - ear.x, ear.y, z - ear.z);
  const level = (d) => 1 / (1 + (d / NEAR) ** 2);

  return {
    get on() { return on; },
    stats: () => ({ state: ctx ? ctx.state : 'ingen', played, voices }),
    toggle() { on = !on; try { localStorage.setItem('wg-lyd', on ? '1' : '0'); } catch {} if (master) master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.05); return on; },
    // kameraets plads, og en funktion der siger, hvor på skærmen (-1..1) et punkt ligger
    listen(x, y, z, pan) { ear.x = x; ear.y = y; ear.z = z; ear.pan = pan; },
    // kind: rifle, mg, sniper, hmg, boom, frag, thump, whoosh, whistle. vol ganges på.
    play(kind, x, z, vol = 1) {
      if (!ctx || !on || ctx.state !== 'running' || document.hidden) return;
      const K = KIND[kind];
      if (!K) return;
      const t = ctx.currentTime;
      if (t - (last[kind] ?? -9) < K[1]) return;
      const d = dist(x, z), g = K[0] * vol * level(d);
      if (g < 0.01 || (voices >= MAX_VOICES && g < 0.3)) return;
      last[kind] = t;
      const list = bufs[kind], src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), gain = ctx.createGain();
      src.buffer = list[(Math.random() * list.length) | 0];
      src.playbackRate.value = 0.93 + Math.random() * 0.14;
      lp.type = 'lowpass';
      lp.frequency.value = Math.max(500, 19000 * Math.exp(-d / 240));      // langt væk når kun de dybe toner frem
      gain.gain.value = Math.min(1.6, g);
      src.connect(lp); lp.connect(gain);
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner();
        p.pan.value = Math.max(-0.85, Math.min(0.85, (ear.pan ? ear.pan(x, z) : 0) * 0.8));
        gain.connect(p); p.connect(master);
      } else gain.connect(master);
      voices++; played++;
      src.onended = () => { voices--; };
      src.start(t + Math.min(0.9, d / 343));                               // lyden er 343 m/s om at nå frem
    },
    // motor: nærmeste kørende vogn (x, z, fart 0..1). Brand: nærmeste ild (x, z, styrke 0..1). null = ingen.
    ambient(eng, fire) {
      if (!loops) return;
      const t = ctx.currentTime;
      const e = eng ? level(dist(eng.x, eng.z)) : 0;
      loops.engine.g.gain.setTargetAtTime(e * (0.25 + 0.5 * (eng ? eng.speed : 0)), t, 0.15);
      loops.engine.src.playbackRate.setTargetAtTime(0.8 + 0.9 * (eng ? eng.speed : 0), t, 0.25);
      if (eng) loops.engine.lp.frequency.setTargetAtTime(Math.max(300, 5000 * Math.exp(-dist(eng.x, eng.z) / 200)), t, 0.2);
      const f = fire ? level(dist(fire.x, fire.z) * 0.8) * fire.k : 0;
      loops.fire.g.gain.setTargetAtTime(f * 1.1, t, 0.3);
    },
  };
}
