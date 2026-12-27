import { live, liveArticles } from '../lib/routes';
import { LOCALES } from '../lib/locales.mjs';
import { href, url } from '../lib/site';
// Markdown copy of every service page and article for AI agents (noindex via _headers, canonical stays HTML).
export const getStaticPaths = () => [...live, ...liveArticles].map((p) => ({ params: { path: (LOCALES[p.lang].prefix + '/' + p.slug).slice(1) }, props: p }));
export const GET = ({ props: { lang, slug, entry } }: any) => {
  const d = entry.data;
  const abs = (md: string) => md.replace(/\]\((\/[^)]*)\)/g, (_, l) => `](${new URL(href(lang, l), url(lang, ''))})`);
  return new Response(`# ${d.h1}\n\n${d.sub}\n\nSource: ${url(lang, slug)}${d.published ? `\nPublished: ${d.published}` : ''}\nUpdated: ${d.updated}\n\n${abs(entry.body.replace(/<!--[^]*?-->\n*/g, '').trim())}${d.faq ? `\n\n## FAQ\n\n${d.faq.map((x: any) => `### ${x.q}\n\n${x.a}`).join('\n\n')}` : ''}\n`);
};
