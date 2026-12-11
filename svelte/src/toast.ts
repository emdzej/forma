let el: HTMLDivElement | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

/** A short line at the foot of the screen that goes by itself: what just happened ("Saved"). */
export function toast(message: string, ms = 3200): void {
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  el.textContent = message;
  el.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => el && (el.hidden = true), ms);
}
