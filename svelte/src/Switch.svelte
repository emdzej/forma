<script lang="ts">
  /** A switch: turns one thing on or off, at once (no Save after it). */
  import type { HTMLInputAttributes } from "svelte/elements";

  type Props = { checked?: boolean; label?: string; class?: string } & Omit<HTMLInputAttributes, "class" | "checked" | "type">;
  let { checked = $bindable(false), label, class: cls = "", title, ...rest }: Props = $props();
</script>

<label class={["switch", cls].filter(Boolean).join(" ")} {title}
  ><input type="checkbox" role="switch" bind:checked {...rest} />{#if label != null}<span>{label}</span>{/if}</label
>
