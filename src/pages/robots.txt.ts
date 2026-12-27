import { target } from '../lib/locales.mjs';
// Utility pages are noindex. They stay crawlable, otherwise engines cannot see the noindex.
export const GET = () => new Response(`License: ${target.site}/license.xml\n\nUser-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\n\nSitemap: ${target.site}/sitemap.xml\n`);
