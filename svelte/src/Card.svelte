<script lang="ts">
  /**
   * A surface: a hairline border and the surface colour. With `href` or `onclick` it's a tile that lifts when
   * pointed at; `selected`, the one picked in a list. `padding`: none (it lays out its own) or roomy.
   */
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = {
    href?: string;
    onclick?: (e: MouseEvent) => void;
    padding?: "none" | "md" | "lg";
    selected?: boolean;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLElement>, "class" | "children" | "onclick">;
  let { href, onclick, padding = "md", selected = false, class: cls = "", children, ...rest }: Props = $props();
  const classes = $derived(["card", onclick && !href && "pick", selected && "on", padding === "none" && "flush", padding === "lg" && "roomy", cls].filter(Boolean).join(" "));
</script>

{#if href}
  <a {href} class={classes} {onclick} {...rest}>{@render children()}</a>
{:else if onclick}
  <button type="button" class={classes} {onclick} {...rest}>{@render children()}</button>
{:else}
  <div class={classes} {...rest}>{@render children()}</div>
{/if}
