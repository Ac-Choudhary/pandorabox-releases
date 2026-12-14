/* global document, localStorage */
// Before the page is drawn: the light or dark look chosen on the last visit.
try {
  const t = localStorage.getItem("theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch {
  // No storage: follow the system.
}
