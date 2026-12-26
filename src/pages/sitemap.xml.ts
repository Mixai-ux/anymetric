import { homePages, insightLangs, live, liveArticles } from '../lib/routes';
import { homes, url } from '../lib/site';
export const GET = () => {
  const rows = [
    ...homePages.map((l) => ({ l, d: homes.find((h) => h.id === l)!.data as any })).filter((x) => x.d.status === 'published').map((x) => [url(x.l, ''), x.d.updated]),
    ...[...live, ...liveArticles].map((p) => [url(p.lang, p.slug), p.entry.data.updated]),
    ...insightLangs.map((l) => [url(l, 'insights/'), liveArticles.filter((a) => a.lang === l).map((a) => a.entry.data.updated).sort().at(-1)]),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.map(([u, d]) => `  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
};
