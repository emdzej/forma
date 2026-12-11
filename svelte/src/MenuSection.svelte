<script lang="ts">
  /** A line across a menu and, with `title`, a small heading under it. */
  let { title = "" }: { title?: string } = $props();
</script>

<hr />
{#if title}<div class="mhead">{title}</div>{/if}
