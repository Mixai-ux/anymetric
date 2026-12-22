// One place for languages and hosts. To add a language: add a line here,
// add src/content/{ui,home}/<lang>.yaml and at least one page in src/content/pages/<lang>/.
const MAIN = 'https://anymetric.ai';
const RU = 'https://ru.anymetric.ai'; // GitHub Pages mirror: the main host is blocked in Russia.

export const LOCALES = {
  en: { target: 'main', site: MAIN, prefix: '', og: 'en_GB', name: 'English', dir: 'ltr' },
  de: { target: 'main', site: MAIN, prefix: '/de', og: 'de_DE', name: 'Deutsch', dir: 'ltr' },
  ru: { target: 'ru', site: RU, prefix: '', og: 'ru_RU', name: 'Русский', dir: 'ltr' },
};

const TARGETS = {
  main: { site: MAIN, outDir: './dist', formKey: 'f3a97c7b-e8d0-408e-a656-324195bd8499', subject: '[anymetric]' },
  ru: { site: RU, outDir: './dist-ru', formKey: '69e73890-eac7-48c0-a893-64889a397db0', subject: '[anymetric ru]' },
};

const id = process.env.TARGET === 'ru' ? 'ru' : 'main';
export const target = { id, ...TARGETS[id] };
export const LANGS = Object.keys(LOCALES);
export const buildLangs = LANGS.filter((l) => LOCALES[l].target === id);
