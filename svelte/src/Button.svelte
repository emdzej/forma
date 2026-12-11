<script lang="ts">
  /**
   * The button. Plain for most things; `primary` for the one thing the view is for; `danger` for what deletes or
   * can't be undone; `quiet` in toolbars. With `href` it's a link that looks the same.
   */
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";

  type Props = {
    kind?: "primary" | "danger" | "quiet";
    size?: "sm" | "md";
    href?: string;
    /** The whole width (a dialog's footer on a narrow screen, a stacked form). */
    block?: boolean;
    class?: string;
    children: Snippet;
  } & Omit<HTMLButtonAttributes, "class" | "children"> &
    Omit<HTMLAnchorAttributes, "class" | "children">;

  let { kind, size = "md", href, block = false, class: cls = "", children, type = "button", ...rest }: Props = $props();
  const classes = $derived(["btn", kind, size === "sm" && "sm", block && "block", cls].filter(Boolean).join(" "));
</script>

{#if href}
  <a {href} class={classes} {...rest as HTMLAnchorAttributes}>{@render children()}</a>
{:else}
  <button {type} class={classes} {...rest as HTMLButtonAttributes}>{@render children()}</button>
{/if}
