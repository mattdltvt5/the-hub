// node build.mjs [--dev]  -> dist/index.html (single file)
import { build } from 'esbuild'; import fs from 'fs'; import zlib from 'zlib';
const z = (f) => zlib.gzipSync(fs.readFileSync(f), { level: 9 }).toString('base64');
const pack = { name: 'pack', setup(b) {
  b.onResolve({ filter: /^pack:/ }, (a) => ({ path: a.path, namespace: 'pack' }));
  b.onLoad({ filter: /.*/, namespace: 'pack' }, () => ({ contents: `export default ${JSON.stringify({ core: z('data/world.json'), outer: z('data/outer.json') })}`, loader: 'js' }));
} };
const r = await build({ entryPoints: ['src/game.js'], bundle: true, format: 'esm', target: 'es2022', minify: !process.argv.includes('--dev'), write: false, charset: 'utf8', legalComments: 'none', plugins: [pack] });
const js = r.outputFiles[0].text.replaceAll('</script', '<\\/script');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', fs.readFileSync('src/index.html', 'utf8').replace('/*GAME*/', () => js));
console.log('dist/index.html', (js.length / 1e6).toFixed(2), 'MB');
