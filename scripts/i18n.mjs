// npm run i18n          status of every translation (ok / stale / missing)
// npm run i18n -- sync  <lang>/<page>  mark a translation as made from the current English text
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { load } from 'js-yaml';
const R = 'src/content/';
const hash = (f) => createHash('sha256').update(readFileSync(f, 'utf8').replace(/\r/g, '').replace(/^(updated|status|source):.*\n/gm, '')).digest('hex').slice(0, 10);
const [cmd, ...args] = process.argv.slice(2);
const langs = readdirSync(R + 'ui').map((f) => f.slice(0, 2)).filter((l) => l !== 'en');
const en = readdirSync(R + 'pages/en');
if (cmd === 'sync') {
  const list = args.includes('all') ? langs.flatMap((l) => en.map((p) => `${l}/${p.slice(0, -3)}`)) : args;
  for (const id of list) {
    const f = `${R}pages/${id}.md`; if (!existsSync(f)) continue;
    const h = hash(`${R}pages/en/${id.split('/')[1]}.md`), s = readFileSync(f, 'utf8');
    writeFileSync(f, /^source:/m.test(s) ? s.replace(/^source:.*$/m, `source: '${h}'`) : s.replace(/^updated:/m, `source: '${h}'\nupdated:`));
  }
}
const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, p + k + '.') : [p + k]));
let bad = 0;
for (const kind of ['ui', 'home']) { const base = keys(load(readFileSync(`${R}${kind}/en.yaml`, 'utf8')));
  for (const l of langs) { const k = keys(load(readFileSync(`${R}${kind}/${l}.yaml`, 'utf8'))); const miss = base.filter((x) => !k.includes(x)); if (miss.length) { bad++; console.log(`${kind}/${l}: missing ${miss.join(', ')}`); } } }
for (const l of langs) {
  const out = { ok: 0, stale: [], missing: [], draft: [] };
  for (const p of en) { const f = `${R}pages/${l}/${p}`, n = p.slice(0, -3);
    if (!existsSync(f)) { out.missing.push(n); continue; }
    const s = readFileSync(f, 'utf8'); if (/^status: draft/m.test(s)) out.draft.push(n);
    s.match(/^source: '(.*)'/m)?.[1] === hash(`${R}pages/en/${p}`) ? out.ok++ : out.stale.push(n); }
  console.log(`${l}: ${out.ok} up to date | stale: ${out.stale.join(', ') || 'none'} | draft: ${out.draft.join(', ') || 'none'} | missing: ${out.missing.length}`);
}
process.exit(bad ? 1 : 0);
