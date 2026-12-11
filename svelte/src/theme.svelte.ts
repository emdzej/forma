/**
 * The theme someone chose: light, dark, or auto (as the system says). It's on <html> as data-theme (none for
 * auto), which forma's tokens and Tailwind's dark: (css/tailwind.css) key off, and it's kept in this browser
 * under the app's name: <html data-app="navx"> keeps navx.theme, as forma's theme.js and the Preact kit do.
 * Load @emdzej/forma-css/js/theme.js in <head> (or call initTheme() before mounting) so the first paint is right.
 */
export type ThemeChoice = "auto" | "light" | "dark";

const doc = typeof document !== "undefined" ? document.documentElement : null;
const key = () => (doc?.getAttribute("data-app") || "forma") + ".theme";
const mq = typeof matchMedia !== "undefined" ? matchMedia("(prefers-color-scheme: dark)") : null;

function read(): ThemeChoice {
  try {
    const v = localStorage.getItem(key());
    return v === "light" || v === "dark" ? v : "auto";
  } catch {
    return "auto";
  }
}
function apply(): void {
  if (!doc) return;
  if (theme.choice === "auto") doc.removeAttribute("data-theme");
  else doc.setAttribute("data-theme", theme.choice);
}

export const theme = $state<{ choice: ThemeChoice; systemDark: boolean }>({ choice: doc ? read() : "auto", systemDark: mq?.matches ?? false });
mq?.addEventListener("change", (e) => (theme.systemDark = e.matches));
apply();

/** Read the kept choice again and put it on <html> (the kit does this as it loads). */
export function initTheme(): void {
  theme.choice = read();
  apply();
}
/** What's shown now, the system's included while on auto. Reactive. */
export const isDark = (): boolean => theme.choice === "dark" || (theme.choice === "auto" && theme.systemDark);

export function setTheme(choice: ThemeChoice): void {
  theme.choice = choice;
  try {
    if (choice === "auto") localStorage.removeItem(key());
    else localStorage.setItem(key(), choice);
  } catch {
    /* no storage: for this page only */
  }
  apply();
}
/** auto, light, dark, in turn (the header's button). */
export function cycleTheme(): void {
  setTheme(({ auto: "light", light: "dark", dark: "auto" } as const)[theme.choice]);
}
