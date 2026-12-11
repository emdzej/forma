<script lang="ts">
  /** A text field (text, url, number, search, password). `sm` in dense toolbars; `mono` for codes and ids. */
  import type { HTMLInputAttributes } from "svelte/elements";

  type Props = { value?: string | number | null; size?: "sm" | "md"; mono?: boolean; class?: string } & Omit<HTMLInputAttributes, "class" | "value" | "size">;
  let { value = $bindable(), size = "md", mono = false, class: cls = "", ...rest }: Props = $props();
</script>

<input bind:value class={["inp", size === "sm" && "sm", mono && "mono", cls].filter(Boolean).join(" ")} {...rest} />
