<script lang="ts">
  /** A short list of label and value. A value left null is left out; a snippet value is drawn as it is. */
  import type { Snippet } from "svelte";

  type Value = string | number | Snippet | null | undefined;
  let { items, class: cls = "" }: { items: [string, Value][]; class?: string } = $props();
  const shown = $derived(items.filter(([, v]) => v != null));
</script>

<dl class={["facts", cls].filter(Boolean).join(" ")}>
  {#each shown as [k, v], i (i)}
    <dt>{k}</dt>
    <dd>{#if typeof v === "function"}{@render v()}{:else}{v}{/if}</dd>
  {/each}
</dl>
