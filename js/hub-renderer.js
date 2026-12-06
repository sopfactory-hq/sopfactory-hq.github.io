/**
 * js/hub-renderer.js — Renders Regulation Hub & Injects FAQ Schema (<65 lines)
 */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const slug = REGULATIONS_DB[params.get("std")] ? params.get("std") : "iso-9001";
  const data = REGULATIONS_DB[slug];

  renderNav(slug);
  document.title = data.title + " | SOP Factory";
  document.getElementById("metaDesc").setAttribute("content", data.subtitle);
  document.getElementById("stdBadge").textContent = `${data.code} • ${data.sector}`;
  document.getElementById("heroTitle").textContent = data.title;
  document.getElementById("heroSub").textContent = data.subtitle;
  document.getElementById("launchWizardBtn").href = `index.html?std=${encodeURIComponent(data.code)}&sec=${encodeURIComponent(data.sector)}`;

  const tbody = document.getElementById("clauseRows");
  tbody.innerHTML = data.clauses.map(c => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td></tr>`).join("");

  document.getElementById("fmeaFailure").textContent = "Potential Failure Mode: " + data.fmea[0];
  document.getElementById("fmeaScore").textContent = "Auto-Calculated Risk Score: " + data.fmea[1];
  document.getElementById("faqQ").textContent = data.faqQ;
  document.getElementById("faqA").textContent = data.faqA;

  injectFaqSchema(data.faqQ, data.faqA);
});

function renderNav(activeSlug) {
  const nav = document.getElementById("hubNav");
  const homeLink = `<a href="index.html" class="pill">← Home Generator</a>`;
  const links = Object.keys(REGULATIONS_DB).map(key => {
    const cls = key === activeSlug ? "pill active" : "pill";
    return `<a href="hub.html?std=${key}" class="${cls}">${REGULATIONS_DB[key].code}</a>`;
  }).join("");
  nav.innerHTML = homeLink + links;
}

function injectFaqSchema(question, answer) {
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } }]
  });
  document.head.appendChild(script);
}
