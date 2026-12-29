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
      <a style="background:transparent;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600;box-shadow:none;text-decoration:none;" href="index.html?open=1" class="vip-pill">New SOP Blueprint</a>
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


(function () {
  if (document.getElementById("sfMobileMenuStyles")) return;
  var st = document.createElement("style");
  st.id = "sfMobileMenuStyles";
  st.textContent =
    "#sfMobBtn,#sfMobPanel{display:none;}" +
    "@media (max-width:768px){" +
    ".sf-top-bar-mob{display:flex !important;visibility:visible !important;opacity:1 !important;flex-direction:row !important;flex-wrap:nowrap !important;align-items:center !important;justify-content:space-between !important;width:100% !important;box-sizing:border-box !important;padding:10px 14px !important;background:#ffffff !important;border-bottom:1px solid #cbd5e1 !important;position:relative !important;z-index:1300 !important;}" +
    ".sf-mob-hide-item{display:none !important;}" +
    "#sfMobBtn{display:inline-flex !important;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:38px;height:38px;border:1px solid #cbd5e1;border-radius:8px;background:#ffffff;cursor:pointer;margin-left:auto;padding:0;flex-shrink:0;}" +
    "#sfMobBtn span{display:block;width:18px;height:2px;background:#0f172a;border-radius:2px;}" +
    "#sfMobPanel.open{display:flex !important;flex-direction:column;gap:6px;position:fixed;top:58px;left:12px;right:12px;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;padding:12px;z-index:2000;box-shadow:0 14px 32px rgba(15,23,42,0.16);max-height:80vh;overflow-y:auto;}" +
    "#sfMobPanel a{display:block;padding:9px 12px;border-radius:8px;color:#0f172a;font-size:13.5px;font-weight:600;text-decoration:none;border:1px solid #f1f5f9;}" +
    "#sfMobPanel a:hover{background:#f0f9ff;border-color:#bae6fd;color:#0369a1;}" +
    "#sfMobPanel .sf-mob-sec{font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.04em;margin:6px 4px 2px;}" +
    "#sfMobPanel .sf-mob-cta{background:#0284c7;color:#ffffff;border-color:#0284c7;text-align:center;margin-top:4px;}" +
    "}";
  document.head.appendChild(st);

  function findTopBar() {
    var direct = document.querySelector("header, #sf-header, #site-header, #siteHeader");
    if (direct) return direct;
    var brand = Array.from(document.querySelectorAll("a, div, span")).find(function (el) {
      return el.children.length <= 3 && /SOP Factory/i.test(el.textContent || "") && /Create/i.test(el.textContent || "");
    });
    if (!brand) return null;
    var cur = brand;
    while (cur.parentElement && cur.parentElement !== document.body && cur.parentElement.tagName !== "MAIN") {
      if (/Compliance Hubs|How It Works|New SOP Blueprint/i.test(cur.parentElement.textContent || "")) {
        return cur.parentElement;
      }
      cur = cur.parentElement;
    }
    return brand.parentElement;
  }

  function mount() {
    if (document.getElementById("sfMobBtn")) return true;
    var bar = findTopBar();
    if (!bar) return false;
    bar.classList.add("sf-top-bar-mob");

    Array.from(bar.children).forEach(function (ch) {
      var txt = (ch.textContent || "").trim();
      if (/SOP Factory/i.test(txt)) return;
      ch.classList.add("sf-mob-hide-item");
    });

    var btn = document.createElement("button");
    btn.id = "sfMobBtn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Open menu");
    btn.innerHTML = "<span></span><span></span>";
    bar.appendChild(btn);

    var panel = document.createElement("div");
    panel.id = "sfMobPanel";
    panel.innerHTML =
      "<a href=\"index.html#how-it-works\">How It Works</a>" +
      "<a href=\"index.html#faq\">FAQ</a>" +
      "<div class=\"sf-mob-sec\">Compliance Hubs</div>" +
      "<a href=\"iso-9001-sop-template.html\">ISO 9001 (8.5.1)</a>" +
      "<a href=\"fssai-schedule-4-sop-format.html\">FSSAI Schedule 4</a>" +
      "<a href=\"nabh-cssd-sterilization-sop.html\">NABH CSSD</a>" +
      "<a href=\"soc-2-cc6-2-offboarding-sop.html\">SOC 2 CC6.2</a>" +
      "<a href=\"osha-1910-147-loto-sop.html\">OSHA 1910.147 LOTO</a>" +
      "<a href=\"warehouse-cold-chain-sop.html\">Cold Chain GDP</a>" +
      "<a href=\"internal-sop-raci-fmea-template.html\">Internal SOP</a>" +
      "<a href=\"index.html?open=1\" class=\"sf-mob-cta\">New SOP Blueprint</a>";
    document.body.appendChild(panel);

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      panel.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (!panel.contains(e.target) && !btn.contains(e.target)) panel.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") panel.classList.remove("open");
    });
    return true;
  }

  if (!mount()) {
    var obs = new MutationObserver(function () {
      if (mount()) obs.disconnect();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("load", mount);
  }
})();
