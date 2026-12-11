<script lang="ts">
  /**
   * A form row: its label, the control (the children: an Input, a Select, a Textarea), then one line of hint or of
   * what's wrong. `group` when the control is several (radios, buttons): a group with a name, not a label.
   */
  import type { Snippet } from "svelte";

  let {
    label,
    hint = "",
    error = "",
    wide = false,
    group = false,
    class: cls = "",
    children,
  }: { label: string; hint?: string; error?: string; wide?: boolean; group?: boolean; class?: string; children: Snippet } = $props();
  const classes = $derived(["field", wide && "wide", cls].filter(Boolean).join(" "));
</script>

{#snippet body()}
  <span>{label}</span>
  {@render children()}
  {#if error}<span class="problem" role="alert">{error}</span>{:else if hint}<span class="hint">{hint}</span>{/if}
{/snippet}

{#if group}
  <div class={classes} role="group" aria-label={label}>{@render body()}</div>
{:else}
  <label class={classes}>{@render body()}</label>
{/if}
