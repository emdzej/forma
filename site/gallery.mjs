// After storybook build: the kit's files at /kit/ and the Preact gallery at /preact/ (it loads the
// kit from /kit/, as an app's pages do), and the custom domain for GitHub Pages.
import { cpSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const out = resolve(process.argv[2] ?? "dist");
const root = resolve(import.meta.dirname, "..");
for (const d of ["css", "fonts", "js", "preact"]) {
  cpSync(resolve(root, d), resolve(out, "kit", d), { recursive: true, filter: (f) => !f.endsWith(".test.mjs") && !f.endsWith(".d.ts") });
}
const page = resolve(root, "cmd/forma-gallery/page");
mkdirSync(resolve(out, "preact"), { recursive: true });
for (const f of readdirSync(page)) {
  const s = readFileSync(resolve(page, f), "utf8");
  writeFileSync(resolve(out, "preact", f), f === "index.html" ? s.replace('src="/gallery.js"', 'src="./gallery.js"') : s, { flag: "w" });
}
writeFileSync(resolve(out, "CNAME"), "forma.emdzej.pl\n");
console.log("kit, preact gallery and CNAME in", out);
