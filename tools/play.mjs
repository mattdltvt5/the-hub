// Shared headless driver. import { open } from './play.mjs'
import { createRequire } from 'module';
const { chromium } = createRequire('/')('playwright');
export async function open({ w = 1000, h = 600, file = process.cwd() + '/dist/index.html', hold = true, dsf = 1, touch = false, save } = {}) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, hasTouch: touch });
  const errs = [];
  p.on('console', (m) => m.type() == 'error' && errs.push(m.text().slice(0, 400)));
  p.on('pageerror', (e) => errs.push('PE ' + e.message + ' ' + (e.stack || '').slice(0, 500)));
  if (hold) await p.addInitScript(() => (window.__hold = true));
  if (save) await p.addInitScript((s) => localStorage.setItem('hub-ride', JSON.stringify(s)), save);
  const t = Date.now();
  await p.goto('file://' + file);
  await p.waitForFunction(() => document.body.classList.contains('ready') || /could not/.test(document.querySelector('#loadtxt').textContent), null, { timeout: +(process.env.READY || 45000), polling: 100 }).catch(async () => errs.push('NOT READY ' + (await p.evaluate(() => document.querySelector('#loadtxt').textContent))));
  p.loadMs = Date.now() - t;
  p.errs = errs;
  p.done = () => b.close();
  return p;
}
