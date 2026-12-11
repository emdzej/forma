<script module lang="ts">
  import preview from "../.storybook/preview";
  import { Segmented } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Controls/Segmented",
    component: Segmented,
    tags: ["autodocs"],
    parameters: { docs: { description: { component: "One of a few. With `href` on the items it is navigation: the header's places." } } },
  });
  const views = [
    { value: "open", label: "Open", n: 12 },
    { value: "mine", label: "Mine", n: 3 },
    { value: "all", label: "All" },
  ];
  const places = ["Unit", "Update", "Apps", "Look"].map((l) => ({ value: l.toLowerCase(), label: l, href: "#" }));
</script>

<script lang="ts">
  let view = $state("open");
</script>

<Story name="A choice" args={{ label: "View", items: views, value: "open" }}>
  {#snippet template(args)}<Segmented {...args} bind:value={view} />{/snippet}
</Story>
<Story name="Places (links)" args={{ label: "Places", items: places, value: "unit" }} />
