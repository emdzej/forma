<script lang="ts">
  /** A state, by its tone, with a dot of its colour: ok, warn, danger, off, live (or an app's own, as a class). */
  import type { Snippet } from "svelte";

  let { tone = "off", dot = true, class: cls = "", children }: { tone?: string; dot?: boolean; class?: string; children: Snippet } = $props();
</script>

<span class={["st", tone, !dot && "plain", cls].filter(Boolean).join(" ")}>{@render children()}</span>
