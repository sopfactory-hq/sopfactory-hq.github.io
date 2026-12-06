/**
 * js/url-prefill.js — Auto-selects Sector & Standard from ?sec= & ?std= URL params
 */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const targetSec = (params.get("sec") || "").toLowerCase();
  const targetStd = (params.get("std") || "").toLowerCase();
  if (!targetSec && !targetStd) return;

  setTimeout(() => {
    if (targetSec) clickMatchingTile("#wizStep-1", targetSec);
    if (targetStd) setTimeout(() => clickMatchingTile("#wizStep-2", targetStd), 250);
  }, 300);
});

function clickMatchingTile(containerSelector, keyword) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const tiles = container.querySelectorAll("[data-val], .tile, .wiz-tile, button");
  for (const tile of tiles) {
    const label = (tile.getAttribute("data-val") || tile.textContent || "").toLowerCase();
    if (label.includes(keyword)) {
      tile.click();
      break;
    }
  }
}
