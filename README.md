# anymetric.ai

Static site for [anymetric.ai](https://anymetric.ai), hosted on Cloudflare Pages (auto-deploy on push to main). Russian mirror: separate repo `anymetric-ru`, GitHub Pages, ru.anymetric.ai.

- No build step. Shared styles in `site.css`, shared scripts: `lang-detect.js`, `consent.js` (Clarity loads only after consent).
- Forms post to web3forms; leads arrive by email.
- `_headers` (security headers and cache rules), `_redirects`, `functions/_middleware.js` (country cookie, HTML only).
- Service pages are generated from templates kept outside this repo. Edit with care, or regenerate.
