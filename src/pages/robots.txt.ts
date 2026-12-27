import { target } from '../lib/locales.mjs';
// Utility pages are noindex. They stay crawlable, otherwise engines cannot see the noindex.
export const GET = () => new Response(`User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\n\nSitemap: ${target.site}/sitemap.xml\n`);
