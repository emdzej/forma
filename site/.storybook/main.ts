// forma's site (forma.emdzej.pl): Storybook for the Svelte parts, the guides as MDX, and the Preact
// gallery next to it (gallery.mjs puts it in /preact/ after the build).
import { defineMain } from "@storybook/svelte-vite/node";
import remarkGfm from "remark-gfm";

export default defineMain({
  framework: "@storybook/svelte-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.svelte"],
  addons: [
    // tables in the guides (GitHub's Markdown)
    { name: "@storybook/addon-docs", options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } },
    "@storybook/addon-a11y",
  ],
  staticDirs: ["../public"],
  core: { disableTelemetry: true },
});
