// forma: the theme someone chose (light, dark, or auto: as the system says), on <html> as data-theme
// before the page paints, and the page's language on <html lang>. A classic script in <head>, ahead of
// the stylesheets. What's chosen is kept in this browser under the app's name: <html data-app="alias">
// keeps alias.theme and alias.lang (no data-app: forma.*). preact/kit.js's theme() and setTheme(), and
// i18n.js, read and change the same keys.
(function () {
  var d = document.documentElement, app = d.getAttribute('data-app') || 'forma';
  try {
    var t = localStorage.getItem(app + '.theme');
    if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t);
  } catch (_) { /* (no storage: as the system says) */ }
  var have = (d.getAttribute('data-langs') || 'en pl').split(' '), l = '';
  try { l = localStorage.getItem(app + '.lang') || ''; } catch (_) { /* (no storage) */ }
  if (have.indexOf(l) < 0) {
    l = have[0];
    var ls = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < ls.length; i++) { var b = String(ls[i]).toLowerCase().split('-')[0]; if (have.indexOf(b) >= 0) { l = b; break; } }
  }
  d.setAttribute('lang', l);
})();
