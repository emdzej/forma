<script module lang="ts">
  import preview from "../.storybook/preview";
  import { AppBar, Segmented, IconButton, ThemeToggle, Button, SideNav, Credit, LangPick, type SideNavGroup } from "@emdzej/forma-svelte";
  import Mark from "./Mark.svelte";

  const { Story } = preview.meta({
    title: "Frame/AppBar and SideNav",
    component: AppBar,
    tags: ["autodocs"],
    parameters: {
      layout: "fullscreen",
      docs: { description: { component: "The same header in every app: name, version, the places as a segmented control, then status and the icon buttons, help last. The side nav holds a place's sections." } },
    },
  });
  const places = ["Unit", "Update", "Apps", "Look", "Bodies", "Dashboard"].map((l) => ({ value: l.toLowerCase(), label: l, href: "#" }));
  const IC = {
    power: "M12 2v10 M18.4 6.6a9 9 0 1 1-12.8 0",
    camera: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z M8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
    drive: "M22 12H2 M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  };
  const groups: SideNavGroup[] = [
    { title: "The unit", items: [
      { id: "overview", label: "Overview", icon: "info", about: "Its software, memory and state" },
      { id: "power", label: "Restart and boot", icon: IC.power },
      { id: "errors", label: "Error log", icon: "warn", count: 2 },
      { id: "files", label: "Files and space", icon: IC.drive, n: 48 },
    ] },
    { title: "Screen and logs", items: [
      { id: "screen", label: "Screenshot", icon: IC.camera },
      { id: "flash", label: "Flash parts", icon: "file", disabled: true, disabledReason: "Connect a unit first" },
    ] },
  ];
</script>

<script lang="ts">
  let section = $state("overview");
</script>

<Story name="AppBar">
  {#snippet template()}
    <AppBar name="NavX Control" home="#" version="0.1.0" versionHref="#" source="https://github.com/emdzej">
      {#snippet logo()}<Mark />{/snippet}
      {#snippet nav()}<Segmented label="Places" items={places} value="unit" />{/snippet}
      <span class="status" role="status"><span style="width:8px;height:8px;border-radius:50%;background:var(--live)"></span>Demo unit · NavX 1027</span>
      <Button kind="quiet">Disconnect</Button>
      <IconButton icon="toolbox" label="Tools" /><ThemeToggle /><IconButton icon="help" label="Support" />
    </AppBar>
  {/snippet}
</Story>
<Story name="AppBar, busy, a customer's name">
  {#snippet template()}
    <AppBar name="Solvely support" plain home="#" busy>
      {#snippet logo()}<Mark />{/snippet}
      <ThemeToggle />
    </AppBar>
  {/snippet}
</Story>
<Story name="SideNav">
  {#snippet template()}
    <div style="padding:12px;display:flex;gap:12px"><SideNav label="The unit" {groups} value={section} onchange={(id) => (section = id)} /><p>Shown: {section}</p></div>
  {/snippet}
</Story>
<Story name="SideNav, folded">
  {#snippet template()}<div style="padding:12px"><SideNav label="The unit" {groups} value="overview" collapsed /></div>{/snippet}
</Story>
<Story name="Credit and language">
  {#snippet template()}<div style="padding:12px"><LangPick /><Credit /></div>{/snippet}
</Story>
