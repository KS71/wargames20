// Verden i fliser: et groft oversigtskort over hele kommunen ligger altid nederst,
// og skarpe jordfliser, 3D-bygninger og træer bygges kun dér hvor kameraet kigger.
import * as THREE from 'three';
import { rng, polyBounds } from './util.js';
import { paintGround, paintMask } from './ground.js';
import { styleBuildings, makeBuildingMaterials, buildTileBuildings } from './buildings.js';
import { makeSceneryAssets, planTileScenery, coverFromPlan, meshTileScenery, WRECK, wrecked } from './scenery.js';

const BIN_MARGIN = 34;      // kortdata lidt uden for flisen skal med (vejbredder, skygger, masker)
const MASK_PAD = 30;
const GROUND_BUDGET = 26e6; // samlet antal pixels i skarpe jordfliser (ca. 25 fliser i fuld opløsning)
const CONTENT_MAX = 170;    // højst så mange fliser med 3D-indhold i hukommelsen

function noiseTexture(rand, size, blobs) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d');
  if (!blobs) {
    const img = x.createImageData(size, size);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 128 + (rand() - 0.5) * 150 * (rand() < 0.08 ? 1.6 : 1);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    x.putImageData(img, 0, 0);
  } else {
    // bløde pletter der går op i sig selv ved kanterne, så mønstret kan gentages uden søm
    x.fillStyle = '#808080'; x.fillRect(0, 0, size, size);
    for (let i = 0; i < blobs; i++) {
      const bx = rand() * size, by = rand() * size, r = size * (0.04 + rand() * rand() * 0.2), light = rand() < 0.5;
      for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) {
        const g = x.createRadialGradient(bx + ox, by + oy, 0, bx + ox, by + oy, r);
        g.addColorStop(0, light ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)');
        g.addColorStop(1, light ? 'rgba(255,255,255,0)' : 'rgba(0,0,0,0)');
        x.fillStyle = g;
        x.fillRect(bx + ox - r, by + oy - r, r * 2, r * 2);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

// Overfladestruktur, der kan gentages uden søm. R = græsstrå, G = asfaltkorn, B = små pletter (lapper, slid).
// Alle kanaler ligger omkring mellemgrå, så de forsvinder i det fjerne (mipmaps) i stedet for at flimre.
function surfaceTexture(rand, size = 512) {
  const layer = (draw) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const x = c.getContext('2d');
    x.fillStyle = '#808080'; x.fillRect(0, 0, size, size);
    draw(x);
    return x.getImageData(0, 0, size, size).data;
  };
  const wrap = (x, fn) => { for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) { x.save(); x.translate(ox, oy); fn(); x.restore(); } };
  // græs: tusindvis af korte strå i lidt forskellige retninger, lyse og mørke
  const grass = layer((x) => {
    x.lineCap = 'round';
    for (let i = 0; i < 9000; i++) {
      const px = rand() * size, py = rand() * size, a = -Math.PI / 2 + (rand() - 0.5) * 1.6, l = 3 + rand() * 7, v = rand() < 0.5 ? 0 : 255;
      x.strokeStyle = `rgba(${v},${v},${v},${0.18 + rand() * 0.22})`; x.lineWidth = 1 + rand() * 1.2;
      wrap(x, () => { x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); });
    }
  });
  // pletter: bløde lyse og mørke felter i flere størrelser
  const patches = layer((x) => {
    for (let i = 0; i < 70; i++) {
      const px = rand() * size, py = rand() * size, r = size * (0.02 + rand() * 0.09), v = rand() < 0.5 ? 0 : 255;
      wrap(x, () => {
        const g = x.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, `rgba(${v},${v},${v},0.35)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
        x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
      });
    }
  });
  const img = new ImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    // asfalt: fint korn med enkelte lyse sten og mørke huller
    const r = rand();
    const grain = 128 + (rand() - 0.5) * 70 + (r < 0.04 ? 70 : r > 0.97 ? -60 : 0);
    img.data[i] = grass[i]; img.data[i + 1] = grain; img.data[i + 2] = patches[i]; img.data[i + 3] = 255;
  }
  const c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d').putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export function createWorld(scene, data, M, renderer, rand) {
  const T = M.T;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const buildings = styleBuildings(data.buildings, rand);
  const areas = data.areas.map((a) => { const bb = polyBounds(a.p); return { p: a.p, k: a.k, bb, size: (bb.x1 - bb.x0) * (bb.z1 - bb.z0) }; }).sort((a, b) => b.size - a.size);
  const detail = noiseTexture(rand, 256, 0), mottle = noiseTexture(rand, 256, 260), surface = surfaceTexture(rand);

  function groundMaterial(tex, x0, z0, w, h) {
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.96, metalness: 0 });
    const rect = new THREE.Vector4(x0, z0, w, h);
    m.onBeforeCompile = (sh) => {
      sh.uniforms.detailMap = { value: detail };
      sh.uniforms.mottleMap = { value: mottle };
      sh.uniforms.surfaceMap = { value: surface };
      sh.uniforms.groundRect = { value: rect };
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <map_pars_fragment>', '#include <map_pars_fragment>\nuniform sampler2D detailMap;\nuniform sampler2D mottleMap;\nuniform sampler2D surfaceMap;\nuniform vec4 groundRect;')
        .replace('#include <map_fragment>', `#include <map_fragment>
  vec2 gw = groundRect.xy + vec2( vMapUv.x, 1.0 - vMapUv.y ) * groundRect.zw;
  // hvilken slags flade er det? Afgøres af kortets farve: grønt = græs, mørk og gråt = asfalt
  vec3 base = diffuseColor.rgb;
  float hi = max( base.r, max( base.g, base.b ) ), lo = min( base.r, min( base.g, base.b ) );
  float grassK = smoothstep( 0.02, 0.06, base.g - max( base.r, base.b ) );
  float asphaltK = ( 1.0 - smoothstep( 0.025, 0.06, hi - lo ) ) * ( 1.0 - smoothstep( 0.13, 0.22, hi ) );
  vec4 sg = texture2D( surfaceMap, gw * 0.22 );                        // græsstrå: ét mønster pr. 4,5 m
  vec4 sa = texture2D( surfaceMap, gw.yx * 0.31 + 0.37 );               // asfaltkorn: drejet, så det ikke følger græsset
  float dry = smoothstep( 0.5, 0.75, texture2D( mottleMap, gw * 0.021 + 0.5 ).r );
  vec3 grassCol = base * ( 0.74 + 0.52 * sg.r ) * ( 0.9 + 0.2 * sg.b );
  grassCol = mix( grassCol, grassCol * vec3( 1.16, 1.06, 0.78 ), dry * 0.7 );   // tørre, gullige pletter
  vec3 asphaltCol = base * ( 0.86 + 0.28 * sa.g ) * ( 0.9 + 0.2 * sa.b );
  diffuseColor.rgb = mix( mix( base, asphaltCol, asphaltK ), grassCol, grassK );
  diffuseColor.rgb *= ( 0.8 + 0.4 * texture2D( detailMap, gw * 0.14 ).r ) * ( 0.84 + 0.32 * texture2D( mottleMap, gw * 0.0057 ).r );`);
    };
    m.customProgramCacheKey = () => 'ground';
    return m;
  }

  // ---------- Fliser og fordeling af kortdata ----------
  const tiles = new Array(M.nx * M.nz).fill(null);
  const list = [];
  for (let tz = 0; tz < M.nz; tz++) for (let tx = 0; tx < M.nx; tx++) {
    if (!M.active(tx, tz)) continue;
    const x0 = M.x0 + tx * T, z0 = M.z0 + tz * T;
    const t = {
      i: tz * M.nx + tx, x0, z0, x1: x0 + T, z1: z0 + T, cx: x0 + T / 2, cz: z0 + T / 2,
      F: { sea: [], islands: [], areas: [], lines: [], roads: [], buildings: [], trees: [] }, own: [],
      ground: null, res: 0, content: null, used: 0, d: 0,
    };
    tiles[t.i] = t;
    list.push(t);
  }
  const bin = (bb, key, item) => {
    const a = Math.max(0, Math.floor((bb.x0 - BIN_MARGIN - M.x0) / T)), b = Math.min(M.nx - 1, Math.floor((bb.x1 + BIN_MARGIN - M.x0) / T));
    const c = Math.max(0, Math.floor((bb.z0 - BIN_MARGIN - M.z0) / T)), d = Math.min(M.nz - 1, Math.floor((bb.z1 + BIN_MARGIN - M.z0) / T));
    for (let tz = c; tz <= d; tz++) for (let tx = a; tx <= b; tx++) { const t = tiles[tz * M.nx + tx]; if (t) t.F[key].push(item); }
  };
  for (const p of data.sea) bin(polyBounds(p), 'sea', p);
  for (const p of data.islands) bin(polyBounds(p), 'islands', p);
  for (const a of areas) bin(a.bb, 'areas', a);
  for (const l of data.lines) bin(polyBounds(l.p), 'lines', l);
  for (const r of data.roads) bin(polyBounds(r.p), 'roads', r);
  for (const b of buildings) {
    bin(polyBounds(b.p), 'buildings', b);
    const t = tiles[Math.floor((b.box.cz - M.z0) / T) * M.nx + Math.floor((b.box.cx - M.x0) / T)];
    if (t) { t.own.push(b); b.tile = t; }
  }
  for (let i = 0; i < data.trees.length; i += 2) {
    const t = tiles[Math.floor((data.trees[i + 1] - M.z0) / T) * M.nx + Math.floor((data.trees[i] - M.x0) / T)];
    if (t) t.F.trees.push(data.trees[i], data.trees[i + 1]);
  }

  // ---------- Oversigtskort over hele kommunen ----------
  const maxSide = Math.min(4096, renderer.capabilities.maxTextureSize);
  const gmpp = Math.max(M.w, M.h) / maxSide;
  {
    const c = document.createElement('canvas');
    c.width = Math.ceil(M.w / gmpp); c.height = Math.ceil(M.h / gmpp);
    const ctx = c.getContext('2d');
    ctx.setTransform(1 / gmpp, 0, 0, 1 / gmpp, -M.x0 / gmpp, -M.z0 / gmpp);
    paintGround(ctx, { sea: data.sea, islands: data.islands, areas, lines: data.lines, roads: data.roads, buildings }, { mpp: gmpp, roofs: true, rect: [M.x0, M.z0, M.x1, M.z1], M });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(M.w, M.h).rotateX(-Math.PI / 2), groundMaterial(tex, M.x0, M.z0, M.w, M.h));
    mesh.position.set(M.cx, -0.45, M.cz);
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // ---------- Bygning af fliser ----------
  const groundGroup = new THREE.Group(), contentGroup = new THREE.Group();
  scene.add(groundGroup, contentGroup);
  const tileGeo = new THREE.PlaneGeometry(T, T).rotateX(-Math.PI / 2);
  const mats = makeBuildingMaterials(), assets = makeSceneryAssets();
  const MW = T + MASK_PAD * 2;
  const maskCanvas = document.createElement('canvas'), haloCanvas = document.createElement('canvas');
  maskCanvas.width = maskCanvas.height = haloCanvas.width = haloCanvas.height = MW;
  const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true }), haloCtx = haloCanvas.getContext('2d', { willReadFrequently: true });
  let groundPixels = 0, contentCount = 0, sceneryOn = true;

  function dropGround(t) {
    if (!t.ground) return;
    groundGroup.remove(t.ground);
    t.ground.material.map.dispose();
    t.ground.material.dispose();
    groundPixels -= t.res * t.res;
    t.ground = null; t.res = 0;
  }
  function buildGround(t, res) {
    const c = document.createElement('canvas');
    c.width = c.height = res;
    const ctx = c.getContext('2d');
    const s = res / T;
    ctx.setTransform(s, 0, 0, s, -t.x0 * s, -t.z0 * s);
    paintGround(ctx, t.F, { mpp: T / res, roofs: res <= 256, rect: [t.x0, t.z0, t.x1, t.z1], M });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.onUpdate = () => { c.width = c.height = 1; };      // lærredet er sendt til grafikkortet og kan frigives
    dropGround(t);
    t.ground = new THREE.Mesh(tileGeo, groundMaterial(tex, t.x0, t.z0, T, T));
    t.ground.position.set(t.cx, 0, t.cz);
    t.ground.receiveShadow = true;
    groundGroup.add(t.ground);
    t.res = res;
    groundPixels += res * res;
  }
  function dropContent(t) {
    if (!t.content) return;
    contentGroup.remove(t.content);
    t.content.traverse((o) => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh) o.geometry.dispose(); });
    t.content = null; t.plan = null;
    contentCount--;
  }
  function plan(t) {
    const rect = [t.x0 - MASK_PAD, t.z0 - MASK_PAD, t.x1 + MASK_PAD, t.z1 + MASK_PAD];
    const mask = paintMask(maskCtx, haloCtx, t.F, rect);
    const p = planTileScenery([t.x0, t.z0, t.x1, t.z1], t.F, mask, rng(7919 * (t.i + 1)));
    if (!t.cover) t.cover = coverFromPlan(p);
    return p;
  }
  // Er der dækning lige foran (ex, ez) i retning mod (sx, sz)? 0 = nej, 1 = hæk, 2 = bil.
  // Fliser planlægges efter behov, så svaret ikke afhænger af hvor kameraet har været.
  function coverToward(ex, ez, sx, sz) {
    const dx = sx - ex, dz = sz - ez, len = Math.hypot(dx, dz);
    if (len < 1) return 0;
    const ax = ex + (dx / len) * 0.3, az = ez + (dz / len) * 0.3, reach = Math.min(3.6, len - 1);
    const bx = ex + (dx / len) * reach, bz = ez + (dz / len) * reach, rx = bx - ax, rz = bz - az;
    let best = 0;
    const ta = Math.floor((Math.min(ax, bx) - 4 - M.x0) / T), tb = Math.floor((Math.max(ax, bx) + 4 - M.x0) / T);
    const tc = Math.floor((Math.min(az, bz) - 4 - M.z0) / T), td = Math.floor((Math.max(az, bz) + 4 - M.z0) / T);
    for (let tz = tc; tz <= td; tz++) for (let tx = ta; tx <= tb; tx++) {
      if (tx < 0 || tz < 0 || tx >= M.nx || tz >= M.nz) continue;
      const t = tiles[tz * M.nx + tx];
      if (!t) continue;
      if (!t.cover) plan(t);
      const c = t.cover;
      for (let i = 0; i < c.length; i += 5) {
        if (c[i + 4] <= best) continue;
        const qx = c[i] - ax, qz = c[i + 1] - az, sx2 = c[i + 2] - c[i], sz2 = c[i + 3] - c[i + 1];
        const den = rx * sz2 - rz * sx2;
        if (Math.abs(den) < 1e-9) continue;
        const tt = (qx * sz2 - qz * sx2) / den, uu = (qx * rz - qz * rx) / den;
        if (tt >= 0 && tt <= 1 && uu >= 0 && uu <= 1) best = c[i + 4];
      }
    }
    return best;
  }
  function buildContent(t) {
    const g = new THREE.Group();
    g.userData.bld = buildTileBuildings(t.own, mats);
    g.add(g.userData.bld);
    t.plan = plan(t);
    const scenery = meshTileScenery(t.plan, assets, scarsFor(t));
    scenery.visible = sceneryOn;
    g.add(scenery);
    g.userData.scenery = scenery;
    t.content = g; t.dirty = false;
    contentGroup.add(g);
    contentCount++;
  }

  // ---------- Slagets spor i landskabet ----------
  // Hvert nedslag huskes som [x, z, radius]. Fliserne bygges med sporene: sorte træer, bilvrag, væltede lygtepæle og hegn.
  const scars = [];
  const scarsFor = (t) => scars.filter((s) => s[0] + s[2] > t.x0 && s[0] - s[2] < t.x1 && s[1] + s[2] > t.z0 && s[1] - s[2] < t.z1);
  const tilesAt = (x, z, r) => {
    const out = [];
    for (let tz = Math.floor((z - r - M.z0) / T); tz <= Math.floor((z + r - M.z0) / T); tz++) for (let tx = Math.floor((x - r - M.x0) / T); tx <= Math.floor((x + r - M.x0) / T); tx++) {
      const t = tx >= 0 && tz >= 0 && tx < M.nx && tz < M.nz ? tiles[tz * M.nx + tx] : null;
      if (t) out.push(t);
    }
    return out;
  };
  // Giver de biler, nedslaget lige har gjort til vrag (kun i fliser, der er bygget), så de kan bryde i brand
  function scar(x, z, r) {
    const near = tilesAt(x, z, r), cars = [];
    for (const t of near) if (t.plan) for (const c of t.plan.cars) if (Math.hypot(c.x - x, c.z - z) < r * (1 - WRECK) && !wrecked(scars, c)) cars.push(c);
    scars.push([Math.round(x * 10) / 10, Math.round(z * 10) / 10, r]);
    if (scars.length > 600) scars.shift();
    for (const t of near) t.dirty = true;
    return cars;
  }
  function rebuildScenery(t) {
    t.dirty = false;
    if (!t.content) return;
    const old = t.content.userData.scenery;
    t.content.remove(old);
    old.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
    const scenery = meshTileScenery(t.plan, assets, scarsFor(t));
    scenery.visible = sceneryOn;
    t.content.add(scenery);
    t.content.userData.scenery = scenery;
  }

  // Et hus har skiftet udseende (fx brændt ned til en ruin): byg husene i dets flise igen
  function rebuildBuilding(b) {
    const t = b.tile;
    if (!t || !t.content) return;
    const old = t.content.userData.bld;
    t.content.remove(old);
    old.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
    t.content.userData.bld = buildTileBuildings(t.own, mats);
    t.content.add(t.content.userData.bld);
  }

  let frame = 0;
  const needed = [];
  // view = { x0, z0, x1, z1 (det kameraet kan se af jorden), cx, cz, dist }
  function update(view, budgetMs = 6) {
    frame++;
    const dist = view.dist;
    const resWant = dist < 430 ? 1024 : dist < 950 ? 512 : dist < 2300 ? 256 : 0;
    const want3d = dist < 2600, wantScenery = dist < 1300;
    groundGroup.visible = resWant > 0;
    contentGroup.visible = want3d;
    if (wantScenery !== sceneryOn) {
      sceneryOn = wantScenery;
      for (const t of list) if (t.content) t.content.userData.scenery.visible = sceneryOn;
    }

    needed.length = 0;
    if (want3d) {
      const a = Math.max(0, Math.floor((view.x0 - T / 2 - M.x0) / T)), b = Math.min(M.nx - 1, Math.floor((view.x1 + T / 2 - M.x0) / T));
      const c = Math.max(0, Math.floor((view.z0 - T / 2 - M.z0) / T)), d = Math.min(M.nz - 1, Math.floor((view.z1 + T / 2 - M.z0) / T));
      for (let tz = c; tz <= d; tz++) for (let tx = a; tx <= b; tx++) {
        const t = tiles[tz * M.nx + tx];
        if (!t) continue;
        t.d = Math.hypot(t.cx - view.cx, t.cz - view.cz);
        t.used = frame;
        needed.push(t);
        if (t.dirty) rebuildScenery(t);
        if (t.content) {
          // detaljerede træer og småting tæt på kameraet, enkle træer længere ude
          const sc = t.content.userData.scenery, close = dist < 430 && t.d < Math.max(280, dist);
          sc.userData.near.visible = close; sc.userData.far.visible = !close;
        }
      }
      needed.sort((p, q) => p.d - q.d);
      if (needed.length > CONTENT_MAX - 10) needed.length = CONTENT_MAX - 10;
    }

    // Byg det der mangler, nærmeste først, inden for tidsrammen
    const t0 = performance.now();
    let built = 0, pending = 0;
    for (const t of needed) {
      const needGround = resWant > 0 && t.res < resWant, needContent = !t.content;
      if (!needGround && !needContent) continue;
      if (built > 0 && performance.now() - t0 > budgetMs) { pending++; continue; }
      if (needGround) {
        buildGround(t, resWant);
        built++;
        // jord og 3D-indhold tæller hver for sig, så ét billede ikke skal bære begge dele
        if (needContent && performance.now() - t0 > budgetMs) { pending++; continue; }
      }
      if (needContent) { buildContent(t); built++; }
    }

    // Ryd op i det der ikke længere bruges
    if (groundPixels > GROUND_BUDGET || contentCount > CONTENT_MAX) {
      const old = list.filter((t) => t.ground || t.content).sort((p, q) => p.used - q.used);
      for (const t of old) {
        if (groundPixels <= GROUND_BUDGET && contentCount <= CONTENT_MAX) break;
        const inUse = t.used === frame;
        if (groundPixels > GROUND_BUDGET && t.ground && (!inUse || t.res > resWant)) dropGround(t);
        if (contentCount > CONTENT_MAX && t.content && !inUse) dropContent(t);
      }
    }
    return pending;
  }

  return {
    update, buildings, tiles: list, coverToward, rebuildBuilding, scar, props: assets.P,
    saveScars: () => scars.map((s) => s.slice()), loadScars: (arr) => { scars.length = 0; for (const s of arr) scars.push(s); for (const t of list) if (t.content) t.dirty = true; },
    stats: () => ({ tiles: list.length, ground: list.filter((t) => t.ground).length, content: contentCount, groundMPx: Math.round(groundPixels / 1e6) }),
  };
}
