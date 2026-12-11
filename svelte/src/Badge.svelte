<script lang="ts">
  /** A version or a count, quiet, in mono. With `href` a link (release notes), in a new tab. */
  import type { Snippet } from "svelte";

  let { href, title, class: cls = "", children }: { href?: string; title?: string; class?: string; children: Snippet } = $props();
  const classes = $derived(["badge", cls].filter(Boolean).join(" "));
</script>

{#if href}
  <a {href} class={classes} {title} target="_blank" rel="noopener noreferrer">{@render children()}</a>
{:else}
  <span class={classes} {title}>{@render children()}</span>
{/if}
