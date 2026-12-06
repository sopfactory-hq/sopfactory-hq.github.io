/**
 * js/hub-renderer.js — Renders All 7 Compliance Hubs & FAQ Schema
 */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof REGULATIONS_DB === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const slug = REGULATIONS_DB[params.get("std")] ? params.get("std") : "iso-9001";
  const data = REGULATIONS_DB[slug];

  const nav = document.getElementById("hubNav");
  if (nav) {
    nav.innerHTML = Object.keys(REGULATIONS_DB).map(key => {
      const cls = key === slug ? "pill active" : "pill";
      return `<a href="hub.html?std=${key}" class="${cls}">${REGULATIONS_DB[key].code}</a>`;
    }).join("");
  }

  document.title = data.title + " | SOP Factory";
  document.getElementById("stdBadge").textContent = `${data.code} • ${data.sector}`;
  document.getElementById("heroTitle").textContent = data.title;
  document.getElementById("heroSub").textContent = data.subtitle;
  document.getElementById("launchWizardBtn").href = `index.html?std=${encodeURIComponent(data.code)}&sec=${encodeURIComponent(data.sector)}`;

  document.getElementById("clauseRows").innerHTML = data.clauses
    .map(c => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td></tr>`).join("");

  document.getElementById("fmeaFailure").textContent = "Potential Failure Mode: " + data.fmea[0];
  document.getElementById("fmeaScore").textContent = "Auto-Calculated Risk Score: " + data.fmea[1];
  document.getElementById("faqQ").textContent = data.faqQ;
  document.getElementById("faqA").textContent = data.faqA;
});
