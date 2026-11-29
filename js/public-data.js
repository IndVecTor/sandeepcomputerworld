function getSocialConfig() {
  const saved = localStorage.getItem("scw_social_links");
  return saved ? JSON.parse(saved) : {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    gmapsUrl: "https://maps.google.com/?q=Jiyanpur,Azamgarh,Uttar+Pradesh",
    greviewUrl: "https://maps.google.com/?q=Jiyanpur,Azamgarh,Uttar+Pradesh",
    offerActive: false,
    offerText: "🎉 स्पेशल ऑफर: लैपटॉप सर्विस व NVMe SSD अपग्रेड पर भारी छूट! कॉल करें: 7388245758"
  };
}

function getPublicReviews() {
  const saved = localStorage.getItem("scw_public_reviews");
  if (saved) return JSON.parse(saved);
  const defaults = [
    { id: 1, author: "राजेश कुमार, जीयनपुर", title: "बेहतरीन लैपटॉप रिपेयरिंग!", body: "मेरा लैपटॉप बहुत धीमा था, संदीप जी ने SSD लगाकर एकदम नया जैसा बना दिया।" },
    { id: 2, author: "अमित वर्मा, आज़मगढ़", title: "शानदार CCTV इंस्टॉलेशन", body: "मेरी दुकान पर 4 कैमरे लगाए और मोबाइल पर लाइव सेटअप करके दिया।" }
  ];
  localStorage.setItem("scw_public_reviews", JSON.stringify(defaults));
  return defaults;
}

function renderPublicSiteExtras() {
  const config = getSocialConfig();
  const offerBar = document.getElementById("liveOfferBanner");
  if (offerBar) {
    if (config.offerActive && config.offerText) {
      offerBar.style.display = "block";
      offerBar.innerText = config.offerText;
    } else {
      offerBar.style.display = "none";
    }
  }

  document.querySelectorAll(".dynamic-socials").forEach(box => {
    let html = "";
    if (config.facebook && config.facebook.trim() !== "") html += `<a href="${config.facebook}" target="_blank" class="social-btn fb-bg">📘 Facebook</a>`;
    if (config.instagram && config.instagram.trim() !== "") html += `<a href="${config.instagram}" target="_blank" class="social-btn ig-bg">📸 Instagram</a>`;
    if (config.gmapsUrl && config.gmapsUrl.trim() !== "") html += `<a href="${config.gmapsUrl}" target="_blank" class="social-btn" style="background:#0f766e;">📍 Google Maps</a>`;
    box.innerHTML = html;
  });

  const gmapsBtn = document.getElementById("publicGmapsLink");
  const greviewBtn = document.getElementById("publicGreviewLink");
  if (gmapsBtn && config.gmapsUrl) gmapsBtn.href = config.gmapsUrl;
  if (greviewBtn && (config.greviewUrl || config.gmapsUrl)) greviewBtn.href = config.greviewUrl || config.gmapsUrl;

  const revBox = document.getElementById("publicReviewsList");
  if (revBox) {
    revBox.innerHTML = getPublicReviews().map(r => `
      <div style="font-size: 0.88rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px dashed var(--border);">
        <p><strong>"${r.title}"</strong> — ${r.body}</p>
        <small style="color: var(--muted);">— ${r.author}</small>
      </div>
    `).join("");
  }
}

// Interactive Home Page Instant Cost Estimator
function calculateInstantEstimate() {
  const serviceType = document.getElementById("estServiceType");
  const qtyInput = document.getElementById("estQtyInput");
  const priceDisplay = document.getElementById("estPriceOutput");
  if (!serviceType || !qtyInput || !priceDisplay) return;

  const unitPrice = Number(serviceType.value) || 0;
  const qty = Math.max(1, Number(qtyInput.value) || 1);
  const total = unitPrice * qty;
  priceDisplay.innerText = "₹" + total.toLocaleString("en-IN");
}

function bookEstimateOnWhatsApp() {
  const sel = document.getElementById("estServiceType");
  const serviceName = sel ? sel.options[sel.selectedIndex].text : "Service";
  const qty = document.getElementById("estQtyInput")?.value || 1;
  const estPrice = document.getElementById("estPriceOutput")?.innerText || "";
  const text = `नमस्ते संदीप जी (Sandeep Computer World),%0Aमैंने आपकी वेबसाइट पर Instant Rate Estimator देखा है:%0A*सर्विस:* ${encodeURIComponent(serviceName)}%0A*मात्रा:* ${qty}%0A*अनुमानित रेट:* ${encodeURIComponent(estPrice)}%0Aकृपया बुकिंग और आगे की जानकारी दें।`;
  window.open(`https://wa.me/${OWNER_WA}?text=${text}`, "_blank");
}

function sendWhatsAppMessage(event) {
  if (event) event.preventDefault();
  const name = document.getElementById("waName")?.value || "Customer";
  const service = document.getElementById("waService")?.value || "General Inquiry";
  const msg = document.getElementById("waMsg")?.value || "";
  const text = `नमस्ते संदीप जी (Sandeep Computer World),%0A*नाम:* ${encodeURIComponent(name)}%0A*सर्विस:* ${encodeURIComponent(service)}%0A*संदेश:* ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/${OWNER_WA}?text=${text}`, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  renderPublicSiteExtras();
  calculateInstantEstimate();
});