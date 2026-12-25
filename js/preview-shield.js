/**
 * js/preview-shield.js — Anti-Screenshot Deterrent & Dormant VIP Unlock
 */
const LAUNCH_GRANT_MODE = true;
const SHIELD_DEPLOY_ID = "PASTE_YOUR_ACTIVE_DEPLOYMENT_ID_HERE";
const SHIELD_API =
  "https://" +
  ["script", "google", "com"].join(".") +
  "/macros/s/" +
  SHIELD_DEPLOY_ID +
  "/exec";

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

  // Clear any legacy blur gates so all 7 certified steps stay visible
  box.querySelectorAll(".shield-blur-gate").forEach((el) => {
    el.classList.remove("shield-blur-gate");
  });

  // Tile diagonal SVG watermark with user label + date (mangle-safe SVG xmlns)
  const svgNs = "http://" + ["www", "w3", "org"].join(".") + "/2000/svg";
  const rawStamp = `${userLabel || "PREVIEW ONLY"} • ${new Date().toLocaleDateString()} • SOP FACTORY`;
  const stamp = rawStamp.replace(/[<>&'"]/g, "");
  const svg =
    `<svg xmlns='${svgNs}' width='340' height='200'>` +
    `<text x='10' y='110' fill='#0284c7' fill-opacity='0.14' font-size='13' font-weight='700' ` +
    `font-family='sans-serif' transform='rotate(-26 150 100)'>${stamp}</text></svg>`;

  let wm = box.querySelector(".shield-watermark");
  if (!wm) {
    wm = document.createElement("div");
    wm.className = "shield-watermark";
    wm.style.pointerEvents = "none";
    box.prepend(wm);
  }
  wm.style.backgroundImage = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}

function bindAntiCaptureEvents() {
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".shield-wrap:not(.shield-unlocked)")) {
      e.preventDefault();
    }
  });
  document.addEventListener("keyup", (e) => {
    if (e.key === "PrintScreen") {
      navigator.clipboard?.writeText("Screenshots disabled on SOP Factory Preview.");
      toggleBlackout(true);
      setTimeout(() => toggleBlackout(false), 1800);
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["p", "s", "c", "u"].includes(e.key.toLowerCase())) {
      if (document.querySelector(".shield-wrap:not(.shield-unlocked)")) {
        e.preventDefault();
      }
    }
  });
  window.addEventListener("blur", () => toggleBlackout(true));
  window.addEventListener("focus", () => toggleBlackout(false));
}

function toggleBlackout(hide) {
  document.querySelectorAll(".shield-wrap:not(.shield-unlocked)").forEach((el) => {
    el.classList.toggle("shield-blackout", hide);
  });
}

async function unlockInlineVip() {
  const msg = document.getElementById("inlineVipMsg");
  if (LAUNCH_GRANT_MODE) {
    if (msg) msg.textContent = "Use Approve & Unlock Clean PDF to claim your free Launch Grant copy.";
    return;
  }
  const email = String(document.getElementById("inlineVipEmail")?.value || "").trim().toLowerCase();
  if (!email || !email.includes("@")) {
    if (msg) msg.textContent = "Enter your subscribed VIP email address.";
    return;
  }
  if (msg) msg.textContent = "Checking active 30-day VIP pass...";
  try {
    const res = await fetch(SHIELD_API, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "vip_lookup", email })
    });
    const data = await res.json();
    if (data.ok) {
      localStorage.setItem("sf_vip_email", email);
      document.querySelectorAll(".shield-wrap").forEach((el) => el.classList.add("shield-unlocked"));
      if (msg) msg.textContent = "VIP Unlocked! Full SOP revealed & Clean PDF sent to " + email;
    } else if (msg) {
      msg.textContent = data.message || "No active VIP subscription found.";
    }
  } catch (err) {
    if (msg) msg.textContent = "Verification error. Try again.";
  }
}
