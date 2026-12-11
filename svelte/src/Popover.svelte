<script lang="ts">
  /**
   * A panel under its button: a menu (MenuItems, MenuSections) or, with `pane`, a form or a picker. It closes on
   * Escape and on a click outside it. `trigger` draws the button, given `{ open, toggle }`.
   */
  import type { Snippet } from "svelte";

  let {
    open = $bindable(false),
    align = "right",
    width,
    pane = false,
    label,
    class: cls = "",
    trigger,
    children,
  }: {
    open?: boolean;
    /** Which edge of the button it lines up with. */
    align?: "left" | "right";
    /** Its least width, as CSS (20rem). */
    width?: string;
    pane?: boolean;
    /** The menu's name, for screen readers. */
    label?: string;
    class?: string;
    trigger?: Snippet<[{ open: boolean; toggle: () => void }]>;
    children: Snippet;
  } = $props();

  let root = $state<HTMLElement>();
  const toggle = () => (open = !open);

  $effect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      if (root && !root.contains(e.target as Node)) open = false;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") open = false;
    };
    // after this click: or the click that opened it would close it
    const t = setTimeout(() => document.addEventListener("pointerdown", down));
    document.addEventListener("keydown", key);
    return () => {
      clearTimeout(t);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  });
</script>

<div class={["menu", cls].filter(Boolean).join(" ")} bind:this={root}>
  {@render trigger?.({ open, toggle })}
  {#if open}
    <div class={[align === "left" && "left", pane && "pane"].filter(Boolean).join(" ") || undefined} role={pane ? undefined : "menu"} aria-label={label}
      style:min-width={width}>{@render children()}</div>
  {/if}
</div>
