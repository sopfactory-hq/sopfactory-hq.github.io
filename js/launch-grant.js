/**
 * js/launch-grant.js — 2-Stage Progressive Unlock (Direct Blob Download + Reciprocity Reveal)
 */
const GRANT_API = "https://script.google.com/macros/s/AKfycbxdNQoYCGCBGBkOQbWER1ZDV70nsJY2yJw4_3fdflOMrLNdcxAVBStm_6GzByltOy-sSQ/exec";
let selectedTeam = "11–50 staff";
let selectedAudit = "1–3 Months";
let activeEmail = "";

document.addEventListener("DOMContentLoaded", () => {
  const host = document.getElementById("stageOneHost");
  if (!host) return;
  const params = new URLSearchParams(window.location.search);
  const preEmail = params.get("email") || localStorage.getItem("sf_last_email") || "";

  host.innerHTML = `
    <div style="display:grid;gap:16px;">
      <div>
        <label class="field-lbl">1. Work Email (for instant download &amp; backup copy) *</label>
        <input type="email" id="lgEmail" value="${preEmail}" placeholder="name@yourcompany.com" />
      </div>
      <div>
        <label class="field-lbl">2. Team size using this SOP:</label>
        <div class="chip-row">
          ${["1–10 staff", "11–50 staff", "51–200 staff", "200+ enterprise"].map(t =>
            `<button type="button" class="chip ${t === selectedTeam ? "active" : ""}" onclick="pickChip('team', this, '${t}')">${t}</button>`
          ).join("")}
        </div>
      </div>
      <div>
        <label class="field-lbl">3. Next compliance audit timeline:</label>
        <div class="chip-row">
          ${["This Month", "1–3 Months", "3–6 Months", "Internal SOP Only"].map(a =>
            `<button type="button" class="chip ${a === selectedAudit ? "active" : ""}" onclick="pickChip('audit', this, '${a}')">${a}</button>`
          ).join("")}
        </div>
      </div>
      <button type="button" class="btn-pri" id="unlockBtn" style="width:100%;font-size:16px;padding:15px;" onclick="claimLaunchGrant()">
        Unlock &amp; Activate Clean PDF Download →
      </button>
      <div id="lgStatusMsg" style="font-size:13.5px;font-weight:700;color:#0284c7;text-align:center;"></div>
    </div>`;
});

function pickChip(group, btn, val) {
  if (group === "team") selectedTeam = val;
  if (group === "audit") selectedAudit = val;
  btn.parentElement.querySelectorAll(".chip").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

async function claimLaunchGrant() {
  const msg = document.getElementById("lgStatusMsg");
  const btn = document.getElementById("unlockBtn");
  const email = (document.getElementById("lgEmail")?.value || "").trim();
  if (!email.includes("@")) { msg.textContent = "Please enter a valid work email address."; return; }
  activeEmail = email;
  localStorage.setItem("sf_last_email", email);
  if (btn) btn.disabled = true;
  msg.textContent = "Preparing your Clean Un-Watermarked 7-Step PDF...";

  try {
    const res = await fetch(GRANT_API, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "launch_grant", email, teamSize: selectedTeam, auditMonth: selectedAudit })
    });
    const data = await res.json();
    const host = document.getElementById("stageOneHost");

    window._latestSopPdf = data.pdfBase64 ? { b64: data.pdfBase64, name: data.fileName || "SOP_Factory_Certified.pdf" } : null;
    const dlButton = data.pdfBase64
      ? `<button type="button" onclick="triggerBlobPdfDownload()" class="btn-pri" style="background:#059669;margin-top:12px;">⬇ Download Clean 7-Step PDF Now</button>`
      : `<div style="font-size:13px;color:#065f46;margin-top:8px;">✓ Clean PDF dispatched to <strong>${email}</strong></div>`;

    host.innerHTML = `
      <div class="download-banner">
        <strong style="font-size:18px;color:#065f46;">✓ Your Clean 7-Step SOP is Unlocked!</strong>
        <p style="margin:6px 0;font-size:13.5px;color:#047857;">${data.message || ""}</p>
        ${dlButton}
      </div>`;

    if (data.pdfBase64) triggerBlobPdfDownload();

    const stageTwo = document.getElementById("stageTwoHost");
    if (stageTwo) stageTwo.style.display = "block";
  } catch (err) {
    if (btn) btn.disabled = false;
    msg.textContent = "Network error. Please retry.";
  }
}

async function sendStageTwoBonus() {
  const bonusMsg = document.getElementById("bonusMsg");
  bonusMsg.textContent = "Saving...";
  await fetch(GRANT_API, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "launch_grant",
      email: activeEmail,
      feedback: (document.getElementById("lgFeedback")?.value || "").trim(),
      referrals: (document.getElementById("lgReferrals")?.value || "").trim()
    })
  });
  bonusMsg.textContent = "✓ Thank you! Your input has been recorded.";
}

function triggerBlobPdfDownload() {
  if (!window._latestSopPdf) return;
  const bytes = atob(window._latestSopPdf.b64);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
  const blob = new Blob([arr], { type: "application/pdf" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = window._latestSopPdf.name;
  a.click();
}
