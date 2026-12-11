/**
 * @emdzej/forma-svelte: forma's parts for Svelte 5, as source (the app's Vite compiles them). They draw
 * forma.css's classes, so the page loads @emdzej/forma-css/css/forma.css; Tailwind is not needed (an app that
 * uses it adds @emdzej/forma-css/css/tailwind.css for the tokens as utilities).
 */
import "@emdzej/forma-css/js/pl.js";

// the frame
export { default as AppBar } from "./AppBar.svelte";
export { default as SideNav } from "./SideNav.svelte";
export { default as ThemeToggle } from "./ThemeToggle.svelte";
export { default as LangPick } from "./LangPick.svelte";
export { default as Credit } from "./Credit.svelte";
export { theme, initTheme, isDark, setTheme, cycleTheme, type ThemeChoice } from "./theme.svelte";

// controls
export { default as Button } from "./Button.svelte";
export { default as IconButton } from "./IconButton.svelte";
export { default as Segmented } from "./Segmented.svelte";
export { default as Switch } from "./Switch.svelte";
export { default as Checkbox } from "./Checkbox.svelte";
export { default as Field } from "./Field.svelte";
export { default as Input } from "./Input.svelte";
export { default as Select } from "./Select.svelte";
export { default as Textarea } from "./Textarea.svelte";
export { default as FileDrop } from "./FileDrop.svelte";

// surfaces, messages, overlays
export { default as Card } from "./Card.svelte";
export { default as Facts } from "./Facts.svelte";
export { default as Empty } from "./Empty.svelte";
export { default as Notice } from "./Notice.svelte";
export { default as Badge } from "./Badge.svelte";
export { default as Pill } from "./Pill.svelte";
export { default as Spinner } from "./Spinner.svelte";
export { default as Popover } from "./Popover.svelte";
export { default as MenuItem } from "./MenuItem.svelte";
export { default as MenuSection } from "./MenuSection.svelte";
export { default as Dialog } from "./Dialog.svelte";
export { toast } from "./toast";

// icons
export { default as Icon } from "./Icon.svelte";
export { ICONS, type IconName } from "@emdzej/forma-css/js/icons.js";

// the words (English and Polish; an app adds its own with words())
export { t, tn, lang, locale, setLang, words, LANGS } from "@emdzej/forma-css/js/i18n.js";

export type { SegmentedItem, SideNavItem, SideNavGroup } from "./types";
