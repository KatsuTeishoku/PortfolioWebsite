// Runs before the page paints: dark is the default, light only if the visitor chose it.
// Uses the same "theme" key as the portfolio site, so the demo matches the site's mode.
try {
  if (localStorage.getItem("theme") === "light") document.documentElement.classList.remove("dark");
} catch (e) {
  /* storage unavailable: stay dark */
}
