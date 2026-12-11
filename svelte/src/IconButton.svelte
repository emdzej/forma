<script lang="ts">
  /**
   * An icon-only button (the header's tools, theme, help). `label` is its name for screen readers and its tooltip;
   * `active` marks an open menu or the place you're in; `dot` asks for attention.
   */
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import type { IconName } from "@emdzej/forma-css/js/icons.js";
  import Icon from "./Icon.svelte";

  type Props = {
    label: string;
    icon?: IconName | (string & {});
    active?: boolean;
    dot?: boolean;
    size?: "sm" | "md";
    class?: string;
    children?: Snippet;
  } & Omit<HTMLButtonAttributes, "class" | "children">;

  let { label, icon, active = false, dot = false, size = "md", class: cls = "", children, type = "button", title, ...rest }: Props = $props();
</script>

<button {type} class={["iconbtn", active && "on", size === "sm" && "sm", cls].filter(Boolean).join(" ")} aria-label={label} title={title ?? label} {...rest}
  >{#if icon}<Icon name={icon} />{/if}{@render children?.()}{#if dot}<span class="dot"></span>{/if}</button
>
