# @emdzej/forma-svelte

forma's parts for Svelte 5: the header, the side nav, buttons, fields, notices, menus, dialogs and the file picker,
on [forma](https://forma.emdzej.pl)'s CSS. Source only: your app's Vite compiles them.

```sh
pnpm add @emdzej/forma-svelte @emdzej/forma-css
```

```css
@import "@emdzej/forma-css/css/forma.css";
```

```svelte
<script lang="ts">
  import { AppBar, Segmented, Button, ThemeToggle } from "@emdzej/forma-svelte";
</script>
```

Every part, with its props, in both themes: https://forma.emdzej.pl

MIT. Designed and built in Poland by [Michał Jaskólski](https://emdzej.pl)
