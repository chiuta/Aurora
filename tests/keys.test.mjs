// Aurora 1.4.6 — scurtături noi: 1–9 (chakra), Z (zen), M (mute). Rulare: node tests/keys.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1280, height: 800}, locale: 'en-US'}); const net = [];
await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(3600);
const n = await p.evaluate(() => CHAKRAS.length);
for (const k of [1, n]) { await p.keyboard.press(String(k)); t('tasta ' + k + ' => chakra ' + (k - 1), (await p.evaluate(() => current)) === k - 1); }
await p.keyboard.press('m'); t('M pornește mute', await p.evaluate(() => muted === true));
await p.keyboard.press('M'); t('M oprește mute', await p.evaluate(() => muted === false));
await p.keyboard.press('z'); t('Z intră în zen', await p.evaluate(() => document.body.classList.contains('zen')));
await p.keyboard.press('Escape'); t('Esc iese din zen', await p.evaluate(() => !document.body.classList.contains('zen')));
await p.keyboard.press('Control+1'); t('Ctrl+1 nu interceptat', (await p.evaluate(() => current)) === n - 1);
await p.evaluate(() => { buildKeys(); });
const langs = await p.evaluate(() => Object.keys(T).map(l => { lang = l; buildKeys(); const k = [...document.querySelectorAll('#keys kbd')].map(x => x.textContent); return k.includes('Z') && k.includes('M') && k.some(x => x.includes('1\u20139')) && [...document.querySelectorAll('#keys span')].every(s => s.textContent && !/undefined/.test(s.textContent)); }));
t('fereastra de scurtături: Z, M, 1–9 în toate limbile (' + langs.length + ')', langs.length >= 11 && langs.every(Boolean), langs);
t('0 erori, 0 rețea', !errs.length && !net.length, {errs, net});
await b.close(); console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
