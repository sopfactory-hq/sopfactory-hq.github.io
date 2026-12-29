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
        <details style="display:inline-block;position:relative;"><summary style="cursor:pointer;list-style:none;display:inline;">Compliance Hubs ▾</summary><div style="position:absolute;top:100%;left:0;background:#fff;border:1px solid #cbd5e1;border-radius:6px;padding:6px 10px;min-width:195px;z-index:999;box-shadow:0 4px 12px rgba(0,0,0,.08);line-height:1.9;text-align:left;"><a href="iso-9001-sop-template.html" style="display:block;">ISO 9001 (8.5.1)</a><a href="fssai-schedule-4-sop-format.html" style="display:block;">FSSAI Schedule 4</a><a href="nabh-cssd-sterilization-sop.html" style="display:block;">NABH CSSD</a><a href="soc-2-cc6-2-offboarding-sop.html" style="display:block;">SOC 2 CC6.2</a><a href="osha-1910-147-loto-sop.html" style="display:block;">OSHA 1910.147 LOTO</a><a href="warehouse-cold-chain-sop.html" style="display:block;">Cold Chain GDP</a><a href="internal-sop-raci-fmea-template.html" style="display:block;">Internal SOP</a></div></details>
        <a href="${howHref}">How It Works</a>
        <a href="${faqHref}">FAQ</a>
      </nav>
      <a href="index.html" class="vip-pill">✨ New SOP Blueprint</a>
    </div>
    ${isHub ? '<nav class="nav-bar" id="hubNav"></nav>' : ""}
  </header>`;
})();
