<script lang="ts">
  /** A checkbox and its label (and a line under it), the whole row clickable. */
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";

  type Props = { checked?: boolean; hint?: string; class?: string; children: Snippet } & Omit<HTMLInputAttributes, "class" | "checked" | "type" | "children">;
  let { checked = $bindable(false), hint = "", class: cls = "", children, ...rest }: Props = $props();
</script>

<label class={["check", cls].filter(Boolean).join(" ")}
  ><input type="checkbox" bind:checked {...rest} /><span>{@render children()}{#if hint}<small>{hint}</small>{/if}</span></label
>
