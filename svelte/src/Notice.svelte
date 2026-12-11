<script lang="ts">
  /**
   * A message in the page: `danger` (it failed: say why, and what to do), `warn` (it will work, but mind this),
   * `info` (context), `ok` (done). With `ondismiss` it can be closed. Say what happened, then what to do.
   */
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { t } from "@emdzej/forma-css/js/i18n.js";
  import Icon from "./Icon.svelte";

  type Tone = "info" | "warn" | "danger" | "ok";
  type Props = {
    tone?: Tone;
    title?: string;
    icon?: boolean;
    ondismiss?: () => void;
    class?: string;
    children?: Snippet;
    /** Buttons under the words. */
    actions?: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, "class" | "children" | "title">;
  let { tone = "info", title = "", icon = true, ondismiss, class: cls = "", children, actions, ...rest }: Props = $props();
  const ICON = { info: "info", warn: "warn", danger: "x", ok: "ok" } as const;
</script>

<div class={["notice", tone, cls].filter(Boolean).join(" ")} role={tone === "danger" ? "alert" : "status"} {...rest}>
  {#if icon}<Icon name={ICON[tone]} size={17} />{/if}
  <div>
    {#if title}<span class="title">{title}</span>{/if}
    {@render children?.()}
    {#if actions}<div class="acts">{@render actions()}</div>{/if}
  </div>
  {#if ondismiss}<button type="button" class="x" aria-label={t("Dismiss")} title={t("Dismiss")} onclick={ondismiss}><Icon name="close" size={14} strokeWidth={2} /></button>{/if}
</div>
