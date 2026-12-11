<script lang="ts">
  /**
   * The floating header every app opens with: the mark and name (home), the version (its release notes), the link
   * to the source, the places (`nav`: a Segmented of links), then at the right end (the children) the status and
   * the icon buttons, help last. `busy` runs a thin line along its foot.
   *
   * An AGPL app must offer its source to whoever uses a hosted copy: give it `source`.
   */
  import type { Snippet } from "svelte";
  import { t } from "@emdzej/forma-css/js/i18n.js";
  import Badge from "./Badge.svelte";

  let {
    name,
    plain = false,
    home = "/",
    onhome,
    logo,
    version,
    versionHref,
    source,
    nav,
    busy = false,
    class: cls = "",
    children,
  }: {
    name: string;
    /** The name as written (a customer's own), not in spaced capitals. */
    plain?: boolean;
    home?: string;
    onhome?: (e: MouseEvent) => void;
    /** An image's URL, or a snippet (an inline SVG mark). */
    logo?: string | Snippet;
    version?: string;
    versionHref?: string;
    /** The source code's URL (GitHub). */
    source?: string;
    nav?: Snippet;
    busy?: boolean;
    class?: string;
    children?: Snippet;
  } = $props();
</script>

<header class={["appbar", cls].filter(Boolean).join(" ")}>
  <a class="name" href={home} onclick={onhome}
    >{#if typeof logo === "string"}<img src={logo} alt="" />{:else}{@render logo?.()}{/if}<b class={plain ? "plain" : undefined}>{name}</b></a
  >
  {#if version}<Badge href={versionHref} title={versionHref ? t("Release notes") : undefined}>{version}</Badge>{/if}
  {#if source}
    <a class="src" href={source} target="_blank" rel="noopener noreferrer" title={t("Source code")} aria-label={t("Source code")}
      ><svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"
        ><path
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
        /></svg
      ></a
    >
  {/if}
  {@render nav?.()}
  <div class="end">{@render children?.()}</div>
  {#if busy}<span class="busy" aria-hidden="true"></span>{/if}
</header>
