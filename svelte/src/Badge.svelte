<script lang="ts">
  /**
   * A small label: a version, a count, a state in a word. Quiet by default; `tone` colours it (accent, ok, warn,
   * danger). In mono unless `mono` is false. With `href` a link (release notes), in a new tab. For a state with a
   * dot of its colour, use Pill.
   */
  import type { Snippet } from "svelte";

  let {
    href,
    title,
    tone = "neutral",
    mono = true,
    class: cls = "",
    children,
  }: { href?: string; title?: string; tone?: "neutral" | "accent" | "ok" | "warn" | "danger"; mono?: boolean; class?: string; children: Snippet } = $props();
  const classes = $derived(["badge", tone !== "neutral" && tone, !mono && "sans", cls].filter(Boolean).join(" "));
</script>

{#if href}
  <a {href} class={classes} {title} target="_blank" rel="noopener noreferrer">{@render children()}</a>
{:else}
  <span class={classes} {title}>{@render children()}</span>
{/if}
