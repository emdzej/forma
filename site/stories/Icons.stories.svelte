<script module lang="ts">
  import preview from "../.storybook/preview";
  import { Icon, ICONS } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Foundations/Icons",
    component: Icon,
    tags: ["autodocs"],
    args: { name: "settings", size: 24 },
    parameters: { docs: { description: { component: "Line drawings on a 24 grid, 1.8 stroke, in currentColor (js/icons.js, the same in every binding). Give a name, or paths of your own." } } },
  });
</script>

<Story name="One" />
<Story name="All">
  {#snippet template()}
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(7rem,1fr));gap:10px">
      {#each Object.keys(ICONS) as n (n)}
        <div style="display:grid;justify-items:center;gap:6px;padding:12px 6px;border:1px solid var(--line);border-radius:var(--r-control);background:var(--surface)">
          <Icon name={n} size={22} /><code style="font-size:11px;color:var(--muted)">{n}</code>
        </div>
      {/each}
    </div>
  {/snippet}
</Story>
