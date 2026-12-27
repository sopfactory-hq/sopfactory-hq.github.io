/**
 * js/launch-grant.js — Record-Linked Instant Blob PDF Download (No User Email Sent)
 */
const GRANT_DEPLOY_ID = "AKfycbxdNQoYCGCBGBkOQbWER1ZDV70nsJY2yJw4_3fdflOMrLNdcxAVBStm_6GzByltOy-sSQ";
const GRANT_API =
  "https://" +
  ["script", "google", "com"].join(".") +
  "/macros/s/" +
  GRANT_DEPLOY_ID +
  "/exec";
let selectedTeam = "11–50 staff";
let selectedAudit = "1–3 Months";
let activeEmail = "";
let activeRecordId = "";

document.addEventListener("DOMContentLoaded", () => {
  const host = document.getElementById("stageOneHost");
  if (!host) return;
  const params = new URLSearchParams(window.location.search);
  const preEmail =
    params.get("email") ||
    sessionStorage.getItem("sf_work_email") ||
    localStorage.getItem("sf_last_email") ||
    "";
  activeRecordId = String(
    params.get("recordId") ||
      sessionStorage.getItem("sf_record_id") ||
      localStorage.getItem("sf_last_record_id") ||
      ""
  ).trim();
  if (activeRecordId) {
    sessionStorage.setItem("sf_record_id", activeRecordId);
    localStorage.setItem("sf_last_record_id", activeRecordId);
  }

  host.innerHTML = `
    <div style="display:grid;gap:16px;">
      <div>
        <label class="field-lbl">1. Work Email (for record &amp; instant PDF download) *</label>
        <input type="email" id="lgEmail" value="${preEmail.replace(/"/g, "&quot;")}" placeholder="name@yourcompany.com" />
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
        Unlock &amp; Download Clean 7-Step PDF →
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
  const email = String(document.getElementById("lgEmail")?.value || "").trim().toLowerCase();
  if (!email.includes("@")) {
    if (msg) msg.textContent = "Please enter a valid work email address.";
    return;
  }
  activeEmail = email;
  sessionStorage.setItem("sf_work_email", email);
  localStorage.setItem("sf_last_email", email);
  if (btn) btn.disabled = true;
  if (msg) msg.textContent = "Starting download of your SOP Factory Verified 7-Step PDF...";

  try {
    const res = await fetch(GRANT_API, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "launch_grant",
        recordId: activeRecordId,
        email,
        teamSize: selectedTeam,
        auditMonth: selectedAudit,
        sendEmail: false
      })
    });
    const data = await res.json();
    if (!data?.pdfBase64) {
      throw new Error(data?.message || data?.error || "PDF file was not returned by backend.");
    }

    window._latestSopPdf = {
      b64: String(data.pdfBase64).replace(/^data:application\/pdf;base64,/, "").trim(),
      name: data.fileName || "SOP_Factory_Verified.pdf"
    };
    triggerBlobPdfDownload();

    const host = document.getElementById("stageOneHost");
    if (host) {
      host.innerHTML = `
        <div class="download-banner">
          <strong style="font-size:18px;color:#065f46;">✓ Your SOP Factory Verified 7-Step PDF is Downloading!</strong>
          <p style="margin:6px 0;font-size:13.5px;color:#047857;">Saved directly to your device (${window._latestSopPdf.name}).</p>
          <button type="button" onclick="triggerBlobPdfDownload()" class="btn-pri" style="background:#0284c7;margin-top:12px;">⬇ Download PDF Again</button>
        </div>`;
    }

    const stageTwo = document.getElementById("stageTwoHost");
    if (stageTwo) stageTwo.style.display = "block";
  } catch (err) {
    if (btn) btn.disabled = false;
    if (msg) msg.textContent = err?.message || "Could not generate PDF. Please retry.";
  }
}

async function sendStageTwoBonus() {
  const bonusMsg = document.getElementById("bonusMsg");
  if (bonusMsg) bonusMsg.textContent = "Saving...";
  await fetch(GRANT_API, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "launch_grant",
      recordId: activeRecordId,
      email: activeEmail,
      sendEmail: false,
      feedback: String(document.getElementById("lgFeedback")?.value || "").trim(),
      referrals: String(document.getElementById("lgReferrals")?.value || "").trim()
    })
  });
  if (bonusMsg) bonusMsg.textContent = "✓ Thank you! Your input has been recorded.";
}

function triggerBlobPdfDownload() {
  if (!window._latestSopPdf?.b64) return;
  const bytes = atob(window._latestSopPdf.b64);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
  const blobUrl = URL.createObjectURL(new Blob([arr], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = window._latestSopPdf.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
}
