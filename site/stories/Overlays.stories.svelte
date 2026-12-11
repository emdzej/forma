<script module lang="ts">
  import preview from "../.storybook/preview";
  import { Dialog, Button, Popover, MenuItem, MenuSection, IconButton, Field, Input } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Overlays/Dialog and menus",
    component: Dialog,
    tags: ["autodocs"],
    parameters: { docs: { description: { component: "A Dialog is the browser's own modal: Escape and a click beside it close it unless `dismissable` is false. A Popover holds a menu (MenuItem, MenuSection) or, with `pane`, a small form." } } },
  });
</script>

<script lang="ts">
  let open = $state(false);
  let locked = $state(false);
  let menu = $state(false);
  let pane = $state(false);
</script>

<Story name="Dialog">
  {#snippet template()}
    <Button onclick={() => (open = true)}>Rename the product</Button>
    <Dialog bind:open title="Rename the product" description="People see the new name the next time they open help.">
      <Field label="Name"><Input value="NavX Control" /></Field>
      {#snippet footer()}<Button kind="quiet" class="left">Reset</Button><Button onclick={() => (open = false)}>Cancel</Button><Button kind="primary" onclick={() => (open = false)}>Save</Button>{/snippet}
    </Dialog>
  {/snippet}
</Story>
<Story name="Dialog that can't be dismissed">
  {#snippet template()}
    <Button kind="danger" onclick={() => (locked = true)}>Write the flash</Button>
    <Dialog bind:open={locked} title="Writing the flash" description="Don't turn the ignition off." dismissable={false} size="sm">
      <p>Writing 11.4 MB to the unit. This takes about a minute.</p>
      {#snippet footer()}<Button onclick={() => (locked = false)}>Done (demo)</Button>{/snippet}
    </Dialog>
  {/snippet}
</Story>
<Story name="Menu">
  {#snippet template()}
    <div style="display:flex;justify-content:flex-end;min-height:280px">
      <Popover bind:open={menu} width="18rem" label="Tools">
        {#snippet trigger({ open, toggle })}<IconButton icon="toolbox" label="Tools" active={open} aria-haspopup="menu" aria-expanded={open} onclick={toggle} />{/snippet}
        <MenuItem label="Input" description="Keyboards, remotes and game pads" href="#" active />
        <MenuItem label="I-Bus" description="What the modules say on the car bus" href="#" />
        <MenuItem label="Developer" description="Modules, flash parts, files and the shell" href="#" />
        <MenuSection title="NavX" />
        <MenuItem label="User guide" description="Install, update and use NavX" href="https://example.com" external />
        <MenuSection />
        <MenuItem label="Sign out" icon="out" danger />
      </Popover>
    </div>
  {/snippet}
</Story>
<Story name="Pane">
  {#snippet template()}
    <div style="min-height:200px">
      <Popover bind:open={pane} pane align="left" width="20rem">
        {#snippet trigger({ toggle })}<Button onclick={toggle}>Filter</Button>{/snippet}
        <Field label="Product"><Input size="sm" placeholder="Any" /></Field>
        <Button size="sm" kind="primary" onclick={() => (pane = false)}>Apply</Button>
      </Popover>
    </div>
  {/snippet}
</Story>
