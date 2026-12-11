<script lang="ts">
  /** Nothing here yet: say so, and what makes something appear. */
  import type { Snippet } from "svelte";
  let { children }: { children: Snippet } = $props();
</script>

<p class="empty-state">{@render children()}</p>
