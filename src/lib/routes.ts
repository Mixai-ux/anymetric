import { LOCALES, buildLangs } from './locales.mjs';
import { LEGAL, articles, homes, legals, page, pages } from './site';

export const servicePages = buildLangs.flatMap((lang) => pages.filter((p) => p.id.startsWith(lang + '/')).map((entry) => ({ lang, slug: entry.id.slice(lang.length + 1), entry })));
export const articlePages = buildLangs.flatMap((lang) => articles.filter((a) => a.id.startsWith(lang + '/')).map((entry) => ({ lang, slug: 'insights/' + entry.id.slice(lang.length + 1), entry })))
  .sort((a, b) => b.entry.data.published.localeCompare(a.entry.data.published));
export const homePages = buildLangs.filter((l) => homes.some((h) => h.id === l));
const utility = buildLangs.flatMap((lang) => ['feedback', 'thank-you', ...LEGAL.filter((k) => legals.some((l) => l.id === `${lang}/${k}`)), ...(LOCALES[lang].prefix ? [] : ['404'])].map((slug) => ({ lang, slug })));
const full = (lang: string, slug: string) => (LOCALES[lang].prefix + '/' + slug).slice(1);

export const routes = [
  ...servicePages.map((p) => ({ params: { path: full(p.lang, p.slug) }, props: { kind: 'service', ...p } })),
  ...articlePages.map((p) => ({ params: { path: full(p.lang, p.slug) }, props: { kind: 'article', ...p } })),
  ...utility.map((p) => ({ params: { path: full(p.lang, p.slug) }, props: { kind: 'simple', ...p } })),
];
const published = (p: { entry: any }) => p.entry.data.status === 'published';
export const live = servicePages.filter(published);
export const liveArticles = articlePages.filter(published);
/** Languages of this build that have an Insights list. */
export const insightLangs = buildLangs.filter((l) => page(l, 'insights/')?.data.status === 'published');
