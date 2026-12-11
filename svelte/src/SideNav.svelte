<script lang="ts">
  /**
   * A place's sections, as the floating sidebar left of the content: in groups, the one shown tinted with a bar at
   * its edge, folding to icons. Lay the content out beside it; the nav doesn't own the page. With `storageKey` the
   * folded state is kept in this browser.
   */
  import { untrack } from "svelte";
  import { t } from "@emdzej/forma-css/js/i18n.js";
  import Icon from "./Icon.svelte";
  import type { SideNavGroup, SideNavItem } from "./types";

  let {
    label,
    groups,
    value,
    onchange,
    collapsed = $bindable(false),
    collapsible = true,
    storageKey,
    class: cls = "",
  }: {
    /** The nav's name, for screen readers ("Unit", "Settings"). */
    label: string;
    groups: SideNavGroup[];
    /** The id of the section shown. */
    value: string | undefined;
    onchange?: (id: string, item: SideNavItem) => void;
    collapsed?: boolean;
    collapsible?: boolean;
    storageKey?: string;
    class?: string;
  } = $props();

  untrack(() => {
    if (!storageKey) return;
    try {
      collapsed = localStorage.getItem(storageKey) === "1";
    } catch {
      /* no storage */
    }
  });
  function flip(): void {
    collapsed = !collapsed;
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, collapsed ? "1" : "0");
    } catch {
      /* no storage: it isn't kept */
    }
  }
  const tip = (it: SideNavItem) => (it.disabled ? (it.disabledReason ?? it.label) : collapsed ? it.label : it.about);
</script>

{#snippet inner(it: SideNavItem)}
  {#if it.icon}<Icon name={it.icon} strokeWidth={1.7} />{/if}
  <span class="lbl">{it.label}{#if it.detail}&nbsp;<span class="mono faint">{it.detail}</span>{/if}</span>
  {#if it.count}<span class="count">{it.count}</span>{:else if it.n != null}<span class="n">{it.n}</span>{/if}
{/snippet}

<nav class={["sidenav", collapsed && "collapsed", cls].filter(Boolean).join(" ")} aria-label={label}>
  {#each groups as g, gi (g.title ?? gi)}
    {#if g.title}<h6>{g.title}</h6>{/if}
    <ul>
      {#each g.items as it (it.id)}
        {@const on = it.id === value}
        <li>
          {#if it.href && !it.disabled}
            <a href={it.href} aria-current={on ? "page" : undefined} title={tip(it)} aria-label={collapsed ? it.label : undefined}
              data-testid="section-{it.id}" onclick={() => onchange?.(it.id, it)}>{@render inner(it)}</a
            >
          {:else}
            <button type="button" aria-pressed={on} title={tip(it)} aria-label={collapsed ? it.label : undefined} disabled={it.disabled}
              data-testid="section-{it.id}" onclick={() => onchange?.(it.id, it)}>{@render inner(it)}</button
            >
          {/if}
        </li>
      {/each}
    </ul>
  {/each}
  {#if collapsible}
    <div class="foot">
      <ul>
        <li>
          <button type="button" aria-expanded={!collapsed} aria-label={collapsed ? t("Expand") : t("Collapse")} title={collapsed ? t("Expand") : undefined} onclick={flip}
            ><Icon name={collapsed ? "expand" : "collapse"} size={16} /><span class="lbl">{t("Collapse")}</span></button
          >
        </li>
      </ul>
    </div>
  {/if}
</nav>
