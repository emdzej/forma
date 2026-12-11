<script lang="ts">
  /**
   * The one file picker: a dashed zone to drop a file on, or click (Enter, Space) for the browser's picker. Once a
   * file is chosen it shows its name and size, Replace and (with `onclear`) Clear. A dropped file is checked against
   * `accept` (its extensions), so a wrong one says so here, not later.
   *
   * The caller keeps the file: it gets it through `onfile` and hands back what to show (`name`, `size`).
   */
  import { t } from "@emdzej/forma-css/js/i18n.js";
  import Icon from "./Icon.svelte";

  let {
    accept = "",
    name = null,
    size = null,
    label,
    hint = "",
    large = false,
    disabled = false,
    onfile,
    onclear,
    ...rest
  }: {
    /** ".bin,.ori": what the picker offers and a drop must be; empty takes anything. */
    accept?: string;
    name?: string | null;
    size?: number | null;
    label?: string;
    /** One short line under the prompt (the size it should be). */
    hint?: string;
    /** A view's empty state: the zone fills it. */
    large?: boolean;
    disabled?: boolean;
    onfile: (file: File) => void;
    onclear?: () => void;
    id?: string;
    [attr: `data-${string}`]: unknown;
  } = $props();

  let input: HTMLInputElement;
  let over = $state(false);
  let error = $state<string | null>(null);
  let depth = 0; // dragenter and dragleave fire for every child: count them, or the zone flickers

  const kinds = $derived(
    accept
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.startsWith(".")),
  );
  const prompt = $derived(label ?? t("Drop a file here"));

  function take(file: File | undefined): void {
    if (!file) return;
    if (kinds.length && !kinds.some((k) => file.name.toLowerCase().endsWith(k))) {
      error = t("{name} isn't a {kinds} file.", { name: file.name, kinds: kinds.join(" / ") });
      return;
    }
    error = null;
    onfile(file);
  }
  const browse = () => !disabled && input.click();
  function sized(n: number): string {
    if (n >= 1 << 20) return `${(n / (1 << 20)).toFixed(n % (1 << 20) ? 1 : 0)} MB`;
    if (n >= 1024) return `${(n / 1024).toFixed(n % 1024 ? 1 : 0)} KB`;
    return `${n} B`;
  }
</script>

<input bind:this={input} type="file" {accept} hidden tabindex="-1"
  onchange={() => {
    take(input.files?.[0]);
    input.value = ""; // the same file picked again still counts
  }} />

<div role="button" tabindex={disabled ? -1 : 0} aria-disabled={disabled} aria-label={name ? t("{name}: click or drop a file to replace it", { name }) : prompt} {...rest}
  class={["drop", large && "large", over && "over", name && !large && "has"].filter(Boolean).join(" ")}
  onclick={browse}
  onkeydown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), browse())}
  ondragenter={(e) => {
    e.preventDefault();
    depth++;
    over = true;
  }}
  ondragover={(e) => e.preventDefault()}
  ondragleave={() => {
    if (--depth <= 0) (depth = 0), (over = false);
  }}
  ondrop={(e) => {
    e.preventDefault();
    depth = 0;
    over = false;
    if (!disabled) take(e.dataTransfer?.files?.[0]);
  }}>
  {#if name && !large}
    <span class="ic"><Icon name="file" /></span>
    <span class="txt">
      <span class="name">{name}</span>
      {#if size != null}<span class="sub">{t("{size} ({bytes} bytes)", { size: sized(size), bytes: size.toLocaleString() })}</span>{/if}
    </span>
    <span class="act">{over ? t("Drop to replace it") : t("Replace")}</span>
    {#if onclear}
      <button type="button" class="clear" aria-label={t("Clear")} title={t("Clear")}
        onclick={(e) => {
          e.stopPropagation();
          error = null;
          onclear();
        }}><Icon name="close" size={16} strokeWidth={2} /></button
      >
    {/if}
  {:else}
    <span class="ic"><Icon name="upload" size={large ? 28 : 18} /></span>
    <span class="txt">
      <span class="what">{over ? t("Drop it") : prompt}</span>
      <span class="sub">{t("or")} <b>{t("browse")}</b>{#if hint}&nbsp;&middot; {hint}{/if}</span>
    </span>
    {#if large && name}<span class="sub">{t("Last loaded:")} <span class="mono">{name}</span></span>{/if}
  {/if}
</div>
{#if error}<p class="problem" role="alert">{error}</p>{/if}
