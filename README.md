# anymetric.ai

Astro, static output. One repository builds two sites from the same content:

| Site | Command | Output | Hosting |
|---|---|---|---|
| anymetric.ai (EN, DE, PT-BR, AR) | `npm run build` | `dist` | Cloudflare Pages |
| ru.anymetric.ai (RU) | `npm run build:ru` | `dist-ru` | GitHub Pages, repo `anymetric-ru` |

Cloudflare Pages settings: build command `npm run build`, output directory `dist`. Node version comes from `.node-version`.

## Where things are

- `src/content/pages/<lang>/<page>.md`: service page text, SEO fields, FAQ. File name = URL.
- `src/content/home/<lang>.yaml`: homepage. `src/content/ui/<lang>.yaml`: menu, buttons, forms, footer.
- `src/content/legal/<lang>/`: privacy, terms, cookies.
- `src/lib/locales.mjs`: languages and hosts. `src/lib/site.ts`: menu order.

Generated on build, never edited by hand: canonical, hreflang, JSON-LD, sitemap.xml, robots.txt, llms.txt, Markdown copies (`/product-audit.md`).

## Everyday tasks

- **Edit a text:** change the `.md` file, set `updated`, commit.
- **Translate a page:** copy the EN file to the language folder with the same name, translate, set `status: draft`, run `npm run i18n -- sync <lang>/<page>`.
- **Publish a translation:** after a native speaker has checked it, remove `status: draft`. The page then enters hreflang, sitemap and llms.txt by itself.
- **Languages in the menu:** a language appears once its homepage is published, or earlier with `menu: true` in `locales.mjs`. Drafts open by direct link for the reviewer.
- **See outdated translations:** `npm run i18n`.
- **Add a language:** one line in `locales.mjs`, one line in `SUGGEST` in `src/scripts/site.js`, then `ui`, `home` and at least one page. CSS uses logical properties (`padding-inline-start`, `inset-inline-end`), so right-to-left works from `dir: 'rtl'`.

`npm run build` stops if a link is dead, FAQ markup differs from the text, a client brand or a guarantee appears, or hreflang is not reciprocal.

## Playbook

Text: `playbook/<lang>.md` for all seven languages, sources in `playbook/sources.txt`. After an edit run `python3 scripts/playbook.py` (needs Playwright with Chromium) and commit the PDFs in `public/files`. The form gives the file right after submit; each language gets its own PDF.

## Insights
Articles, no byline: `src/content/articles/<lang>/<slug>.md` → `/insights/<slug>`. Strings of the list page: `src/content/insights/<lang>.yaml`.
The list at `/insights/`, menus, sitemap, llms.txt and Markdown copies update by themselves. Same slug in all languages = hreflang set. The build fails when an article is missing in any language.
Every outside figure needs a link in the last section of the article. `status: draft` keeps an article noindex and out of the lists.
