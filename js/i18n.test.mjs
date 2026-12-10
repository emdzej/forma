// Every t() and tn() in the sources has its words in each catalog, with the same {names} in them:
//   node i18n.test.mjs [--over <app's kit dir>]... <catalog.js>... -- <source.js>...
// (a catalog: words('pl', {...}), the English text to its translation). An entry no source uses is
// reported too (the last catalog's), not failed on.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { register } from 'node:module';
import { resolve } from 'node:path';

// --over <dir>: an app's own /kit/ files, over the kit's (as forma.Overlay serves them); any number
const args = [], overs = [];
for (let a = process.argv.slice(2), i = 0; i < a.length; i++) { if (a[i] === '--over') overs.push(resolve(a[++i]) + '/'); else args.push(a[i]); }
const cut = args.indexOf('--');
const catalogs = args.slice(0, cut), sources = args.slice(cut + 1);
if (cut < 0 || !catalogs.length || !sources.length) { console.error('usage: node i18n.test.mjs <catalog.js>... -- <source.js>...'); process.exit(2); }

// a page's catalog imports /kit/js/i18n.js, as the browser has it: here, from this kit (forma's root)
const kit = pathToFileURL(resolve(import.meta.dirname, '..') + '/').href;
const overURLs = overs.map((d) => pathToFileURL(d).href);
register('data:text/javascript,' + encodeURIComponent(`import { existsSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const overs = ${JSON.stringify(overURLs)};
export async function resolve(s, c, next) {
  if (!s.startsWith('/kit/')) return next(s, c);
  const own = overs.map((o) => o + s.slice(5)).find((u) => existsSync(fileURLToPath(u)));
  return { url: own || ${JSON.stringify(kit)} + s.slice(5), shortCircuit: true };
}`));
globalThis.location = { reload() {} };
const i18n = await import(pathToFileURL(resolve(import.meta.dirname, 'i18n.js')));
const before = {};
for (const c of catalogs) {
  for (const [l] of i18n.LANGS) before[l] = new Set(Object.keys(i18n.dictionary(l)));
  await import(pathToFileURL(resolve(c)));
}
// (an entry not used is reported for the last catalog only: the page's own, not the kit's it shares)

const lit = String.raw`('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")`;
const one = new RegExp(String.raw`(?<![\w.$])t\(\s*` + lit, 'g');
const many = new RegExp(String.raw`(?<![\w.$])tn\(\s*[^,()]+(?:\([^()]*\))?\s*,\s*` + lit + String.raw`\s*,\s*` + lit, 'g');
const str = (s) => Function('return ' + s)();
const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

const used = new Map(); // English: [where, plural]
for (const f of sources) {
  const src = readFileSync(f, 'utf8');
  for (const m of src.matchAll(one)) used.set(str(m[1]), [f, false]);
  for (const m of src.matchAll(many)) used.set(str(m[1]), [f, true, str(m[2])]);
}

let bad = 0;
for (const [l] of i18n.LANGS.filter(([k]) => k !== 'en')) {
  const d = i18n.dictionary(l);
  for (const [en, [f, plural]] of used) {
    const w = d[en];
    if (w === undefined) { console.log(`${l}: missing (${f}): ${JSON.stringify(en)}`); bad++; continue; }
    if (plural !== Array.isArray(w)) { console.log(`${l}: ${plural ? 'plural forms wanted' : 'a plain string wanted'}: ${JSON.stringify(en)}`); bad++; continue; }
    for (const x of plural ? w : [w]) if (names(x) !== names(en) && !(plural && names(x) === names(en))) { console.log(`${l}: {names} differ: ${JSON.stringify(en)} -> ${JSON.stringify(x)}`); bad++; }
  }
  for (const en of Object.keys(d)) if (!used.has(en) && !before[l].has(en)) console.log(`${l}: not used (fine): ${JSON.stringify(en)}`);
}
console.log(bad ? `${bad} problem(s), ${used.size} strings` : `ok, ${used.size} strings`);
process.exit(bad ? 1 : 0);
