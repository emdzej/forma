// The kit's words in more than one language (en, pl). The English text is the key: t('Send report') is
// that, or its translation in the language chosen. A page's own words come in with words(lang, {...}),
// imported ahead of the modules that use them (a module may call t() as it loads).
//
//   t('Sent {when}', { when })         {name} is put in (as text; htm never parses it)
//   tn(n, '{n} answer', '{n} answers') the form for n: English one and other; a translation gives every
//                                       form its language has, keyed by the English one (Polish: one, few,
//                                       many; Intl.PluralRules says which)
//
// The language: chosen in this browser (setLang, kept like the theme; the page loads again in it), else
// the browser's first one we have, else English. js/theme.js puts it on <html lang> before the page paints.

export const LANGS = [['en', 'English'], ['pl', 'Polski']];
// kept under the app's name (<html data-app>, as theme.js reads it)
export const app = () => (typeof document !== 'undefined' && document.documentElement.getAttribute('data-app')) || 'forma';
const KEY = app() + '.lang';
const have = (l) => LANGS.some(([k]) => k === l);

function pick() {
  try { const l = localStorage.getItem(KEY); if (l && have(l)) return l; } catch (_) { /* (no storage) */ }
  for (const l of navigator.languages || [navigator.language || 'en']) {
    const base = String(l).toLowerCase().split('-')[0];
    if (have(base)) return base;
  }
  return 'en';
}
const current = pick();

// lang: the language the page is in ('en', 'pl'); chosen: what's kept in this browser ('' when it
// follows the browser)
export const lang = () => current;
export const chosen = () => { try { return localStorage.getItem(KEY) || ''; } catch (_) { return ''; } };
// setLang(l): kept, and the page loaded again in it ('' follows the browser)
export function setLang(l) {
  try { if (l && have(l)) localStorage.setItem(KEY, l); else localStorage.removeItem(KEY); } catch (_) { /* (for this page only) */ }
  location.reload();
}

const dicts = { en: {} };
// words(lang, dict): translations for lang, English text to its words (a string, or the plural forms)
export function words(l, dict) { dicts[l] = Object.assign(dicts[l] || {}, dict); }

const fill = (s, vars) => (vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s);
const rules = new Intl.PluralRules(current);
// the language's plural forms, in CLDR's order (pl: one, few, many, other)
const forms = ['zero', 'one', 'two', 'few', 'many', 'other'].filter((c) => rules.resolvedOptions().pluralCategories.includes(c));

export function t(en, vars) {
  const w = (dicts[current] || {})[en];
  return fill(typeof w === 'string' ? w : en, vars);
}
export function tn(n, one, other, vars) {
  const all = { n, ...vars };
  const w = (dicts[current] || {})[one];
  if (Array.isArray(w)) {
    const i = forms.indexOf(rules.select(n));
    return fill(w[i >= 0 && i < w.length ? i : w.length - 1], all);
  }
  return fill(n === 1 ? one : other, all);
}
// (other, the forms for fractions, may be left out: the last one given stands in)

// locale: for Intl and toLocale*String (a Polish page has Polish dates)
export const locale = () => current;

// dictionary(l): the words given for l (the checker, i18n.test.mjs)
export const dictionary = (l) => dicts[l] || {};
