import type { IconName } from "@emdzej/forma-css/js/icons.js";

/** One of a Segmented's choices; with `href`, a place to go. */
export type SegmentedItem<V> = { value: V; label: string; title?: string; href?: string; disabled?: boolean; n?: number | string };

/** A place in a SideNav. */
export interface SideNavItem {
  id: string;
  label: string;
  /** A forma icon's name, or paths of your own on the 24 grid. */
  icon?: IconName | (string & {});
  /** A link (then it's navigation); without it, a button that calls onchange. */
  href?: string;
  /** The tooltip, while the nav is open. */
  about?: string;
  disabled?: boolean;
  /** Why it can't be picked, as its tooltip ("Pick a module first"). */
  disabledReason?: string;
  /** A short value after the label, in mono (the chosen part number). */
  detail?: string;
  /** A quiet count. */
  n?: number | string;
  /** A count that asks for attention (in the accent). */
  count?: number | string;
}
export interface SideNavGroup {
  /** Its heading; none for the first group of a short nav. */
  title?: string;
  items: SideNavItem[];
}
