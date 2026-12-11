<script lang="ts" generics="T extends string | number">
  /**
   * One of a few (a view switch, a dialog's tabs). Give the items an `href` and it's navigation (the header's
   * places): links, the one you're on marked with aria-current.
   */
  import type { SegmentedItem } from "./types";

  let {
    value = $bindable(),
    items,
    label,
    disabled = false,
    onchange,
    class: cls = "",
  }: {
    value: T | undefined;
    items: SegmentedItem<T>[];
    /** The group's name, for screen readers. */
    label: string;
    disabled?: boolean;
    /** The value picked (not for links). */
    onchange?: (value: T) => void;
    class?: string;
  } = $props();

  const nav = $derived(items.some((it) => it.href));
</script>

{#if nav}
  <nav class={["seg", cls].filter(Boolean).join(" ")} aria-label={label}>
    {#each items as it (it.value)}
      <a href={it.href} title={it.title} aria-current={it.value === value ? "page" : undefined}
        >{it.label}{#if it.n != null}<span class="n">{it.n}</span>{/if}</a
      >
    {/each}
  </nav>
{:else}
  <div class={["seg", cls].filter(Boolean).join(" ")} role="radiogroup" aria-label={label}>
    {#each items as it (it.value)}
      <button type="button" role="radio" aria-checked={it.value === value} title={it.title} disabled={disabled || it.disabled}
        onclick={() => {
          value = it.value;
          onchange?.(it.value);
        }}>{it.label}{#if it.n != null}<span class="n">{it.n}</span>{/if}</button
      >
    {/each}
  </div>
{/if}
