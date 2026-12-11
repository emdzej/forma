import { definePreview } from "@storybook/svelte-vite";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
import "@emdzej/forma-css/css/forma.css";
import "./preview.css";

document.documentElement.setAttribute("data-app", "forma-site");

// The brands the apps use, to see a part in each: forma's own blue, then the apps' primaries.
const BRANDS: Record<string, Record<string, string>> = {
  forma: {},
  alias: { "--primary": "#25266b", "--primary-hi": "light-dark(#25266b, #a9abff)", "--primary-soft": "light-dark(#eceefa, #1d1f45)", "--accent": "#f2705e" },
  navx: { "--primary": "#c41e3a", "--primary-hi": "light-dark(#c41e3a, #ff8a9a)", "--primary-soft": "light-dark(#fbe9ec, #3a1622)", "--accent": "#c41e3a" },
  quotum: { "--primary": "#0f6b5c", "--primary-hi": "light-dark(#0f6b5c, #5fcbb6)", "--primary-soft": "light-dark(#e3f2ef, #0f2f2a)", "--accent": "#e0a33a" },
};
const brandVars = Object.values(BRANDS).flatMap(Object.keys);

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  globalTypes: {
    theme: {
      description: "Light, dark, or as the system says",
      toolbar: { title: "Theme", icon: "contrast", items: [{ value: "auto", title: "As the system" }, { value: "light", title: "Light" }, { value: "dark", title: "Dark" }], dynamicTitle: true },
    },
    brand: {
      description: "An app's primary colour",
      toolbar: { title: "Brand", icon: "paintbrush", items: Object.keys(BRANDS).map((b) => ({ value: b, title: b })), dynamicTitle: true },
    },
  },
  initialGlobals: { theme: "auto", brand: "forma" },
  decorators: [
    (story, { globals }) => {
      const root = document.documentElement;
      if (globals.theme === "light" || globals.theme === "dark") root.setAttribute("data-theme", globals.theme);
      else root.removeAttribute("data-theme");
      for (const v of brandVars) root.style.removeProperty(v);
      for (const [k, v] of Object.entries(BRANDS[globals.brand as string] ?? {})) root.style.setProperty(k, v);
      return story();
    },
  ],
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    a11y: { test: "error" },
  },
});
