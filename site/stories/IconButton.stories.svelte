<script module lang="ts">
  import preview from "../.storybook/preview";
  import { IconButton, ThemeToggle } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Controls/IconButton",
    component: IconButton,
    tags: ["autodocs"],
    args: { label: "Settings", icon: "settings" },
    parameters: { docs: { description: { component: "An icon-only action. `label` is required: it is the name screen readers say and the tooltip." } } },
  });
</script>

<Story name="Default" />
<Story name="Active" args={{ label: "Tools", icon: "toolbox", active: true }} />
<Story name="With a dot" args={{ label: "Notifications", icon: "bell", dot: true }} />
<Story name="Small" args={{ size: "sm", label: "Close", icon: "close" }} />
<Story name="The header's set">
  {#snippet template()}
    <div style="display:flex;gap:4px">
      <IconButton icon="toolbox" label="Tools" /><IconButton icon="bell" label="Notifications" dot /><ThemeToggle /><IconButton icon="help" label="Help" />
    </div>
  {/snippet}
</Story>
