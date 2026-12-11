<script lang="ts">
  /* An illustration: a device app's overview screen, all of it forma's parts. The values are made up. */
  import { AppBar, Segmented, Button, IconButton, ThemeToggle, SideNav, Card, Facts, Credit, Popover, MenuItem, MenuSection, type SideNavGroup } from "@emdzej/forma-svelte";
  import Mark from "./Mark.svelte";

  const places = ["Unit", "Update", "Apps", "Look", "Bodies", "Dashboard"].map((l) => ({ value: l.toLowerCase(), label: l, href: "#" }));
  const groups: SideNavGroup[] = [
    { title: "The unit", items: [
      { id: "overview", label: "Overview", icon: "info" },
      { id: "power", label: "Restart and boot", icon: "M12 2v10 M18.4 6.6a9 9 0 1 1-12.8 0" },
      { id: "errors", label: "Error log", icon: "warn" },
      { id: "files", label: "Files and space", icon: "folder" },
    ] },
    { title: "Screen and logs", items: [
      { id: "screen", label: "Screenshot", icon: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z M8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0" },
      { id: "log", label: "shellx log", icon: "menu" },
    ] },
  ];
  let section = $state("overview");
  let tools = $state(false);
</script>

<div style="display:flex;flex-direction:column;min-height:100vh">
  <AppBar name="NavX Control" home="#" version="0.1.0">
    {#snippet logo()}<Mark />{/snippet}
    {#snippet nav()}<Segmented label="Places" items={places} value="unit" />{/snippet}
    <span class="status" role="status"><span style="width:8px;height:8px;border-radius:50%;background:var(--live)"></span>Demo unit · NavX 1027 · BMWC01S</span>
    <Button kind="quiet">Disconnect</Button>
    <Popover bind:open={tools} width="18rem" label="Tools">
      {#snippet trigger({ open, toggle })}<IconButton icon="toolbox" label="Tools" active={open} aria-haspopup="menu" aria-expanded={open} onclick={toggle} />{/snippet}
      <MenuItem label="Input" description="Keyboards, remotes and game pads" href="#" />
      <MenuItem label="I-Bus" description="What the modules say on the car bus" href="#" />
      <MenuSection title="NavX" />
      <MenuItem label="User guide" description="Install, update and use NavX" href="https://example.com" external />
    </Popover>
    <ThemeToggle />
    <IconButton icon="help" label="Support" />
  </AppBar>
  <div style="display:flex;gap:12px;padding:12px;flex:1;align-items:flex-start">
    <SideNav label="The unit" {groups} value={section} onchange={(id) => (section = id)} />
    <main style="flex:1;max-width:66rem;margin:0 auto;padding:8px 24px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div><h1 style="margin:0;font-size:20px">Overview</h1><p class="muted" style="margin:4px 0 18px">The software on the unit and its state now.</p></div>
        <Button>Refresh</Button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <Card><p class="eyebrow">Software</p><Facts items={[["NavX release", "1027"], ["Disc software", "1017 (BMWC01S)"], ["navboot", "11,941,492 (11.39 MB)"], ["Beta", "a development build"]]} /></Card>
        <Card><p class="eyebrow">State</p><Facts items={[["Up", "2 h 14 min"], ["RAM", "64 MB, 21.3 MB free"], ["Board temperature", "41 °C"], ["Restarts", "3"]]} /></Card>
      </div>
    </main>
  </div>
  <Credit />
</div>
