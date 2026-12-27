// One place for languages and hosts. To add a language: add a line here,
// add src/content/{ui,home}/<lang>.yaml and at least one page in src/content/pages/<lang>/.
const MAIN = 'https://anymetric.ai';
const RU = 'https://ru.anymetric.ai'; // GitHub Pages mirror: the main host is blocked in Russia.

// A language appears in the menu once its homepage is published, or earlier with menu: true.
export const LOCALES = {
  en: { code: 'en', target: 'main', site: MAIN, prefix: '', og: 'en_GB', name: 'English', dir: 'ltr' },
  de: { code: 'de', target: 'main', site: MAIN, prefix: '/de', og: 'de_DE', name: 'Deutsch', dir: 'ltr', menu: true },
  pt: { code: 'pt-BR', target: 'main', site: MAIN, prefix: '/pt-br', og: 'pt_BR', name: 'Português', dir: 'ltr', menu: true },
  ar: { code: 'ar', target: 'main', site: MAIN, prefix: '/ar', og: 'ar_AR', name: 'العربية', dir: 'rtl', menu: true },
  es: { code: 'es', target: 'main', site: MAIN, prefix: '/es', og: 'es_LA', name: 'Español', dir: 'ltr', menu: true },
  fr: { code: 'fr', target: 'main', site: MAIN, prefix: '/fr', og: 'fr_FR', name: 'Français', dir: 'ltr', menu: true },
  ru: { code: 'ru', target: 'ru', site: RU, prefix: '', og: 'ru_RU', name: 'Русский', dir: 'ltr' },
};

const TARGETS = {
  main: { site: MAIN, outDir: './dist', formKey: 'f3a97c7b-e8d0-408e-a656-324195bd8499', subject: '[anymetric]' },
  ru: { site: RU, outDir: './dist-ru', formKey: '69e73890-eac7-48c0-a893-64889a397db0', subject: '[anymetric ru]' },
};

const id = process.env.TARGET === 'ru' ? 'ru' : 'main';
export const target = { id, ...TARGETS[id] };
/** One company, one entity: both hosts point to the same @id in JSON-LD. */
export const ORG = MAIN + '/#org';
export const LANGS = Object.keys(LOCALES);
export const buildLangs = LANGS.filter((l) => LOCALES[l].target === id);
