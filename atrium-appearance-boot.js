/*
 * Atrium appearance boot. Runs synchronously in <head> on both
 * served entries (index.html and finca.html) before first paint,
 * so a dark preference never flashes the light canvas. External
 * file because the page CSP is script-src 'self'.
 *
 * Resolution matches src/theme/appearanceTheme.ts: the stored
 * preference (opal.appearance.theme.v1: system, dark, or light,
 * default system) wins, then the legacy C2 mode key, then the
 * system color scheme. It stamps data-theme and data-mode, the
 * color scheme, the ground, and the theme-color meta. The finca
 * entry re-applies the same resolution at runtime and listens
 * for system changes.
 */
(function () {
  try {
    function stored(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    }
    var pref = stored("opal.appearance.theme.v1");
    if (pref !== "light" && pref !== "dark" && pref !== "system") {
      pref = stored("opal.c2.mode.v1");
    }
    var mode;
    if (pref === "light" || pref === "dark") {
      mode = pref;
    } else if (typeof window.matchMedia === "function") {
      mode = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } else {
      mode = "light";
    }
    var root = document.documentElement;
    root.setAttribute("data-theme", mode);
    root.setAttribute("data-mode", mode);
    root.style.colorScheme = mode;
    root.style.background = mode === "dark" ? "#141118" : "#faf5ec";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#141118" : "#f7f6f3");
  } catch (e) {
    /* Boot must never break the page; the entry re-resolves. */
  }
})();
