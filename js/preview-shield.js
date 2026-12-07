/**
 * js/preview-shield.js — Anti-Screenshot Deterrent & VIP Member Direct Unlock
 */
const SHIELD_API = "https://google.com";

document.addEventListener("DOMContentLoaded", () => {
  bindAntiCaptureEvents();
  const savedVip = localStorage.getItem("sf_vip_email");
  if (savedVip) {
    const inp = document.getElementById("inlineVipEmail");
    if (inp) inp.value = savedVip;
  }
});

function activatePreviewShield(previewSelector, userLabel) {
  const box = document.querySelector(previewSelector);
  if (!box) return;
  box.classList.add("shield-wrap");

  // 1. Tile diagonal SVG watermark with user identity + timestamp
  const stamp = `${userLabel || "PREVIEW ONLY"} • ${new Date().toLocaleDateString()} • SOP FACTORY`;
  const svg = `<svg xmlns='http://w3.org' width='340' height='200'><text x='10' y='110' fill='#1e3a8a' font-size='14' font-weight='700' font-family='sans-serif' transform='rotate(-26 150 100)'>${stamp}</text></svg>`;
  let wm = box.querySelector(".shield-watermark");
  if (!wm) {
    wm = document.createElement("div");
    wm.className = "shield-watermark";
    box.prepend(wm);
  }
  wm.style.backgroundImage = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;

  // 2. Blur Part B & Part C sections until VIP unlock
  box.querySelectorAll("h2, h3").forEach(h => {
    if (/part\s*[bc]/i.test(h.textContent) && h.nextElementSibling) {
      h.nextElementSibling.classList.add("shield-blur-gate");
    }
  });
}

function bindAntiCaptureEvents() {
  document.addEventListener("contextmenu", e => { if (e.target.closest(".shield-wrap")) e.preventDefault(); });
  document.addEventListener("keyup", e => {
    if (e.key === "PrintScreen") {
      navigator.clipboard?.writeText("Screenshots disabled on SOP Factory Preview.");
      toggleBlackout(true);
      setTimeout(() => toggleBlackout(false), 1800);
    }
  });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && ["p", "s", "c", "u"].includes(e.key.toLowerCase())) {
      if (document.querySelector(".shield-wrap:not(.shield-unlocked)")) e.preventDefault();
    }
  });
  // Blackout preview when Snipping Tool / screen recorder steals focus
  window.addEventListener("blur", () => toggleBlackout(true));
  window.addEventListener("focus", () => toggleBlackout(false));
}

function toggleBlackout(hide) {
  document.querySelectorAll(".shield-wrap:not(.shield-unlocked)").forEach(el => {
    el.classList.toggle("shield-blackout", hide);
  });
}

async function unlockInlineVip() {
  const email = (document.getElementById("inlineVipEmail")?.value || "").trim().toLowerCase();
  const msg = document.getElementById("inlineVipMsg");
  if (!email || !email.includes("@")) {
    if (msg) msg.textContent = "Enter your subscribed VIP email address.";
    return;
  }
  if (msg) msg.textContent = "Checking active 30-day VIP pass...";
  try {
    const res = await fetch(SHIELD_API, { method: "POST", body: JSON.stringify({ action: "vip_lookup", email }) });
    const data = await res.json();
    if (data.ok) {
      localStorage.setItem("sf_vip_email", email);
      document.querySelectorAll(".shield-wrap").forEach(el => el.classList.add("shield-unlocked"));
      if (msg) msg.textContent = "👑 VIP Unlocked! Full SOP revealed & Clean PDF sent to " + email;
    } else if (msg) {
      msg.textContent = data.message || "No active VIP subscription found.";
    }
  } catch (err) {
    if (msg) msg.textContent = "Verification error. Try again.";
  }
}
