import { LOCALES, buildLangs } from './locales.mjs';
import { LEGAL, homes, legals, pages } from './site';

export const servicePages = buildLangs.flatMap((lang) => pages.filter((p) => p.id.startsWith(lang + '/')).map((entry) => ({ lang, slug: entry.id.slice(lang.length + 1), entry })));
export const homePages = buildLangs.filter((l) => homes.some((h) => h.id === l));
const utility = buildLangs.flatMap((lang) => ['feedback', 'thank-you', ...LEGAL.filter((k) => legals.some((l) => l.id === `${lang}/${k}`)), ...(LOCALES[lang].prefix ? [] : ['404'])].map((slug) => ({ lang, slug })));
const full = (lang: string, slug: string) => (LOCALES[lang].prefix + '/' + slug).slice(1);

export const routes = [
  ...servicePages.map((p) => ({ params: { path: full(p.lang, p.slug) }, props: { kind: 'service', ...p } })),
  ...utility.map((p) => ({ params: { path: full(p.lang, p.slug) }, props: { kind: 'simple', ...p } })),
];
export const live = servicePages.filter((p) => p.entry.data.status === 'published');
