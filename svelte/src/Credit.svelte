<script lang="ts">
  /** The author's line, as every app has it, in the page's language. `inline` for a footer line with more in it. */
  import { lang } from "@emdzej/forma-css/js/i18n.js";

  let { inline = false, class: cls = "" }: { inline?: boolean; class?: string } = $props();
  const pl = lang() === "pl";
</script>

<svelte:element this={inline ? "span" : "div"} class={[!inline && "credit", cls].filter(Boolean).join(" ") || undefined}
  >{#if pl}Zaprojektowane i zbudowane w Polsce przez <a href="https://emdzej.pl">Michała Jaskólskiego</a>{:else}Designed and built in Poland by <a
      href="https://emdzej.pl">Michał Jaskólski</a
    >{/if}</svelte:element
>
