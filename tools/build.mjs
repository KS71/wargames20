// Bygger game.js og stempler et versionsnummer i spillet og i version.json.
// Versionen er antallet af commits + 1, fordi der bygges lige før næste commit.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import * as esbuild from 'esbuild';

const n = Number(execSync('git rev-list --count HEAD').toString().trim()) + 1;
const d = new Date();
const built = `${d.getDate()}/${d.getMonth() + 1} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const version = { v: n, built };
writeFileSync('version.json', JSON.stringify(version) + '\n');
await esbuild.build({
  entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'game.js',
  define: { __VERSION__: JSON.stringify(version) },
});
console.log(`game.js bygget: version ${n} (${built})`);
