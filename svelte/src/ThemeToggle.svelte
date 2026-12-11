<script lang="ts">
  /** The header's theme button: as the system, light, dark, in turn. */
  import { t } from "@emdzej/forma-css/js/i18n.js";
  import IconButton from "./IconButton.svelte";
  import { theme, cycleTheme } from "./theme.svelte";

  const ICON = { auto: "contrast", light: "sun", dark: "moon" } as const;
  const label = $derived({ auto: t("Theme: as the system"), light: t("Theme: light"), dark: t("Theme: dark") }[theme.choice]);
</script>

<IconButton icon={ICON[theme.choice]} {label} onclick={cycleTheme} />
