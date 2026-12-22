// GitHub Pages needs CNAME and .nojekyll (otherwise it drops the _astro folder). Cloudflare-only files are removed.
import { writeFileSync, rmSync } from 'node:fs';
writeFileSync('dist-ru/CNAME', 'ru.anymetric.ai\n'); writeFileSync('dist-ru/.nojekyll', '');
for (const f of ['_headers', '_redirects']) rmSync('dist-ru/' + f, { force: true });
