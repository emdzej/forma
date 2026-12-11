import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "forma",
    brandUrl: "https://forma.emdzej.pl",
    brandTarget: "_self",
    colorPrimary: "#2563eb",
    colorSecondary: "#2563eb",
    appBg: "#f6f7fa",
    appContentBg: "#ffffff",
    appBorderColor: "#e4e7ee",
    appBorderRadius: 8,
    textColor: "#0f172a",
    textMutedColor: "#525e73",
    barBg: "#ffffff",
    fontBase: '"Inter Variable", system-ui, -apple-system, "Segoe UI", sans-serif',
    fontCode: '"JetBrains Mono Variable", ui-monospace, "SF Mono", Menlo, monospace',
  }),
});
