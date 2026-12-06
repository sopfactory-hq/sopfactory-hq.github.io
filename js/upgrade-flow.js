/**
 * js/upgrade-flow.js — Regional Pricing, Dodo Checkout & VIP Lookup
 */
const FRONTEND_PAY_CONFIG = {
  BACKEND_URL: "https://google.com",
  DODO_CHECKOUT_URL: "https://test.checkout.dodopayments.com/buy/pdt_0NtW6BRp68zF2Mk3GCqGv?quantity=1&redirect_url=https://sopfactory-hq.github.io%2Fupgrade.html%3Fstatus%3Dsuccess&showDiscounts=false",
  AFFILIATE_URL: "PASTE_YOUR_ZOHO_OR_SAFETYPAL_LINK_HERE",
  AFFILIATE_ENABLED: false // Change to true next week once Zoho/Safety PAL approves
};

document.addEventListener("DOMContentLoaded", () => {
  detectRegionalPrice();
  checkSuccessRedirect();
  if (FRONTEND_PAY_CONFIG.AFFILIATE_ENABLED) {
    document.getElementById("affiliateDesc").textContent = "Sign up for a free trial with our B2B software partner to unlock 1 clean un-watermarked PDF at zero cost.";
    document.getElementById("affiliateActionBox").style.display = "block";
  }
});

function detectRegionalPrice() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const isIndia = tz.includes("Calcutta") || tz.includes("Kolkata") || navigator.language === "en-IN";
  const priceEl = document.getElementById("regionalPrice");
  if (isIndia && priceEl) {
    priceEl.innerHTML = '₹399 <span style="font-size:15px;font-weight:400;">/ month (UPI / Cards)</span>';
  }
}

function checkSuccessRedirect() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("status") === "success") {
    document.getElementById("successBanner").style.display = "block";
  }
}

function startDodoCheckout() {
  const email = document.getElementById("vipCheckoutEmail").value.trim();
  if (!email || !email.includes("@")) {
    alert("Please enter the email address where you want your clean SOP PDF delivered.");
    return;
  }
  const sep = FRONTEND_PAY_CONFIG.DODO_CHECKOUT_URL.includes("?") ? "&" : "?";
  window.location.href = `${FRONTEND_PAY_CONFIG.DODO_CHECKOUT_URL}${sep}email=${encodeURIComponent(email)}`;
}

function openAffiliatePartner() {
  window.open(FRONTEND_PAY_CONFIG.AFFILIATE_URL, "_blank", "noopener");
}

async function claimAffiliateUnlock() {
  const email = document.getElementById("affiliateEmail").value.trim();
  await postBackendAction("affiliate_unlock", email);
}

async function verifyReturningVip() {
  const email = document.getElementById("lookupEmail").value.trim();
  await postBackendAction("vip_lookup", email);
}

async function postBackendAction(action, email) {
  const msgEl = document.getElementById("statusMsg");
  if (!email || !email.includes("@")) {
    msgEl.textContent = "Please enter a valid email address.";
    return;
  }
  msgEl.textContent = "Verifying with SOP Factory server...";
  try {
    const res = await fetch(FRONTEND_PAY_CONFIG.BACKEND_URL, {
      method: "POST",
      body: JSON.stringify({ action, email })
    });
    const data = await res.json();
    msgEl.textContent = data.message || "Request processed.";
  } catch (err) {
    msgEl.textContent = "Network error. Please try again in a moment.";
  }
}
