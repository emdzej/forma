<script lang="ts">
  /** A native select, in the fields' look. The options are the children. */
  import type { Snippet } from "svelte";
  import type { HTMLSelectAttributes } from "svelte/elements";

  type Props = { value?: unknown; size?: "sm" | "md"; class?: string; children: Snippet } & Omit<HTMLSelectAttributes, "class" | "value" | "size" | "children">;
  let { value = $bindable(), size = "md", class: cls = "", children, ...rest }: Props = $props();
</script>

<select bind:value class={["inp", size === "sm" && "sm", cls].filter(Boolean).join(" ")} {...rest}>{@render children()}</select>
