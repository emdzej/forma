<script module lang="ts">
  import preview from "../.storybook/preview";
  import { Card, Facts } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Surfaces/Card",
    component: Card,
    tags: ["autodocs"],
    parameters: { docs: { description: { component: "A hairline surface. With `href` or `onclick` a tile; `selected` for the one picked." } } },
  });
  const sw: [string, string][] = [["NavX release", "1027"], ["Disc software", "1017 (BMWC01S)"], ["navboot", "11,941,492 (11.39 MB)"], ["Beta", "a development build"]];
</script>

<Story name="Facts in a card">
  {#snippet template()}
    <Card><p class="eyebrow">Software</p><Facts items={sw} /></Card>
  {/snippet}
</Story>
<Story name="Tiles">
  {#snippet template()}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
      <Card href="#"><h2>Classic</h2><p class="muted" style="margin:0">The look the unit came with.</p></Card>
      <Card onclick={() => {}} selected><h2>Modern</h2><p class="muted" style="margin:0">Flat, with the themes.</p></Card>
      <Card onclick={() => {}}><h2>Night</h2><p class="muted" style="margin:0">Dim, for the road.</p></Card>
    </div>
  {/snippet}
</Story>
<Story name="Roomy and flush">
  {#snippet template()}
    <div style="display:grid;gap:12px;max-width:32rem">
      <Card padding="lg"><h2>Roomy</h2><p class="muted" style="margin:0">For a page's one card.</p></Card>
      <Card padding="none"><img alt="" style="display:block;width:100%;height:80px;background:var(--sunk)" /><div style="padding:12px 16px">Flush: its own layout.</div></Card>
    </div>
  {/snippet}
</Story>
