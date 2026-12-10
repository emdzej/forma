// forma for Preact: Preact with htm (no build step: a page imports this from /kit/preact/kit.js), and
// the parts built on it, on forma.css's classes. Text goes into the page as text: htm's ${...} never
// parses markup, and nothing here sets innerHTML.

import { h, render, Fragment } from './vendor/preact.js';
import { useState, useEffect, useRef, useMemo, useCallback, useLayoutEffect } from './vendor/hooks.js';
import htm from './vendor/htm.js';
import { t, lang, locale, chosen, setLang, LANGS, app } from '../js/i18n.js';
import '../js/pl.js';

export const html = htm.bind(h);
export { h, render, Fragment, useState, useEffect, useRef, useMemo, useCallback, useLayoutEffect };
export { t, tn, lang, locale, setLang, words } from '../js/i18n.js';

// --- the API: JSON, its errors as ApiError (the server's words), a 401 to onSignedOut ---

export class ApiError extends Error {
  constructor(status, message, problems) { super(message); this.status = status; this.problems = problems || null; }
}

// client({ base, headers, onSignedOut }): call(method, path, body) resolves with the JSON (null for 204).
// headers go on changing requests (a header a form from elsewhere can't set). The page's language goes on
// every one (Accept-Language), so the server's words come back in it.
export function client({ base = '', headers = {}, onSignedOut = () => location.reload() } = {}) {
  return async function call(method, path, body) {
    const changing = method !== 'GET' && method !== 'HEAD';
    const r = await fetch(base + path, { method, credentials: 'same-origin',
      headers: { 'Accept-Language': lang(), ...(changing ? headers : {}), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined });
    if (r.status === 401) { onSignedOut(); throw new ApiError(401, t('Signed out')); }
    const data = r.status === 204 ? null : await r.json().catch(() => null);
    if (!r.ok) throw new ApiError(r.status, (data && data.error) || t('The server answered {status}.', { status: r.status }), data && data.problems);
    return data;
  };
}

// --- words and numbers ---

// ago: how long ago, short ('5 min'; a date when it's long ago); since: the same as words ('5 min ago')
function span(s) {
  if (!s) return null;
  const sec = (Date.now() - new Date(s).getTime()) / 1000;
  if (sec < 60) return { now: true };
  if (sec < 3600) return { n: Math.floor(sec / 60), u: 'min' };
  if (sec < 86400) return { n: Math.floor(sec / 3600), u: 'h' };
  if (sec < 86400 * 30) return { n: Math.floor(sec / 86400), u: 'd' };
  return { date: new Date(s).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' }) };
}
const unit = (x) => (x.u === 'min' ? t('{n} min', x) : x.u === 'h' ? t('{n} h', x) : t('{n} d', x));
export function ago(s) {
  const x = span(s);
  return !x ? '—' : x.now ? t('now') : x.date || unit(x);
}
export function since(s) {
  const x = span(s);
  return !x ? '—' : x.now ? t('now') : x.date || t('{span} ago', { span: unit(x) });
}
export const when = (s) => (s ? new Date(s).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' }) : '—');
const num = (n, d) => n.toLocaleString(locale(), { maximumFractionDigits: d });
export const size = (n) => (n < 1024 ? num(n, 0) + ' B' : n < 1 << 20 ? num(Math.round(n / 1024), 0) + ' KB' : num(n / (1 << 20), 1) + ' MB');
// plural(n, one, many): n and the word for it, in English. Translated text: tn().
export const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
const cx = (...c) => c.filter(Boolean).join(' ');

// --- the parts ---

// Button: kind '' (plain), 'primary', 'danger' or 'quiet'; type 'button' unless given.
export function Button({ kind, class: cls, type = 'button', children, ...rest }) {
  return html`<button type=${type} class=${cx('btn', kind, cls)} ...${rest}>${children}</button>`;
}

// Pill: a status, by its tone (ok, warn, danger, off, live; or a ticket's status)
export const Pill = ({ tone, children }) => html`<span class=${cx('st', tone)}>${children}</span>`;

// Field: a label, its control (the children) and a hint under it
export function Field({ label, hint, wide, class: cls, children }) {
  return html`<label class=${cx('field', wide && 'wide', cls)}><span>${label}</span>${children}${hint ? html`<span class="hint">${hint}</span>` : null}</label>`;
}
export const Check = ({ label, children, ...rest }) => html`<label class="check"><input type="checkbox" ...${rest} />${label}${children}</label>`;

// Problem: what went wrong, said where it happened (nothing when there's nothing)
export const Problem = ({ error }) => (error ? html`<p class="problem" role="alert">${error.message || String(error)}</p>` : null);
export const Empty = ({ children }) => html`<p class="empty-state">${children}</p>`;

// Facts: a short list of label and value ([label, value] pairs; a null value left out)
export const Facts = ({ items }) => html`<dl class="facts">${items.filter((x) => x && x[1] != null).map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>`;

// Dialog: modal while it's mounted; onClose when it's dismissed (Escape, or a button that calls it).
// As a form (onSubmit), Enter submits it.
export function Dialog({ title, onClose, onSubmit, class: cls, children, actions }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    const first = d.querySelector('input:not([disabled]), textarea, select');
    if (first) first.focus();
    return () => { if (d.open) d.close(); };
  }, []);
  const cancel = (e) => { e.preventDefault(); onClose && onClose(); };
  const submit = (e) => { e.preventDefault(); onSubmit && onSubmit(e); };
  const inner = html`${title ? html`<h2>${title}</h2>` : null}${children}${actions ? html`<div class="acts">${actions}</div>` : null}`;
  return html`<dialog ref=${ref} class=${cls} aria-label=${title} onCancel=${cancel}>
    ${onSubmit ? html`<form class="dlg" onSubmit=${submit}>${inner}</form>` : html`<div class="dlg">${inner}</div>`}
  </dialog>`;
}

// ConfirmTyped: a dialog that goes ahead only once `word` is typed (a name, an id). onConfirm may throw:
// its message is shown and the dialog stays.
export function ConfirmTyped({ title, word, ok = t('Remove'), onConfirm, onClose, children }) {
  const [typed, setTyped] = useState('');
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const go = async () => {
    if (typed.trim() !== word) return setErr(new Error(t('That isn\'t {word}.', { word })));
    setBusy(true);
    try { await onConfirm(); } catch (e) { setErr(e); setBusy(false); }
  };
  return html`<${Dialog} title=${title} onClose=${onClose} onSubmit=${go}
      actions=${html`<${Button} onClick=${onClose}>${t('Cancel')}<//><${Button} type="submit" kind="danger" disabled=${busy}>${ok}<//>`}>
    ${children}
    <${Field} label=${typeToConfirm(word)}>
      <input class="inp mono" autocomplete="off" placeholder=${word} value=${typed} onInput=${(e) => setTyped(e.currentTarget.value)} />
    <//>
    <${Problem} error=${err} />
  <//>`;
}

// typeToConfirm: 'Type <code>word</code> to confirm', the word as code wherever the language puts it
function typeToConfirm(word) {
  const [a, b] = t('Type {word} to confirm').split('{word}');
  return html`${a}<code>${word}</code>${b}`;
}

// Menu: a button that opens a small list ({ label, run, danger }, { label, href }, { sep: true },
// { head, sub }; null left out). icon: an icon button (with label as its aria-label) instead of a button.
export function Menu({ label, items, icon, dot, ...rest }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', outside, true);
    const first = wrap.current.querySelector('[role=menuitem]');
    if (first) first.focus();
    return () => document.removeEventListener('click', outside, true);
  }, [open]);
  const key = (e) => {
    if (e.key === 'Escape') { setOpen(false); wrap.current.querySelector('button').focus(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const all = [...wrap.current.querySelectorAll('[role=menuitem]')], i = all.indexOf(document.activeElement);
    const next = all[(i + (e.key === 'ArrowDown' ? 1 : all.length - 1)) % all.length];
    if (next) next.focus();
  };
  const trigger = icon
    ? html`<button type="button" class="iconbtn" aria-label=${label} title=${label} aria-haspopup="true" aria-expanded=${String(open)} onClick=${() => setOpen(!open)} ...${rest}>
        <${Icon} d=${icon} />${dot ? html`<span class="dot"></span>` : null}</button>`
    : html`<${Button} aria-haspopup="true" aria-expanded=${String(open)} onClick=${() => setOpen(!open)} ...${rest}>${label}<//>`;
  return html`<span class="menu" ref=${wrap}>
    ${trigger}
    ${open ? html`<div role="menu" onKeyDown=${key}>${items.filter(Boolean).map((it) => it.sep ? html`<hr />`
      : it.head ? html`<div class="mhead"><b>${it.head}</b>${it.sub}</div>`
      : it.href ? html`<a role="menuitem" href=${it.href} target=${it.target} rel=${it.target ? 'noopener noreferrer' : null}>${it.icon ? html`<${Icon} d=${it.icon} size=${16} />` : null}${it.label}</a>`
      : html`<button role="menuitem" type="button" class=${it.danger ? 'danger' : null} onClick=${() => { setOpen(false); it.run(); }}>${it.icon ? html`<${Icon} d=${it.icon} size=${16} />` : null}${it.label}</button>`)}</div>` : null}
  </span>`;
}

// Portal: its children drawn at the end of <body>, not where it's put (a dialog from inside a part that
// may be hidden, such as a narrow screen's rail)
export function Portal({ children }) {
  const box = useMemo(() => { const d = document.createElement('div'); document.body.append(d); return d; }, []);
  useLayoutEffect(() => { render(children, box); });
  useEffect(() => () => { render(null, box); box.remove(); }, []);
  return null;
}

// toast(text): a short word at the bottom of the page, gone after a moment
let toastEl = null, toastTimer = 0;
export function toast(msg) {
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
  toastEl.textContent = msg; toastEl.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (toastEl.hidden = true), 3200);
}

