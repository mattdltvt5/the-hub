import { Linter } from 'eslint'; import fs from 'fs';
const g = Object.fromEntries('window document console Math performance requestAnimationFrame setTimeout clearTimeout setInterval localStorage navigator AudioContext devicePixelRatio innerWidth innerHeight addEventListener location URL URLSearchParams matchMedia speechSynthesis DeviceOrientationEvent screen setImmediate fetch Image Path2D OffscreenCanvas Event structuredClone Blob Worker atob Response DecompressionStream'.split(' ').map((k) => [k, 'readonly']));
let bad = 0;
for (const f of fs.readdirSync('src').filter((f) => f.endsWith('.js')))
  for (const m of new Linter().verify(fs.readFileSync('src/' + f, 'utf8'), { languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: g }, rules: { 'no-undef': 2, 'no-const-assign': 2, 'no-dupe-keys': 2 } })) (bad++, console.log(f, m.line, m.message));
console.log(bad, 'problems');
