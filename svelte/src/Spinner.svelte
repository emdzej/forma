<script lang="ts">
  /** Busy, in currentColor. Always with words beside it ("Reading the unit..."), never alone. */
  let { size = 16, class: cls = "" }: { size?: number; class?: string } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" class={["spin", cls].filter(Boolean).join(" ")}>
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".2" stroke-width="2.5" />
  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
</svg>
