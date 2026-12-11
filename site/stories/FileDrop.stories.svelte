<script module lang="ts">
  import preview from "../.storybook/preview";
  import { FileDrop } from "@emdzej/forma-svelte";

  const { Story } = preview.meta({
    title: "Controls/FileDrop",
    component: FileDrop,
    tags: ["autodocs"],
    args: { accept: ".bin,.ori", hint: "a 512 KB dump", onfile: () => {} },
    parameters: { docs: { description: { component: "The one file picker: drop a file or click for the browser's picker. A wrong kind of file says so here. The caller keeps the file and passes back its name and size." } } },
  });
</script>

<script lang="ts">
  let file = $state<{ name: string; size: number } | null>(null);
</script>

<Story name="Pick a file">
  {#snippet template(args)}
    <div style="max-width:32rem"><FileDrop {...args} name={file?.name} size={file?.size} onfile={(f) => (file = { name: f.name, size: f.size })} onclear={() => (file = null)} /></div>
  {/snippet}
</Story>
<Story name="Chosen" args={{ name: "MS43_430069.bin", size: 524288, onclear: () => {} }} />
<Story name="Large (an empty view)" args={{ large: true, label: "Drop an update file here", accept: ".navx", hint: "" }} />
