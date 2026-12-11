<script lang="ts">
  /**
   * One entry of a menu: its name, and a line under it if it needs one. `href` makes it a link (`external`: in a
   * new tab, with the arrow); else a button. `active`: where you are. `danger`: it removes something.
   */
  import type { IconName } from "@emdzej/forma-css/js/icons.js";
  import Icon from "./Icon.svelte";

  let {
    label,
    description = "",
    icon,
    href,
    external = false,
    active = false,
    danger = false,
    onclick,
  }: {
    label: string;
    description?: string;
    icon?: IconName | (string & {});
    href?: string;
    external?: boolean;
    active?: boolean;
    danger?: boolean;
    onclick?: (e: MouseEvent) => void;
  } = $props();
</script>

{#snippet body()}
  {#if icon}<Icon name={icon} size={16} />{/if}
  <span>{label}{#if description}<span class="desc">{description}</span>{/if}</span>
  {#if external}<Icon name="external" size={14} strokeWidth={2} class="ext" />{/if}
{/snippet}

{#if href}
  <a role="menuitem" {href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} aria-current={active ? "page" : undefined}
    {onclick}>{@render body()}</a
  >
{:else}
  <button type="button" role="menuitem" class={danger ? "danger" : undefined} aria-current={active ? "true" : undefined} {onclick}>{@render body()}</button>
{/if}
