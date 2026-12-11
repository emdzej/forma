<script lang="ts">
  /** One of forma's icons (js/icons.js) by name, or paths of your own ('|' between them), on a 24 grid in currentColor. */
  import type { SVGAttributes } from "svelte/elements";
  import { ICONS, type IconName } from "@emdzej/forma-css/js/icons.js";

  type Props = { name: IconName | (string & {}); size?: number; strokeWidth?: number; class?: string } & Omit<SVGAttributes<SVGSVGElement>, "class">;
  let { name, size = 18, strokeWidth = 1.8, class: cls = "", ...rest }: Props = $props();
  const paths = $derived(((ICONS as Record<string, string>)[name] ?? name).split("|"));
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true" class={cls || undefined} {...rest}>{#each paths as d, i (i)}<path {d} />{/each}</svg>
