/**
 * js/hub-renderer.js — Renders All 7 Compliance Hubs (?reg= and ?std=)
 */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof REGULATIONS_DB === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const rawSlug = String(params.get("reg") ?? params.get("std") ?? "").trim();
  const slug = REGULATIONS_DB[rawSlug] ? rawSlug : "iso-9001";
  const data = REGULATIONS_DB[slug];

  const nav = document.getElementById("hubNav");
  if (nav) {
    nav.innerHTML = Object.keys(REGULATIONS_DB).map((key) => {
      const cls = key === slug ? "pill active" : "pill";
      return `<a href="hub.html?reg=${encodeURIComponent(key)}" class="${cls}">${REGULATIONS_DB[key].code}</a>`;
    }).join("");
  }

  document.title = data.title + " | SOP Factory";
  document.getElementById("stdBadge").textContent = `SOP Factory Verified • ${data.code} • ${data.sector}`;
  document.getElementById("heroTitle").textContent = data.title;
  document.getElementById("heroSub").textContent = data.subtitle;
  document.getElementById("launchWizardBtn").href =
    `index.html?std=${encodeURIComponent(data.code)}&sec=${encodeURIComponent(data.sector)}`;

  document.getElementById("clauseRows").innerHTML = (data.clauses || [])
    .map((c) => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td></tr>`)
    .join("");

  document.getElementById("fmeaFailure").textContent = "Potential Failure Mode: " + data.fmea[0];
  document.getElementById("fmeaScore").textContent = "Sample FMEA RPN: " + data.fmea[1];
  document.getElementById("faqQ").textContent = data.faqQ;
  document.getElementById("faqA").textContent = data.faqA;
});


(function () {
  var h = "sopfactory-hq.github.io";
  var params = new URLSearchParams(window.location.search);
  var key = (params.get("reg") || params.get("std") || "").toLowerCase();
  var map = {
    "iso-9001": "iso-9001-sop-template.html",
    "fssai": "fssai-schedule-4-sop-format.html",
    "fssai-schedule-4": "fssai-schedule-4-sop-format.html",
    "nabh-hospital": "nabh-cssd-sterilization-sop.html",
    "soc2-iso27001": "soc-2-cc6-2-offboarding-sop.html",
    "osha-ehs": "osha-1910-147-loto-sop.html",
    "other-compliances": "warehouse-cold-chain-sop.html",
    "internal-sops": "internal-sop-raci-fmea-template.html"
  };
  var target = map[key];
  if (target) {
    var link = document.querySelector("link[rel=canonical]");
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = "https://" + h + "/" + target;
  }
})();
