# Rules for AI work in this repo

Content mode (default): change only `src/content/**`. Read only the file being edited, plus its EN source when translating.
Code mode (only when asked): `src/components`, `src/lib`, `src/scripts`, `src/styles`, `scripts`.

- Facts and figures only from existing content: +103%, ×3, +58%, 50+ audits. Nothing invented, no guarantees, no client brand names.
- Titles up to 56 characters without the brand, descriptions 50 to 160. No long dashes in text. The brand is "Anymetric" in titles.
- New translations start as `status: draft`. Only the owner removes it.
- Always finish with `npm run i18n`, `npm run build`, `npm run build:ru`.
