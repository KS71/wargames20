// Pakker models/soldier.glb ind i data/soldier-model.js, så spillet også virker ved dobbeltklik på index.html.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const glb = readFileSync(join(root, 'models', 'soldier.glb'));
writeFileSync(join(root, 'data', 'soldier-model.js'), `window.SOLDIER_GLB = "${glb.toString('base64')}";\n`);
// kort oversigt over indholdet
const jsonLen = glb.readUInt32LE(12);
const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString('utf8'));
console.log('noder:', json.nodes.map((n) => `${n.name}${n.translation ? '@' + n.translation.map((v) => v.toFixed(2)).join(',') : ''}${n.rotation ? ' ROT' : ''}${n.scale ? ' SCALE' : ''}`).join(' | '));
console.log('materialer:', json.materials.map((m) => m.name).join(', '));
console.log('attributter:', Object.keys(json.meshes[0].primitives[0].attributes).join(', '), '· størrelse', glb.length);

// Træer og byinventar (models/props.glb) pakkes ind på samme måde
{
  const props = readFileSync(join(root, 'models', 'props.glb'));
  writeFileSync(join(root, 'data', 'props-model.js'), `window.PROPS_GLB = "${props.toString('base64')}";\n`);
  const len = props.readUInt32LE(12);
  const j = JSON.parse(props.subarray(20, 20 + len).toString('utf8'));
  const tris = j.meshes.reduce((a, m) => a + m.primitives.reduce((b, p) => b + j.accessors[p.indices ?? p.attributes.POSITION].count / 3, 0), 0);
  console.log('props:', j.meshes.length, 'modeller ·', tris, 'trekanter · attributter', Object.keys(j.meshes[0].primitives[0].attributes).join(', '),
    '· farvetype', j.accessors[j.meshes[0].primitives[0].attributes.COLOR_0]?.componentType, j.accessors[j.meshes[0].primitives[0].attributes.COLOR_0]?.type, '· størrelse', props.length);
}
