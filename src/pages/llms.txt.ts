import { buildLangs } from '../lib/locales.mjs';
import { homes, url } from '../lib/site';
import { live } from '../lib/routes';
export const GET = () => {
  const main = homes.find((h) => h.id === buildLangs[0])!.data as any;
  const list = (lang: string) => live.filter((p) => p.lang === lang).map((p) => `- [${p.entry.data.h1}](${url(lang, p.slug)}.md): ${p.entry.data.description}`).join('\n');
  return new Response(`# Anymetric\n\n> ${main.orgDescription}\n\nContact: lab@anymetric.ai\n\n${buildLangs.filter((l) => live.some((p) => p.lang === l)).map((l) => `## Pages (${l})\n\n${list(l)}`).join('\n\n')}\n`);
};
