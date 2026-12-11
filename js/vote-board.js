/**
 * js/vote-board.js — High-Engagement Social-Proof Feature Voting Board
 */
const VOTE_API = "https://google.com";

document.addEventListener("DOMContentLoaded", () => {
  const host = document.getElementById("sfVoteBoard");
  if (!host) return;
  host.innerHTML = `
    <div class="card" style="margin-top:24px;border:1px solid #bae6fd;background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span class="eyebrow">SHAPE SOP FACTORY • LIVE COMMUNITY ROADMAP</span>
        <span style="font-size:12px;color:#475569;font-weight:600;">Voters unlock new tools 30 days free</span>
      </div>
      <h2 style="margin:10px 0 4px;font-size:21px;color:#0f172a;">Which Audit Tool Should We Release Next?</h2>
      <p style="color:#475569;font-size:13.5px;margin:0 0 16px;">Tap ▲ to upvote what your team needs most, or request your own compliance standard below.</p>
      <div id="voteItemsList" style="display:grid;gap:10px;">Loading live community votes...</div>
      <div style="margin-top:18px;padding:16px;border-radius:12px;background:#f0f9ff;border:1px solid #bae6fd;display:grid;gap:10px;">
        <strong style="font-size:13.5px;color:#0f172a;">💡 Need a specific standard or export format? Add it to the board:</strong>
        <input type="text" id="newIdeaInput" placeholder="e.g., BRCGS Packaging SOP, IATF 16949 PPAP, or Tally/ERP Sync" style="margin:0;background:#fff;" />
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input type="email" id="voterEmailInput" placeholder="Your email (to get free early access when built)" style="flex:1;min-width:210px;margin:0;background:#fff;" />
          <button type="button" class="btn-pri" style="width:auto;padding:11px 20px;" onclick="submitNewIdea()">+ Add &amp; Upvote</button>
        </div>
      </div>
    </div>`;
  fetchVotes({ mode: "list" });
});

async function fetchVotes(payload) {
  try {
    const res = await fetch(VOTE_API, { method: "POST", body: JSON.stringify(Object.assign({ action: "vote_board" }, payload)) });
    const data = await res.json();
    if (data.items) renderVoteList(data.items);
  } catch (e) { document.getElementById("voteItemsList").textContent = "Unable to load live votes right now."; }
}

function renderVoteList(items) {
  const voted = JSON.parse(localStorage.getItem("sf_voted_ids") || "[]");
  const list = document.getElementById("voteItemsList");
  list.innerHTML = items.map((it, idx) => {
    const isDone = voted.includes(it.id);
    const rankTag = idx === 0 ? `<span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:800;margin-left:6px;">🔥 #1 MOST WANTED</span>` : "";
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;border:1.5px solid ${isDone ? "#0284c7" : "#e2e8f0"};border-radius:12px;background:#fff;transition:0.15s;">
        <div>
          <span style="font-size:10.5px;font-weight:800;color:#0284c7;text-transform:uppercase;">${it.category}</span>${rankTag}
          <div style="font-size:14.5px;font-weight:700;color:#0f172a;margin-top:2px;">${it.title}</div>
        </div>
        <button type="button" onclick="castVote(this, '${it.id}')" ${isDone ? "disabled" : ""} style="background:${isDone ? "#0284c7" : "#f0f9ff"};color:${isDone ? "#fff" : "#0284c7"};border:1.5px solid #0284c7;border-radius:10px;padding:9px 15px;font-weight:800;font-size:14px;cursor:pointer;white-space:nowrap;">
          ▲ <span>${it.votes}</span>
        </button>
      </div>`;
  }).join("");
}

function castVote(btn, id) {
  const voted = JSON.parse(localStorage.getItem("sf_voted_ids") || "[]");
  if (voted.includes(id)) return;
  voted.push(id);
  localStorage.setItem("sf_voted_ids", JSON.stringify(voted));
  // Instant optimistic UI feedback (0ms dopamine hit)
  const countSpan = btn.querySelector("span");
  if (countSpan) countSpan.textContent = Number(countSpan.textContent) + 1;
  btn.style.background = "#0284c7"; btn.style.color = "#fff"; btn.disabled = true;

  const email = (document.getElementById("voterEmailInput")?.value || localStorage.getItem("sf_last_email") || "").trim();
  fetchVotes({ mode: "upvote", id, email });
}

function submitNewIdea() {
  const title = (document.getElementById("newIdeaInput")?.value || "").trim();
  if (!title) return;
  const email = (document.getElementById("voterEmailInput")?.value || localStorage.getItem("sf_last_email") || "").trim();
  document.getElementById("newIdeaInput").value = "";
  fetchVotes({ mode: "suggest", title, email });
}
