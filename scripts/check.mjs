// Fails the build when a page would break SEO, links or legal promises.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'node-html-parser';

const dir = process.argv[2];
const isRu = dir.endsWith('ru');
const HOST = isRu ? 'https://ru.anymetric.ai' : 'https://anymetric.ai';
const errors = [], P = new Map(), canon = new Map(), titles = new Map();
const files = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'));
const norm = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;|&#34;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const urlOf = (f) => HOST + '/' + f.replace(/index\.html$/, '').replace(/\.html$/, '');
for (const f of files) P.set(f, parse(readFileSync(join(dir, f), 'utf8'), { comment: false }));
const resolve = (p) => { p = decodeURI(p).slice(1); return [p, p + '.html', join(p, 'index.html').replaceAll('\\', '/')].find((x) => x && !x.endsWith('/') && existsSync(join(dir, x))); };

for (const [f, d] of P) {
  const err = (m) => errors.push(`${f}: ${m}`);
  const meta = (n) => d.querySelector(`meta[name=${n}]`)?.getAttribute('content');
  const noindex = meta('robots')?.includes('noindex');
  const title = norm(d.querySelector('title')?.innerHTML ?? ''), desc = meta('description') ?? '';
  if (d.querySelectorAll('h1').length !== 1) err('needs exactly one h1');
  const ids = d.querySelectorAll('[id]').map((e) => e.id);
  if (new Set(ids).size !== ids.length) err('duplicate id');
  if (!noindex) {
    const c = d.querySelector('link[rel=canonical]')?.getAttribute('href');
    if (c !== urlOf(f)) err(`canonical ${c} is not ${urlOf(f)}`);
    canon.set(c, d);
    if (title.length > 68) err(`title too long (${title.length})`);
    if (!desc || desc.length > 160) err(`description length ${desc.length}`);
    if (titles.has(title)) err('duplicate title with ' + titles.get(title)); titles.set(title, f);
  }
  const text = norm(d.querySelector('body').innerHTML.replace(/<script[\s\S]*?<\/script>/g, ''));
  if (/undefined|\[object/.test(text)) err('broken template value in text');
  if (/Sephora|LVMH|Castorama|Kingfisher|Remmers/i.test(d.toString())) err('client brand name on page');
  if (/garantiert(em|es|er)? Ergebnis|guaranteed results?|guarantee the result|гарантируем результат/i.test(text)) err('guarantee claim');
  for (const s of d.querySelectorAll('script[type="application/ld+json"]')) for (const g of JSON.parse(s.innerHTML)['@graph']) if (g['@type'] === 'FAQPage') for (const q of g.mainEntity)
    if (!text.includes(norm(q.name)) || !text.includes(norm(q.acceptedAnswer.text))) err('FAQ markup differs from visible text: ' + q.name);
  for (const a of d.querySelectorAll('a[href], link[href], script[src]')) {
    let h = a.getAttribute('href') ?? a.getAttribute('src');
    if (h.startsWith(HOST)) h = h.slice(HOST.length) || '/';
    if (h.startsWith('#') && h !== '#') { if (!ids.includes(h.slice(1))) err('dead anchor ' + h); continue; }
    if (!h.startsWith('/')) continue;
    const [p, hash] = h.split('#'); const t = resolve(p);
    if (!t) err('dead link ' + h); else if (hash && !P.get(t)?.getElementById(hash)) err('dead anchor ' + h);
  }
}
// hreflang: every target on this host must exist, be indexable and link back.
for (const [c, d] of canon) for (const l of d.querySelectorAll('link[hreflang]').map((x) => x.getAttribute('href'))) {
  if (!l.startsWith(HOST + '/')) continue;
  const o = canon.get(l); if (!o) errors.push(`${c}: hreflang to missing or noindex ${l}`);
  else if (!o.querySelectorAll('link[hreflang]').some((x) => x.getAttribute('href') === c)) errors.push(`${c}: hreflang not reciprocal with ${l}`);
}
// Every article must exist in every language.
const A = 'src/content/articles', langs = readdirSync('src/content/ui').map((f) => f.slice(0, 2));
const slugs = new Set(langs.flatMap((l) => (existsSync(join(A, l)) ? readdirSync(join(A, l)) : [])));
for (const l of langs) for (const s of slugs) if (!existsSync(join(A, l, s))) errors.push(`article ${s} is missing in ${l}`);
const locs = [...readFileSync(join(dir, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) if (!canon.has(l)) errors.push('sitemap has non-indexable ' + l);
for (const c of canon.keys()) if (!locs.includes(c) && !/\/(privacy|terms|cookies)$/.test(c)) errors.push('missing in sitemap ' + c);
// The one inline script must match the hash in the CSP header.
if (!isRu) {
  const csp = readFileSync(join(dir, '_headers'), 'utf8');
  for (const [f, d] of P) for (const s of d.querySelectorAll('script:not([src]):not([type="application/ld+json"])'))
    if (!csp.includes(createHash('sha256').update(s.innerHTML).digest('base64'))) errors.push(`${f}: inline script blocked by CSP`);
}
if (errors.length) { console.error(errors.join('\n') + `\n\n${errors.length} problem(s)`); process.exit(1); }
// AI licence: robots.txt must point to it on its own host.
if (!readFileSync(join(dir, 'robots.txt'), 'utf8').startsWith(`License: ${HOST}/license.xml`) || !existsSync(join(dir, 'license.xml'))) { console.error('license.xml is missing or not in robots.txt'); process.exit(1); }
// IndexNow key file must hold its own name.
const key = readdirSync(dir).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!key || readFileSync(join(dir, key), 'utf8').trim() !== key.slice(0, 32)) { console.error('IndexNow key file is missing or wrong'); process.exit(1); }
console.log(`OK: ${P.size} pages, ${canon.size} indexable, ${locs.length} in sitemap (${relative('.', dir)})`);
