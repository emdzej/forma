<script module lang="ts">
  import preview from "../.storybook/preview";
  import { Notice, Button, Badge, Pill, Spinner, Empty, toast } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Messages/Notice",
    component: Notice,
    tags: ["autodocs"],
    argTypes: { tone: { control: "inline-radio", options: ["info", "warn", "danger", "ok"] } },
    parameters: { docs: { description: { component: "Say what happened, then what to do. Technical detail goes after the plain sentence." } } },
  });
</script>

<Story name="Info" args={{ tone: "info", title: "Waiting for the emulated unit" }}>
  {#snippet template(args)}<Notice {...args}>In the emulator tab, pick Full mode and power the unit on.</Notice>{/snippet}
</Story>
<Story name="Warning" args={{ tone: "warn", title: "This browser can't reach a serial port" }}>
  {#snippet template(args)}<Notice {...args}>Open it in Chrome, Edge or Opera on a computer. You can still look around with the demo unit.</Notice>{/snippet}
</Story>
<Story name="Danger, dismissable" args={{ tone: "danger", title: "Not connected" }}>
  {#snippet template(args)}<Notice {...args} ondismiss={() => {}}>The port closed. Check the cable and that the unit is on, then try again.</Notice>{/snippet}
</Story>
<Story name="Done, with actions" args={{ tone: "ok", title: "Update installed" }}>
  {#snippet template(args)}
    <Notice {...args}>NavX 1027 is on the unit.{#snippet actions()}<Button size="sm">Restart now</Button><Button size="sm" kind="quiet">Later</Button>{/snippet}</Notice>
  {/snippet}
</Story>
<Story name="Badges, pills, busy">
  {#snippet template()}
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <Badge>0.11.1</Badge><Badge href="#">v0.2.0</Badge><Badge tone="accent">New</Badge><Badge tone="ok" mono={false}>Ready</Badge><Badge tone="warn">3 left</Badge><Badge tone="danger">Expired</Badge>
      <Pill tone="ok">Connected</Pill><Pill tone="warn">Waiting</Pill><Pill tone="danger">Failed</Pill><Pill tone="off">Off</Pill><Pill tone="live">Live</Pill>
      <span style="display:inline-flex;gap:6px;align-items:center;color:var(--muted)"><Spinner />Reading the unit...</span>
    </div>
  {/snippet}
</Story>
<Story name="Empty state">{#snippet template()}<Empty>No tickets yet. They appear here when someone asks for help in your app.</Empty>{/snippet}</Story>
<Story name="Toast">{#snippet template()}<Button onclick={() => toast("Saved")}>Show a toast</Button>{/snippet}</Story>
