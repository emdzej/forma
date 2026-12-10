# forma

**One look for the web apps: tokens and parts as plain CSS, and bindings for the frameworks the apps use.**
ALIAS and Quotum use it today, through its Preact binding. The bimmerz kit's Svelte components are planned to move in
as a second binding.

forma has no build step. A Go app embeds it and serves it, and its pages load the files as they are.

## What's in it

| Part | Where | What |
|---|---|---|
| Tokens | [`css/tokens.css`](css/tokens.css) | CSS variables for light and dark: the neutrals (`--page`, `--surface`, `--sunk`, `--line`, `--rule`, `--ink`, `--muted`, `--faint`), the brand (`--primary`, `--primary-ink`, `--primary-soft`, `--primary-hi`, `--accent`, `--accent-ink`), the status colours, shadows, radii, the fonts |
| Parts | [`css/forma.css`](css/forma.css) | Plain classes, no framework: `.appbar` (the floating header), `.sidenav`, `.seg`, `.btn`, `.iconbtn`, `.switch`, `.st` (pills), `.badge`, `.notice`, `.field`, `.card`, `.eyebrow`, `table.grid`, `dl.facts`, `.menu`, `dialog`, `.toast`, `.credit` |
| Fonts | [`fonts/`](fonts) | Inter and JetBrains Mono, variable, latin and latin-ext; bundled so nothing comes from a CDN |
| Scripts | [`js/`](js) | Framework-free: `theme.js` (light, dark or auto on `<html>` before the first paint), `i18n.js` (`t()`, `tn()`, the language), `md.js` (Markdown to DOM nodes, never `innerHTML`) |
| Preact | [`preact/kit.js`](preact/kit.js) | Preact with htm, and the parts: `AppBar`, `Segmented`, `SideNav` / `NavGroup` / `NavItem`, `Button`, `IconButton`, `Icon`, `Menu`, `Dialog`, `confirm`, `ConfirmTyped`, `Field`, `Check`, `Switch`, `Pill`, `Badge`, `Notice`, `Facts`, `Empty`, `Problem`, `toast`, `ThemeToggle`, `LangPick`, `Credit`; `client()` for JSON APIs, `useLoad`, `useEvery`, `modal` |

## Use it in a Go app

```go
import "github.com/emdzej/forma"

mux.Handle(forma.Prefix, forma.Handler()) // /kit/...
// or with the app's own files over the kit's:
mux.Handle(forma.Prefix, forma.Serve(forma.Overlay(mine, forma.FS())))
```

```html
<html data-app="myapp">          <!-- keeps myapp.theme and myapp.lang in the browser -->
<head>
  <script src="/kit/js/theme.js"></script>
  <link rel="preload" href="/kit/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/kit/css/forma.css">
  <style>:root { --primary: #25266b; --primary-hi: #25266b; --accent: #f2705e; }</style>
  <script type="module" src="/app.js"></script>
</head>
```

```js
import { html, render, AppBar, Segmented, Button, t } from '/kit/preact/kit.js';
```

An app sets its own brand: `--primary` and the colours that go with it, after `forma.css`. The neutrals and the status
colours stay as they are.

## The gallery

`go run ./cmd/forma-gallery` serves every part on one page at http://localhost:5196. It shows both themes and any
primary colour, and apps are checked against it.

## The rules

- **Calm, flat, precise.** Hairline borders, a near-white or deep-navy page, one action colour, little shadow. The
  content is the data.
- **One primary button per view:** the thing you came to do. Everything else is plain, quiet or danger.
- **Plain words.** Say what happened, then what to do. Technical detail goes after the plain sentence, or in a log.
- **Same thing, same place.** The header is the same in every app: name, version, the places as a segmented control,
  then status and the icon buttons, with help last.
- **Light and dark are equal.** Use the tokens and never a raw colour.
- **Keyboard and screen readers.** Every control can be reached with Tab and shows the focus ring. Icon buttons have
  a label, and dialogs close on Escape.
- **Words in English and Polish.** `node js/i18n.test.mjs js/pl.js -- preact/kit.js` checks that every `t()` has its
  Polish.

## License

MIT, see [LICENSE](LICENSE). The fonts are under the SIL Open Font License; see [NOTICE.md](NOTICE.md).

Designed and built in Poland by [Michał Jaskólski](https://emdzej.pl)
