// The Russian mirror is on GitHub Pages, which cannot send noindex for PDFs. Keep only the Russian file there.
import { readdirSync, rmSync } from 'node:fs';
for (const f of readdirSync('dist-ru/files')) if (f.endsWith('.pdf') && !f.endsWith('-ru.pdf')) rmSync(`dist-ru/files/${f}`);
