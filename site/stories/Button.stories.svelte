<script module lang="ts">
  import { createRawSnippet } from "svelte";
  import preview from "../.storybook/preview";
  // (the stories draw their own children; this one stands in for the required prop)
  const children = createRawSnippet(() => ({ render: () => "<span>Refresh</span>" }));
  import { Button, Icon } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Controls/Button",
    component: Button,
    tags: ["autodocs"],
    args: { children },
    argTypes: {
      kind: { control: "select", options: [undefined, "primary", "danger", "quiet"] },
      size: { control: "inline-radio", options: ["md", "sm"] },
    },
    parameters: { docs: { description: { component: "One primary button per view: the thing you came to do. Everything else is plain, quiet or danger." } } },
  });
</script>

<Story name="Plain">{#snippet template({ children: _, ...args })}<Button {...args}>Refresh</Button>{/snippet}</Story>
<Story name="Primary" args={{ kind: "primary" }}>{#snippet template({ children: _, ...args })}<Button {...args}><Icon name="plug" size={16} />Connect to the unit</Button>{/snippet}</Story>
<Story name="Danger" args={{ kind: "danger" }}>{#snippet template({ children: _, ...args })}<Button {...args}>Remove the product</Button>{/snippet}</Story>
<Story name="Quiet" args={{ kind: "quiet" }}>{#snippet template({ children: _, ...args })}<Button {...args}>Disconnect</Button>{/snippet}</Story>
<Story name="Small" args={{ size: "sm" }}>{#snippet template({ children: _, ...args })}<Button {...args}>Back</Button>{/snippet}</Story>
<Story name="Disabled" args={{ kind: "primary", disabled: true }}>{#snippet template({ children: _, ...args })}<Button {...args}>Save</Button>{/snippet}</Story>
<Story name="A link" args={{ href: "#" }}>{#snippet template({ children: _, ...args })}<Button {...args}>Open the guide</Button>{/snippet}</Story>
<Story name="Together">
  {#snippet template()}
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <Button kind="primary">Save</Button><Button>Cancel</Button><Button kind="quiet">Reset</Button><Button kind="danger">Delete</Button>
    </div>
  {/snippet}
</Story>
