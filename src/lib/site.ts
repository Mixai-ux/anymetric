import { getCollection } from 'astro:content';
import { LOCALES, LANGS, target } from './locales.mjs';

export const pages = await getCollection('pages');
export const homes = await getCollection('home');
export const uis = await getCollection('ui');
export const articles = await getCollection('articles');
export const insights = await getCollection('insights');
export const legals = await getCollection('legal');
export const LEGAL = ['privacy', 'terms', 'cookies'];

const has = new Map<string, any>();
for (const p of pages) has.set(p.id, p);
for (const p of legals) has.set(p.id, { data: { status: 'published' } });
for (const a of articles) has.set(a.id.replace('/', '/insights/'), a);
// The list page appears once the language has a published article.
for (const i of insights) if (articles.some((a) => a.id.startsWith(i.id + '/') && a.data.status === 'published')) has.set(`${i.id}/insights/`, i);
for (const h of homes) has.set(`${h.id}/`, h);

export const ui = (lang: string) => uis.find((u) => u.id === lang)!.data as any;
export const page = (lang: string, slug: string) => has.get(`${lang}/${slug}`);
const isLive = (lang: string, slug: string) => page(lang, slug)?.data.status === 'published';

export const path = (lang: string, slug: string) => `${LOCALES[lang].prefix}/${slug}`;
export const url = (lang: string, slug: string) => LOCALES[lang].site + path(lang, slug);

/** Internal link in the reader's language; falls back to English when the page is not translated. */
export function href(lang: string, link: string): string {
  if (!link.startsWith('/')) return link;
  const [slug, hash] = link.slice(1).split('#');
  const l = has.has(`${lang}/${slug}`) ? lang : 'en';
  const base = LOCALES[l].target === target.id ? path(l, slug) : url(l, slug);
  return base + (hash ? `#${hash}` : '');
}
export const isFallback = (lang: string, slug: string) => lang !== 'en' && !has.has(`${lang}/${slug}`);

/** hreflang set: published versions only, so links are always reciprocal. */
export const alternates = (slug: string) => LANGS.filter((l) => isLive(l, slug)).map((l) => ({ lang: LOCALES[l].code, href: url(l, slug) }));
/** Languages offered to visitors: published ones, plus those switched on in locales.mjs. */
export const menuLangs = (current: string) => LANGS.filter((l) => l === current || isLive(l, '') || (LOCALES[l].menu && has.has(`${l}/`)));

export const label = (lang: string, slug: string) => (page(lang, slug) ?? page('en', slug)).data.nav;

export const NAV = {
  work: ['product-management-outsourcing', 'ai-product-management', 'product-team', 'project-management'],
  fix: ['customer-acquisition', 'onboarding-activation', 'conversion-optimization', 'customer-retention', 'ai-agents'],
  ai: ['geo-aeo-optimization', 'on-premise-ai'],
  audit: ['product-audit', 'ux-audit', 'customer-journey-audit', 'performance-audit', 'seo-audit'],
  company: ['results', 'white-label', 'playbook', 'insights/'],
};
/** Date in the reader's language. */
export const fmtDate = (lang: string, d: string) => new Date(d).toLocaleDateString(LOCALES[lang].code + (lang === 'ar' ? '-u-nu-latn' : lang === 'en' ? '-GB' : ''), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** Menus list only pages that exist in this language. */
export const own = (lang: string, slugs: string[]) => slugs.filter((s) => has.has(`${lang}/${s}`));
