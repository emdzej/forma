<script lang="ts">
  /**
   * A modal (the browser's own <dialog>): a title bar with one line of what it's for and the close, the body (it
   * scrolls), and a footer for the buttons, the main one last; class "left" on one that belongs at the other end.
   * Escape and a click beside it close it, unless `dismissable` is false (while it writes).
   */
  import type { Snippet } from "svelte";
  import { t } from "@emdzej/forma-css/js/i18n.js";
  import IconButton from "./IconButton.svelte";

  let {
    open = $bindable(false),
    title,
    description = "",
    size = "md",
    dismissable = true,
    onclose,
    class: cls = "",
    bodyClass = "",
    children,
    footer,
    header,
  }: {
    open?: boolean;
    title: string;
    description?: string;
    size?: "sm" | "md" | "lg" | "xl" | "full";
    dismissable?: boolean;
    onclose?: () => void;
    class?: string;
    /** More classes on the body: "flush" when it lays out its own sections (no padding). */
    bodyClass?: string;
    children: Snippet;
    footer?: Snippet;
    /** More in the title bar, before the close (tabs). */
    header?: Snippet;
  } = $props();

  let el = $state<HTMLDialogElement>();
  $effect(() => {
    if (!el) return;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  });
  function close(): void {
    if (!dismissable) return;
    open = false;
    onclose?.();
  }
</script>

<dialog bind:this={el} class={["sheet", size !== "md" && size, cls].filter(Boolean).join(" ")} aria-label={title}
  oncancel={(e) => {
    e.preventDefault();
    close();
  }}
  onclick={(e) => e.target === el && close()}>
  {#if open}
    <header>
      <div>
        <h2>{title}</h2>
        {#if description}<p>{description}</p>{/if}
      </div>
      <div class="end">
        {@render header?.()}
        {#if dismissable}<IconButton icon="close" label={t("Close")} size="sm" onclick={close} />{/if}
      </div>
    </header>
    <div class={["body", bodyClass].filter(Boolean).join(" ")}>{@render children()}</div>
    {#if footer}<footer>{@render footer()}</footer>{/if}
  {/if}
</dialog>
