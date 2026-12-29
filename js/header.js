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
        <details style="display:inline-block;position:relative;"><summary style="cursor:pointer;list-style:none;display:inline;">Compliance Hubs ▾</summary><div style="position:fixed;top:60px;left:50%;transform:translateX(-50%);background:#eff6ff;border:1px solid #93c5fd;border-radius:12px;padding:8px 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;width:max-content;max-width:94vw;z-index:999;box-shadow:0 8px 20px rgba(15,23,42,.12);"><a href="iso-9001-sop-template.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">ISO 9001 (8.5.1)</a><a href="fssai-schedule-4-sop-format.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">FSSAI Schedule 4</a><a href="nabh-cssd-sterilization-sop.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">NABH CSSD</a><a href="soc-2-cc6-2-offboarding-sop.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">SOC 2 CC6.2</a><a href="osha-1910-147-loto-sop.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">OSHA 1910.147 LOTO</a><a href="warehouse-cold-chain-sop.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">Cold Chain GDP</a><a href="internal-sop-raci-fmea-template.html" style="display:inline-block;padding:5px 11px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none;white-space:nowrap;">Internal SOP</a></div></details>
        <a href="${howHref}">How It Works</a>
        <a href="${faqHref}">FAQ</a>
      </nav>
      <a style="background:transparent;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600;box-shadow:none;text-decoration:none;" href="index.html?open=1" class="vip-pill">✨ New SOP Blueprint</a>
    </div>
    ${isHub ? '<nav class="nav-bar" id="hubNav"></nav>' : ""}
  </header>`;
})();


document.addEventListener("click", function (e) {
  document.querySelectorAll("details[open]").forEach(function (d) {
    if (!d.contains(e.target)) d.removeAttribute("open");
  });
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    document.querySelectorAll("details[open]").forEach(function (d) {
      d.removeAttribute("open");
    });
  }
});
