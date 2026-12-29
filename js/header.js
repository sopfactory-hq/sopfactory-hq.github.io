/**
 * js/header.js — Shared Universal Top Bar Across All SOP Factory Pages
 */
(function renderUniversalHeader() {
  const host = document.getElementById("sfHeaderHost");
  if (!host) return;

  const path = location.pathname || "";
  const isHub = path.includes("hub.html");
  const isHome =
    !isHub &&
    !path.includes("upgrade.html") &&
    !path.includes("terms.html") &&
    !path.includes("log.html");
  const howHref = isHome ? "#howItWorks" : "index.html#howItWorks";
  const faqHref = isHome ? "#faqSection" : "index.html#faqSection";

  host.innerHTML = `
  <header class="topbar">
    <div class="topbar-inner">
      <a href="index.html" class="brand-link" title="SOP Factory Home">
        <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="sfTop" x1="6" y1="4" x2="34" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
            <linearGradient id="sfLeft" x1="6" y1="12" x2="20" y2="36" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
            <linearGradient id="sfRight" x1="20" y1="12" x2="34" y2="36" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0369a1"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>
          </defs>
          <polygon points="20,4 34,12 20,20 6,12" fill="url(#sfTop)"/>
          <polygon points="6,12 20,20 20,36 6,28" fill="url(#sfLeft)"/>
          <polygon points="34,12 20,20 20,36 34,28" fill="url(#sfRight)"/>
        </svg>
        <span>SOP Factory<span class="brand-sub">Create • Customize • Comply</span></span>
      </a>
      <nav class="nav-links">
        <a href="iso-9001-sop-template.html" class="${isHub ? "curr" : ""}">Compliance Hubs</a>
        <a href="${howHref}">How It Works</a>
        <a href="${faqHref}">FAQ</a>
      </nav>
      <a href="index.html" class="vip-pill">✨ New SOP Blueprint</a>
    </div>
    ${isHub ? '<nav class="nav-bar" id="hubNav"></nav>' : ""}
  </header>`;
})();
