<script lang="ts">
  /** The language: kept in this browser, or as the browser says. The page loads again in it. */
  import { LANGS, chosen, setLang, t } from "@emdzej/forma-css/js/i18n.js";

  let { class: cls = "field" }: { class?: string } = $props();
</script>

<label class={cls}>
  <span>{t("Language")}</span>
  <select class="inp" value={chosen()} onchange={(e) => setLang(e.currentTarget.value)}>
    <option value="">{t("As the browser says")}</option>
    {#each LANGS as [k, name] (k)}<option value={k} lang={k}>{name}</option>{/each}
  </select>
</label>