// useLoad(f, deps): f's result as { data, error, loading, reload }
export function useLoad(f, deps = []) {
  const [st, setSt] = useState({ data: null, error: null, loading: true });
  const run = useCallback(async () => {
    try { const data = await f(); setSt({ data, error: null, loading: false }); } catch (error) { setSt((s) => ({ ...s, error, loading: false })); }
  }, deps);
  useEffect(() => { run(); }, [run]);
  return { ...st, reload: run };
}

// useEvery(f, ms, when): f every ms while `when` holds
export function useEvery(f, ms, when = true) {
  const saved = useRef(f); saved.current = f;
  useEffect(() => { if (!when) return; const t = setInterval(() => saved.current(), ms); return () => clearInterval(t); }, [ms, when]);
}

// --- dialogs from code: modal(done => vnode) resolves with what done() is given ---

export function modal(make) {
  return new Promise((resolve) => {
    const box = document.createElement('div');
    document.body.append(box);
    const done = (v) => { render(null, box); box.remove(); resolve(v); };
    render(make(done), box);
  });
}
// confirm: a question with Cancel and ok (danger: ok in red); resolves true or false
export const confirm = (title, text, ok, danger) => modal((done) => html`<${Dialog} title=${title} onClose=${() => done(false)}
    actions=${html`<${Button} onClick=${() => done(false)}>${t('Cancel')}<//><${Button} kind=${danger ? 'danger' : 'primary'} onClick=${() => done(true)}>${ok}<//>`}>
  ${text ? html`<p>${text}</p>` : null}
<//>`);
// confirmTyped: confirm by typing a word (a name, an id); resolves true or false
export const confirmTyped = (title, text, word, ok) => modal((done) => html`<${ConfirmTyped} title=${title} word=${word} ok=${ok}
    onConfirm=${() => done(true)} onClose=${() => done(false)}>${text ? html`<p>${text}</p>` : null}<//>`);

// --- the theme: light, dark or auto (as the system says), kept in this browser; js/theme.js puts it on
// <html> before the page paints ---

const THEME_KEY = app() + '.theme';
export const theme = () => { try { const t = localStorage.getItem(THEME_KEY); return t === 'light' || t === 'dark' ? t : 'auto'; } catch (_) { return 'auto'; } };
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
// isDark: what's shown now
export const isDark = () => (theme() === 'auto' ? darkMQ.matches : theme() === 'dark');
const themeWatchers = new Set();
// onTheme(f): f() when what's shown changes (chosen, or the system's while on auto); returns the unwatch
export const onTheme = (f) => { themeWatchers.add(f); return () => themeWatchers.delete(f); };
const themeChanged = () => themeWatchers.forEach((f) => f());
darkMQ.addEventListener('change', () => { if (theme() === 'auto') themeChanged(); });
export function setTheme(t) {
  try { if (t === 'light' || t === 'dark') localStorage.setItem(THEME_KEY, t); else localStorage.removeItem(THEME_KEY); } catch (_) { /* (kept for this page only) */ }
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  else document.documentElement.removeAttribute('data-theme');
  themeChanged();
}

// LangPick: the language, kept in this browser (or as the browser says); the page loads again in it
export function LangPick({ class: cls = 'theme-pick' }) {
  return html`<label class=${cls}><span>${t('Language')}</span>
    <select value=${chosen()} onChange=${(e) => setLang(e.currentTarget.value)}>
      <option value="">${t('As the browser says')}</option>
      ${LANGS.map(([k, name]) => html`<option value=${k} lang=${k}>${name}</option>`)}
    </select></label>`;
}

// --- the frame and the small parts (forma.css): icons, the header, the side nav, the credit ---

// ICONS: the kit's line drawings (24 grid, 1.8 stroke; '|' between paths). Icon takes a name or paths.
export const ICONS = {
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M12 2v2|M12 20v2|M4.9 4.9l1.4 1.4|M17.7 17.7l1.4 1.4|M2 12h2|M20 12h2|M4.9 19.1l1.4-1.4|M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5',
  contrast: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 3v18',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7|M5.6 5.6l3.9 3.9|M14.5 14.5l3.9 3.9|M18.4 5.6l-3.9 3.9|M9.5 14.5l-3.9 3.9',
  bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.9 1.9 0 0 0 3.4 0',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  menu: 'M4 6h16|M4 12h16|M4 18h16', close: 'M6 6l12 12|M18 6L6 18',
  collapse: 'M4 4v16|M20 12H9|M13 8l-4 4 4 4', expand: 'M4 4v16|M9 12h11|M16 8l4 4-4 4',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 11v5|M12 8h.01', warn: 'M12 4 2.5 20h19z|M12 10v4|M12 17h.01',
  check: 'M20 6 9 17l-5-5', x: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M15 9l-6 6|M9 9l6 6',
  down: 'M12 4v12|M6 10l6 6 6-6|M5 20h14', search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13|M15.5 15.5 20 20',
  out: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3|M10 17l5-5-5-5|M15 12H4', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  more: 'M5 12h.01|M12 12h.01|M19 12h.01', link: 'M14 4h6v6|M20 4l-9 9|M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
};
export const Icon = ({ d, size: s = 18, ...rest }) => html`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ...${rest}>${(ICONS[d] || d).split('|').map((p) => html`<path d=${p} />`)}</svg>`;

// IconButton: an icon-only action; label is its name for screen readers and its tooltip
export const IconButton = ({ icon, label, dot, class: cls, children, ...rest }) => html`<button type="button" class=${cx('iconbtn', cls)} aria-label=${label} title=${label} ...${rest}>
  <${Icon} d=${icon} />${dot ? html`<span class="dot"></span>` : null}${children}</button>`;

// Segmented: one of a few ({ value, label, n }), or the app's places as links ({ href, label, current })
export function Segmented({ items, value, onChange, label, class: cls }) {
  if (items.some((it) => it.href)) {
    return html`<nav class=${cx('seg', cls)} aria-label=${label}>${items.filter(Boolean).map((it) => html`
      <a href=${it.href} aria-current=${it.current ? 'page' : null} onClick=${it.onClick}>${it.label}${it.n != null ? html`<span class="n">${it.n}</span>` : null}</a>`)}</nav>`;
  }
  return html`<div class=${cx('seg', cls)} role="radiogroup" aria-label=${label}>${items.filter(Boolean).map((it) => html`
    <button type="button" role="radio" aria-checked=${String(it.value === value)} onClick=${() => onChange(it.value)}>${it.label}${it.n != null ? html`<span class="n">${it.n}</span>` : null}</button>`)}</div>`;
}

// Switch: a checkbox that turns something on
export const Switch = ({ label, title, class: cls, ...rest }) => html`<label class=${cx('switch', cls)} title=${title}><input type="checkbox" role="switch" ...${rest} />${label != null ? html`<span>${label}</span>` : null}</label>`;

// Notice: a message in the page; tone info, warn, danger or ok
const NOTICE_ICON = { info: 'info', warn: 'warn', danger: 'x', ok: 'check' };
export const Notice = ({ tone = 'info', children, ...rest }) => html`<div class=${cx('notice', tone)} role=${tone === 'danger' ? 'alert' : 'status'} ...${rest}>
  <${Icon} d=${NOTICE_ICON[tone] || 'info'} size=${17} /><div>${children}</div></div>`;

// Badge: a version or a count (a link with href)
export const Badge = ({ href, children, ...rest }) => (href
  ? html`<a class="badge" href=${href} target="_blank" rel="noopener noreferrer" ...${rest}>${children}</a>`
  : html`<span class="badge" ...${rest}>${children}</span>`);

// AppBar: the floating header. name in spaced capitals (plain: as written, for a tenant's own name),
// logo (a URL or a node), the version (versionHref: its release notes), nav (a Segmented of the places),
// children: what goes at the right end (status, then icon buttons; help last).
export function AppBar({ name, plain, logo, home = '/', onHome, version, versionHref, nav, children, ...rest }) {
  return html`<header class="appbar" ...${rest}>
    <a class="name" href=${home} onClick=${onHome}>${typeof logo === 'string' ? html`<img src=${logo} alt="" />` : logo}<b class=${plain ? 'plain' : null}>${name}</b></a>
    ${version ? html`<${Badge} href=${versionHref} title=${versionHref ? t('Release notes') : null}>${version}<//>` : null}
    ${nav}
    <div class="end">${children}</div>
  </header>`;
}

// SideNav: the floating sidebar; groups of NavItems under NavGroup titles. storageKey keeps it collapsed
// or not (in this browser); collapsing leaves the icons.
export function SideNav({ label, storageKey, children, ...rest }) {
  const read = () => { try { return !!storageKey && localStorage.getItem(storageKey) === '1'; } catch (_) { return false; } };
  const [collapsed, setCollapsed] = useState(read);
  const flip = () => { const c = !collapsed; setCollapsed(c); try { if (storageKey) localStorage.setItem(storageKey, c ? '1' : '0'); } catch (_) { /* (for this page) */ } };
  return html`<nav class=${cx('sidenav', collapsed && 'collapsed')} aria-label=${label} ...${rest}>
    ${children}
    ${storageKey ? html`<div class="foot"><ul><li><button type="button" onClick=${flip} aria-label=${collapsed ? t('Expand') : t('Collapse')} title=${collapsed ? t('Expand') : null}>
      <${Icon} d=${collapsed ? 'expand' : 'collapse'} size=${16} /><span class="lbl">${t('Collapse')}</span></button></li></ul></div>` : null}
  </nav>`;
}
export const NavGroup = ({ title, children }) => html`${title ? html`<h6>${title}</h6>` : null}<ul>${children}</ul>`;
// NavItem: a place in the side nav (href and onClick; or onClick alone: a button). n: a quiet count;
// count: one that asks for attention (the accent).
export function NavItem({ href, onClick, icon, label, current, n, count, title, mark }) {
  const inner = html`${typeof icon === 'string' ? html`<${Icon} d=${icon} />` : icon}<span class="lbl">${label}</span>${mark}
    ${count ? html`<span class="count" title=${title}>${count}</span>` : n != null ? html`<span class="n">${n}</span>` : null}`;
  return html`<li>${href
    ? html`<a href=${href} onClick=${onClick} aria-current=${current ? 'true' : null} title=${label}>${inner}</a>`
    : html`<button type="button" onClick=${onClick} aria-pressed=${String(!!current)} title=${label}>${inner}</button>`}</li>`;
}

// ThemeToggle: as the system, light, dark, in turn
export function ThemeToggle() {
  const [th, setTh] = useState(theme());
  const next = { auto: 'light', light: 'dark', dark: 'auto' }[th];
  const label = { auto: t('Theme: as the system'), light: t('Theme: light'), dark: t('Theme: dark') }[th];
  return html`<${IconButton} icon=${{ auto: 'contrast', light: 'sun', dark: 'moon' }[th]} label=${label} onClick=${() => { setTheme(next); setTh(next); }} />`;
}

// Credit: the author's line, as it is everywhere
export const Credit = ({ class: cls }) => html`<div class=${cx('credit', cls)}>${lang() === 'pl'
  ? html`Zaprojektowane i zbudowane w Polsce przez <a href="https://emdzej.pl">Michała Jaskólskiego</a>`
  : html`Designed and built in Poland by <a href="https://emdzej.pl">Michał Jaskólski</a>`}</div>`;
