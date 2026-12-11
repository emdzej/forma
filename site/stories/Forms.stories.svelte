<script module lang="ts">
  import { createRawSnippet } from "svelte";
  import preview from "../.storybook/preview";
  // (the stories draw their own children; this one stands in for the required prop)
  const children = createRawSnippet(() => ({ render: () => "<span></span>" }));
  import { Field, Input, Select, Textarea, Checkbox, Switch, Button } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Controls/Forms",
    component: Field,
    tags: ["autodocs"],
    args: { label: "Product name", hint: "Shown to people when they ask for help.", children },
    parameters: { docs: { description: { component: "A Field is a label, its control and one line under it: a hint, or what's wrong. Input, Select and Textarea take the fields' look in it or on their own." } } },
  });
</script>

<script lang="ts">
  let name = $state("NavX Control");
  let on = $state(true);
  let agree = $state(false);
</script>

<Story name="Field and input">{#snippet template({ children: _, ...args })}<Field {...args}><Input bind:value={name} /></Field>{/snippet}</Story>
<Story name="With a problem" args={{ label: "Webhook URL", error: "That isn't a web address: start it with https://." }}>
  {#snippet template({ children: _, ...args })}<Field {...args}><Input value="hooks.example" aria-invalid="true" /></Field>{/snippet}
</Story>
<Story name="Select" args={{ label: "Language", hint: "" }}>
  {#snippet template({ children: _, ...args })}<Field {...args}><Select value="en"><option value="en">English</option><option value="pl">Polski</option></Select></Field>{/snippet}
</Story>
<Story name="Textarea" args={{ label: "Notes", hint: "Only the team sees these." }}>
  {#snippet template({ children: _, ...args })}<Field {...args}><Textarea rows={4} /></Field>{/snippet}
</Story>
<Story name="Small and mono">
  {#snippet template()}<div style="display:flex;gap:8px;align-items:center"><Input size="sm" placeholder="Filter" type="search" /><Input mono value="a5a829" size="sm" /></div>{/snippet}
</Story>
<Story name="Checkbox and switch">
  {#snippet template()}
    <div style="display:grid;gap:14px">
      <Checkbox bind:checked={agree} hint="You can change it later in Settings.">Send me the release notes</Checkbox>
      <Switch bind:checked={on} label="Available for live help" />
    </div>
  {/snippet}
</Story>
<Story name="A form">
  {#snippet template()}
    <form style="max-width:34rem" onsubmit={(e) => e.preventDefault()}>
      <Field label="Name"><Input bind:value={name} /></Field>
      <Field label="Contact address" hint="Where replies to people go."><Input type="email" placeholder="support@example.com" /></Field>
      <Field label="Colour" group><div style="display:flex;gap:8px"><Button size="sm">Navy</Button><Button size="sm">Red</Button></div></Field>
      <Button kind="primary" type="submit">Save</Button>
    </form>
  {/snippet}
</Story>
