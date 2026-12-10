// md.js in Node, on a DOM of a few lines: what markdown becomes, and that nothing a user wrote becomes
// markup or reaches out. node --test internal/webkit/kit/md.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

class Node_ { constructor(name) { this.nodeName = name; this.childNodes = []; this.attrs = {}; }
  append(...ns) { for (const n of ns) { if (n.nodeName === '#fragment') this.childNodes.push(...n.childNodes.splice(0)); else this.childNodes.push(n); } }
  get firstChild() { return this.childNodes[0]; }
  set textContent(t) { this.childNodes = [new Text_(t)]; }
  set href(v) { this.attrs.href = v; } set target(v) { this.attrs.target = v; } set rel(v) { this.attrs.rel = v; }
  set alt(v) { this.attrs.alt = v; } set src(v) { this.attrs.src = v; } set start(v) { this.attrs.start = v; }
  html() {
    const inner = this.childNodes.map((c) => c.html()).join('');
    if (this.nodeName === '#fragment') return inner;
    const tag = this.nodeName.toLowerCase();
    const at = Object.entries(this.attrs).map(([k, v]) => ` ${k}="${v}"`).join('');
    return tag === 'br' || tag === 'hr' || tag === 'img' ? `<${tag}${at}>` : `<${tag}${at}>${inner}</${tag}>`;
  } }
class Text_ { constructor(t) { this.nodeName = '#text'; this.t = String(t); } html() { return this.t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); } }
globalThis.document = {
  createElement: (t) => new Node_(t.toUpperCase()),
  createTextNode: (t) => new Text_(t),
  createDocumentFragment: () => new Node_('#fragment'),
};
const MD = new Function(readFileSync(new URL('./md.js', import.meta.url), 'utf8') + '\nreturn MD;')();
const html = (src, opts) => MD.render(src, opts).html();

test('blocks and inlines', () => {
  assert.equal(html('# Title\n\nSome **bold**, *it*, ~~gone~~ and `x < y`.'),
    '<h3>Title</h3><p>Some <strong>bold</strong>, <em>it</em>, <del>gone</del> and <code>x &lt; y</code>.</p>');
  assert.equal(html('- one\n- two\n\n1. a\n2. b'), '<ul><li>one</li><li>two</li></ul><ol><li>a</li><li>b</li></ol>');
  assert.equal(html('> quoted\n> more'), '<blockquote><p>quoted\nmore</p></blockquote>');
  assert.equal(html('```\n<b>raw</b>\n```'), '<pre><code>&lt;b&gt;raw&lt;/b&gt;</code></pre>');
  assert.equal(html('| a | b |\n|---|---|\n| 1 | 2 |'), '<table><thead><tr><th>a</th><th>b</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>');
  assert.equal(html('line one  \nline two'), '<p>line one<br>line two</p>');
  assert.equal(html('snake_case_name stays'), '<p>snake_case_name stays</p>');
});

test('links: http, https, mailto only', () => {
  assert.equal(html('[site](https://example.com)'), '<p><a href="https://example.com" target="_blank" rel="noopener noreferrer nofollow">site</a></p>');
  assert.equal(html('[x](javascript:alert(1))'), '<p>x</p>');
  assert.equal(html('[x](data:text/html,hi)'), '<p>x</p>');
  assert.match(html('see https://example.com/a.'), /<a href="https:\/\/example.com\/a"[^>]*>https:\/\/example.com\/a<\/a>\.<\/p>$/);
});

test('no raw HTML, no remote images', () => {
  assert.equal(html('<img src=x onerror=alert(1)>'), '<p>&lt;img src=x onerror=alert(1)&gt;</p>');
  assert.equal(html('<script>alert(1)</script>'), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
  assert.equal(html('![pixel](https://tracker.example/p.gif)'), '<p>[image not shown: pixel]</p>');
});

test('images: the report\'s own attachments, through the callback', () => {
  const opts = { image: (name, alt) => { const i = document.createElement('img'); i.alt = alt; i.src = 'blob:' + name; return i; } };
  assert.equal(html('look ![the kerb](attachment:shot.jpg)', opts), '<p>look <img alt="the kerb" src="blob:shot.jpg"></p>');
  assert.equal(html('![x](attachment:none.jpg)', { image: () => null }), '<p>[x]</p>');
});
