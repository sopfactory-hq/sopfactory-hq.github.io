/**
 * js/launch-grant.js — High-Conversion Psychological Value-Exchange Unlock
 * Set LAUNCH_GRANT_MODE = false when Dodo Payments KYC approves to restore paid checkout.
 */
const LAUNCH_GRANT_MODE = true;
const GRANT_API = "https://google.com";

let selectedTeam = "11–50 staff";
let selectedAudit = "1–3 Months";

document.addEventListener("DOMContentLoaded", () => {
  if (!LAUNCH_GRANT_MODE) return;
  const heroCard = document.querySelector(".card-hero");
  if (!heroCard) return;

  const params = new URLSearchParams(window.location.search);
  const preEmail = params.get("email") || localStorage.getItem("sf_last_email") || "";

  heroCard.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
      <span class="pill-tag" style="background:#dcfce7;color:#166534;">🎁 FOUNDER'S LAUNCH GRANT • FREE CLEAN PDF</span>
      <span style="font-size:12px;font-weight:700;color:#0284c7;">● 16 of 100 Free Spots Left Today</span>
    </div>
    <h2 style="margin:4px 0 6px;font-size:24px;color:#0f172a;">Your Clean 7-Step SOP is Ready to Unlock</h2>
    <p style="color:#475569;font-size:14px;margin:0 0 18px;">Your organisation profile is already linked. Tap 2 quick options below so we tailor your audit package and email your un-watermarked A4 PDF immediately.</p>

    <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;display:grid;gap:14px;">
      <div>
        <label style="font-size:12.5px;font-weight:700;color:#0f172a;display:block;margin-bottom:4px;">1. Where should we send your Clean PDF? *</label>
        <input type="email" id="lgEmail" value="${preEmail}" placeholder="name@yourcompany.com" style="margin:0;" />
      </div>

      <div>
        <label style="font-size:12.5px;font-weight:700;color:#0f172a;display:block;margin-bottom:6px;">2. Team size using this SOP (Tap one):</label>
        <div id="teamPills" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${["1–10 staff", "11–50 staff", "51–200 staff", "200+ enterprise"].map(t =>
            `<button type="button" onclick="pickChip('team', this, '${t}')" style="padding:7px 14px;border-radius:99px;font-size:12.5px;font-weight:700;cursor:pointer;border:1.5px solid ${t === selectedTeam ? "#0284c7" : "#cbd5e1"};background:${t === selectedTeam ? "#0284c7" : "#f8fafc"};color:${t === selectedTeam ? "#fff" : "#334155"};">${t}</button>`
          ).join("")}
        </div>
      </div>

      <div>
        <label style="font-size:12.5px;font-weight:700;color:#0f172a;display:block;margin-bottom:6px;">3. Next compliance audit window (Tap one):</label>
        <div id="auditPills" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${["This Month", "1–3 Months", "3–6 Months", "Internal SOP Only"].map(a =>
            `<button type="button" onclick="pickChip('audit', this, '${a}')" style="padding:7px 14px;border-radius:99px;font-size:12.5px;font-weight:700;cursor:pointer;border:1.5px solid ${a === selectedAudit ? "#0284c7" : "#cbd5e1"};background:${a === selectedAudit ? "#0284c7" : "#f8fafc"};color:${a === selectedAudit ? "#fff" : "#334155"};">${a}</button>`
          ).join("")}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div>
          <label style="font-size:12px;font-weight:700;color:#475569;display:block;margin-bottom:4px;">Co-Design Note (Optional)</label>
          <input type="text" id="lgFeedback" placeholder="1 thing you wish this SOP also included?" style="margin:0;" />
        </div>
        <div>
          <label style="font-size:12px;font-weight:700;color:#475569;display:block;margin-bottom:4px;">Gift Free VIP Access to a Colleague (Optional)</label>
          <input type="text" id="lgReferrals" placeholder="colleague@company.com" style="margin:0;" />
        </div>
      </div>

      <button type="button" class="btn-pri" style="font-size:16px;padding:15px;" onclick="claimLaunchGrant()">✓ Email My Clean Un-Watermarked PDF Now →</button>
      <div id="lgStatusMsg" style="font-size:13.5px;font-weight:700;color:#0284c7;text-align:center;"></div>
    </div>
  `;
});

function pickChip(group, btn, val) {
  if (group === "team") selectedTeam = val;
  if (group === "audit") selectedAudit = val;
  btn.parentElement.querySelectorAll("button").forEach(b => {
    b.style.background = "#f8fafc"; b.style.color = "#334155"; b.style.borderColor = "#cbd5e1";
  });
  btn.style.background = "#0284c7"; btn.style.color = "#fff"; btn.style.borderColor = "#0284c7";
}

async function claimLaunchGrant() {
  const msg = document.getElementById("lgStatusMsg");
  const email = (document.getElementById("lgEmail")?.value || "").trim();
  if (!email.includes("@")) { msg.textContent = "Please enter your work email address."; return; }
  localStorage.setItem("sf_last_email", email);
  msg.textContent = "Linking your SOP record & sending Clean A4 PDF...";
  try {
    const res = await fetch(GRANT_API, {
      method: "POST",
      body: JSON.stringify({
        action: "launch_grant",
        email,
        teamSize: selectedTeam,
        auditMonth: selectedAudit,
        feedback: (document.getElementById("lgFeedback")?.value || "").trim(),
        referrals: (document.getElementById("lgReferrals")?.value || "").trim()
      })
    });
    const data = await res.json();
    msg.textContent = data.message || "✓ Clean PDF dispatched!";
  } catch (err) { msg.textContent = "Network error. Please retry."; }
}
