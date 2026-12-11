<script lang="ts">
  /** A field of several lines. `mono` for logs, codes and pasted tokens. */
  import type { HTMLTextareaAttributes } from "svelte/elements";

  type Props = { value?: string | null; mono?: boolean; class?: string } & Omit<HTMLTextareaAttributes, "class" | "value">;
  let { value = $bindable(), mono = false, class: cls = "", ...rest }: Props = $props();
</script>

<textarea bind:value class={["inp", mono && "mono", cls].filter(Boolean).join(" ")} {...rest}></textarea>
