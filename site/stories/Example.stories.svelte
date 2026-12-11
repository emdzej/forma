<script module lang="ts">
  import preview from "../.storybook/preview";
  import UnitScreen from "./UnitScreen.svelte";

  const { Story } = preview.meta({
    title: "Examples/A unit's overview",
    component: UnitScreen,
    parameters: {
      layout: "fullscreen",
      docs: { description: { component: "A whole screen from the parts: the header, a side nav, two cards of facts. The values are made up." } },
    },
  });
</script>

<Story name="Overview" />
