// Best scores stay in the visitor's own browser.
export function readBest(game) {
  try { return Number(localStorage.getItem(`best-${game}`)) || 0; } catch { return 0; }
}
export function saveBest(game, value) {
  try { localStorage.setItem(`best-${game}`, String(value)); } catch { /* not saved */ }
}
