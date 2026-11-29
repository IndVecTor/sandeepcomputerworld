const OWNER_WA = "917388245758";

// 1. Unique SVG Logo Generator (with Blinking CCTV REC LED for Login Animation)
function generateLogoSVG(uid) {
  return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style="display:block;">
    <defs>
      <radialGradient id="bgGrad_${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#090d16"/>
      </radialGradient>
      <path id="topArc_${uid}" d="M 38,150 A 112,112 0 1,1 262,150" />
      <path id="bottomArc_${uid}" d="M 32,155 A 118,118 0 0,0 268,155" />
    </defs>
    <circle cx="150" cy="150" r="145" fill="url(#bgGrad_${uid})" stroke="#facc15" stroke-width="8"/>
    <circle cx="150" cy="150" r="102" fill="#0f172a" stroke="#facc15" stroke-width="3"/>
    <text fill="#ffffff" font-size="20.5" font-weight="900" letter-spacing="1.4">
      <textPath href="#topArc_${uid}" startOffset="50%" text-anchor="middle">SANDEEP COMPUTER WORLD</textPath>
    </text>
    <text fill="#facc15" font-size="14" font-weight="800" letter-spacing="1">
      <textPath href="#bottomArc_${uid}" startOffset="50%" text-anchor="middle">LAPTOP, COMPUTER &amp; CCTV SERVICES</textPath>
    </text>
    <text x="150" y="76" fill="#facc15" font-size="13" font-weight="700" text-anchor="middle">जीयनपुर, आज़मगढ़</text>
    <text x="150" y="92" fill="#93c5fd" font-size="10" font-weight="700" text-anchor="middle">JIYANPUR, AZAMGARH</text>
    <rect x="75" y="112" width="68" height="46" rx="4" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/>
    <rect x="81" y="118" width="56" height="34" fill="#0f172a"/>
    <rect x="103" y="158" width="12" height="10" fill="#cbd5e1"/>
    <rect x="93" y="168" width="32" height="4" rx="2" fill="#facc15"/>
    <g transform="translate(158, 114)">
      <rect x="0" y="6" width="48" height="22" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <circle cx="10" cy="12" r="3" fill="#ef4444" class="cctv-rec-led"/>
      <circle cx="48" cy="17" r="9" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
      <circle cx="48" cy="17" r="4" fill="#38bdf8"/>
      <path d="M18,28 L18,42 L34,42" fill="none" stroke="#cbd5e1" stroke-width="3"/>
    </g>
    <rect x="115" y="156" width="66" height="40" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <rect x="120" y="161" width="56" height="30" fill="#0891b2"/>
    <polygon points="105,196 191,196 198,203 98,203" fill="#facc15"/>
    <circle cx="28" cy="150" r="5" fill="#dc2626"/>
    <circle cx="272" cy="150" r="5" fill="#dc2626"/>
  </svg>`;
}

// 2. Bilingual Dictionary
const TRANSLATIONS = {
  hi: {
    nav_home: "होम (Home)", nav_services: "सेवाएं (Services)", nav_about: "हमारे बारे में", nav_contact: "संपर्क करें", nav_login: "🔐 ऑफिशियल लॉगिन",
    hero_badge: "जीयनपुर, आज़मगढ़ का नंबर-1 टेक व सिक्योरिटी सेंटर",
    hero_title: "लैपटॉप रिपेयरिंग, कंप्यूटर और <span>CCTV कैमरा</span> का भरोसेमंद समाधान",
    hero_desc: "प्रो. संदीप यादव द्वारा संचालित — चिप-लेवल लैपटॉप रिपेयर, हाई-स्पीड SSD अपग्रेड और घर-दुकान के लिए 24x7 HD/IP CCTV सिक्योरिटी कैमरा इंस्टॉलेशन।",
    btn_call: "📞 कॉल करें: 7388245758", btn_wa: "💬 Direct WhatsApp",
    sec_services_title: "हमारी प्रमुख सेवाएं (Our Core Services)",
    sec_services_sub: "सभी प्रकार के हार्डवेयर, सॉफ्टवेयर और सिक्योरिटी समाधान एक ही छत के नीचे",
    card1_title: "💻 चिप-लेवल लैपटॉप रिपेयरिंग एवं अपग्रेड", card1_desc: "सभी कंपनियों के लैपटॉप की चिप-लेवल और पार्ट रिपेयरिंग उचित दाम व गारंटी के साथ की जाती है।",
    card2_title: "🖥️ डेस्कटॉप कंप्यूटर व सॉफ्टवेयर समाधान", card2_desc: "नए डेस्कटॉप असेंबलिंग से लेकर सभी सॉफ्टवेयर समस्याओं का समाधान।",
    card3_title: "📹 CCTV कैमरा इंस्टॉलेशन एवं AMC", card3_desc: "अपने घर, दुकान, स्कूल और ऑफिस को मोबाइल से लाइव 24x7 सुरक्षित रखें।",
    btn_all_services: "सभी सेवाएं विस्तार से देखें →",
    wa_box_title: "💬 सीधे संदीप यादव जी को WhatsApp मैसेज भेजें",
    wa_box_sub: "अपनी समस्या लिखें और सीधे WhatsApp पर तुरंत जवाब पाएं",
    btn_send_wa: "WhatsApp पर मैसेज भेजें ➤",
    srv_badge: "IT Hardware, Chip-Level Repair & CCTV Solutions",
    srv_hero_title: "हमारी सभी प्रोफेशनल <span>तकनीकी सेवाएं</span>",
    srv_hero_desc: "लैपटॉप रिपेयरिंग, कस्टम कंप्यूटर असेंबलिंग, डेटा रिकवरी और घर-दुकान के लिए 24x7 HD/IP CCTV सिक्योरिटी इंस्टॉलेशन — सीधे प्रो. संदीप यादव की देखरेख में।",
    abt_badge: "जीयनपुर, आज़मगढ़ का भरोसेमंद टेक ब्रांड",
    abt_hero_sub: "ईमानदार तकनीकी सलाह, पारदर्शी बिलिंग और आधुनिक सिक्योरिटी समाधानों के साथ आपकी सेवा में समर्पित।",
    about_title: "<span>Sandeep Computer World</span> के बारे में जानें",
    about_p1: "<strong>संदीप कंप्यूटर वर्ल्ड (Sandeep Computer World)</strong> जीयनपुर, आज़मगढ़ का एक प्रमुख और विश्वसनीय कंप्यूटर, लैपटॉप रिपेयरिंग और CCTV सिक्योरिटी सर्विस सेंटर है। इसके संस्थापक और मुख्य संचालक <strong>संदीप यादव (Sandeep Yadav)</strong> हैं।",
    about_p2: "हमारा उद्देश्य ग्राहकों को उचित दाम पर ईमानदार, तेज़ और टिकाऊ तकनीकी सेवा प्रदान करना है। चाहे आपके लैपटॉप में कोई खराबी हो या आपको अपने घर और दुकान की सुरक्षा के लिए CCTV कैमरा लगवाना हो—हम हर काम पूरी जिम्मेदारी के साथ करते हैं।",
    cnt_badge: "24x7 WhatsApp Support & Shop Visit",
    contact_title: "हमसे सीधे <span>संपर्क करें</span> (Contact Us)",
    contact_sub: "किसी भी लैपटॉप रिपेयरिंग, कंप्यूटर सर्विस या CCTV कैमरा इंस्टॉलेशन की बुकिंग के लिए सीधे कॉल करें, WhatsApp करें या Google Maps से हमारी दुकान पर आएं।",
    login_sub_brand: "ऑफिशियल स्टाफ एवं एडमिन कमांड पोर्टल — जीयनपुर, आज़मगढ़",
    back_home: "← वापस मुख्य वेबसाइट (Home) पर जाएं",
    login_title: "ऑफिशियल लॉगिन (Official Login)",
    login_desc: "बिलिंग सिस्टम, एनालिटिक्स और एडमिन कंट्रोल के लिए लॉगिन करें",
    login_role_lbl: "यूज़र अकाउंट चुनें (Select Account)",
    login_user_lbl: "यूज़रनेम (Username)",
    login_pass_lbl: "पासवर्ड (Password)",
    login_btn: "🔐 सुरक्षित लॉगिन करें"
  },
  en: {
    nav_home: "Home", nav_services: "Services", nav_about: "About Us", nav_contact: "Contact", nav_login: "🔐 Official Login",
    hero_badge: "No. 1 Tech & Security Center in Jiyanpur, Azamgarh",
    hero_title: "Trusted Solution for Laptop Repair, Computer & <span>CCTV Cameras</span>",
    hero_desc: "Managed by Prop. Sandeep Yadav — Chip-level laptop repair, high-speed SSD upgrades, and 24x7 HD/IP CCTV camera installation for homes and businesses.",
    btn_call: "📞 Call Now: 7388245758", btn_wa: "💬 Direct WhatsApp",
    sec_services_title: "Our Core Services",
    sec_services_sub: "Complete hardware, software, and security solutions under one roof",
    card1_title: "💻 Chip-Level Laptop Repair & Upgrade", card1_desc: "Chip-level motherboard and spare part repair for all laptop brands with warranty.",
    card2_title: "🖥️ Desktop Computer & Software", card2_desc: "New desktop assembling and complete Windows & software solutions.",
    card3_title: "📹 CCTV Camera Installation & AMC", card3_desc: "Keep your home, shop, school, and office secure 24x7 with live mobile viewing.",
    btn_all_services: "Explore All Services →",
    wa_box_title: "💬 Send Direct WhatsApp Message to Sandeep Yadav",
    wa_box_sub: "Describe your issue and get an instant reply on WhatsApp",
    btn_send_wa: "Send Message on WhatsApp ➤",
    srv_badge: "IT Hardware, Chip-Level Repair & CCTV Solutions",
    srv_hero_title: "All Our Professional <span>Technical Services</span>",
    srv_hero_desc: "Laptop repairing, custom PC assembling, data recovery, and 24x7 HD/IP CCTV security installation managed directly by Prop. Sandeep Yadav.",
    abt_badge: "Trusted Tech Brand of Jiyanpur, Azamgarh",
    abt_hero_sub: "Dedicated to serving you with honest technical advice, transparent billing, and modern security solutions.",
    about_title: "About <span>Sandeep Computer World</span>",
    about_p1: "<strong>Sandeep Computer World</strong> is a leading and trusted computer, laptop repairing, and CCTV security service center in Jiyanpur, Azamgarh, founded and managed by <strong>Sandeep Yadav</strong>.",
    about_p2: "Our mission is to provide honest, fast, and durable technical services at fair prices. Whether your laptop needs repair or you want CCTV security for your home and shop, we deliver every job with complete dedication.",
    cnt_badge: "24x7 WhatsApp Support & Shop Visit",
    contact_title: "Get In <span>Touch With Us</span> (Contact Us)",
    contact_sub: "Call directly, message on WhatsApp, or visit our shop via Google Maps for any laptop, computer, or CCTV service booking.",
    login_sub_brand: "Official Staff & Admin Command Portal — Jiyanpur, Azamgarh",
    back_home: "← Back to Main Website (Home)",
    login_title: "Official Login",
    login_desc: "Sign in to access the Billing ERP, Analytics & Admin Panel",
    login_role_lbl: "Select Account",
    login_user_lbl: "Username",
    login_pass_lbl: "Password",
    login_btn: "🔐 Login Securely"
  }
};

// 3. 5 New Distinct Global Themes + Dark Mode + Mini Sidebar
function setGlobalLook(lookName) {
  localStorage.setItem("scw_global_look", lookName);
  applyGlobalLook(lookName);
  alert(`✅ पूरी वेबसाइट, लॉगिन पेज और डैशबोर्ड पर "${lookName.toUpperCase()}" थीम लागू हो गई है!`);
}

function applyGlobalLook(lookName) {
  document.body.classList.remove("look-crimson", "look-cybermint", "look-amber", "look-nordic", "look-amethyst");
  document.body.classList.add("look-" + (lookName || "crimson"));
  document.querySelectorAll(".theme-choice-card").forEach(c => c.classList.remove("active-look"));
  const activeCard = document.getElementById("cardLook_" + (lookName || "crimson"));
  if (activeCard) activeCard.classList.add("active-look");
}

function toggleTheme() {
  const next = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("scw_theme", next);
  applyTheme(next);
}

function applyTheme(theme) {
  const btn = document.getElementById("themeToggleBtn");
  document.body.classList.toggle("dark-theme", theme === "dark");
  if (btn) btn.innerText = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

function toggleLanguage() {
  const next = (localStorage.getItem("scw_lang") || "hi") === "hi" ? "en" : "hi";
  localStorage.setItem("scw_lang", next);
  applyLanguage(next);
}

function applyLanguage(lang) {
  const btn = document.getElementById("langToggleBtn");
  if (btn) btn.innerText = lang === "hi" ? "🌐 English" : "🌐 हिंदी";
  const dict = TRANSLATIONS[lang];
  if (!dict) return;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

function toggleMiniSidebar() {
  const sb = document.getElementById("erpSidebar");
  const btn = document.querySelector(".mini-toggle-btn");
  if (!sb) return;
  sb.classList.toggle("collapsed");
  if (btn) btn.innerText = sb.classList.contains("collapsed") ? "▶" : "◀";
}

// 4. Site Config, Offer Banner, Reviews & Invoice Branding
function getSocialConfig() {
  const saved = localStorage.getItem("scw_social_links");
  return saved ? JSON.parse(saved) : {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    gmapsUrl: "https://maps.google.com/?q=Jiyanpur,Azamgarh,Uttar+Pradesh",
    greviewUrl: "https://maps.google.com/?q=Jiyanpur,Azamgarh,Uttar+Pradesh",
    offerActive: false,
    offerText: "🎉 स्पेशल ऑफर: लैपटॉप सर्विस व SSD अपग्रेड पर भारी छूट! कॉल करें: 7388245758"
  };
}

function getInvoiceBranding() {
  const saved = localStorage.getItem("scw_invoice_branding");
  return saved ? JSON.parse(saved) : {
    shopName: "SANDEEP COMPUTER WORLD",
    tagline: "कंप्यूटर, लैपटॉप रिपेयरिंग व CCTV कैमरा इंस्टॉलेशन सेंटर",
    addressLine: "📍 जीयनपुर, आज़मगढ़ (उ.प्र.)  |  📞 7388245758 (प्रो. संदीप यादव)",
    defaultGstin: "",
    startBillNo: 1001,
    terms: "1. बिका हुआ सामान वापस नहीं होगा।\n2. वारंटी केवल कंपनी की शर्तों के अनुसार ही मान्य होगी।"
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
    const reviews = getPublicReviews();
    revBox.innerHTML = reviews.map(r => `
      <div style="font-size: 0.88rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px dashed var(--border);">
        <p><strong>"${r.title}"</strong> — ${r.body}</p>
        <small style="color: var(--muted);">— ${r.author}</small>
      </div>
    `).join("");
  }
}

function sendWhatsAppMessage(event) {
  if (event) event.preventDefault();
  const name = document.getElementById("waName")?.value || "Customer";
  const service = document.getElementById("waService")?.value || "General Inquiry";
  const msg = document.getElementById("waMsg")?.value || "";
  const text = `नमस्ते संदीप जी (Sandeep Computer World),%0A*नाम:* ${encodeURIComponent(name)}%0A*सर्विस:* ${encodeURIComponent(service)}%0A*संदेश:* ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/${OWNER_WA}?text=${text}`, "_blank");
}

// ==================== 5. USERS, CUSTOM CHECKBOX PERMISSIONS & LOGIN UI ====================
function getSystemUsers() {
  const saved = localStorage.getItem("scw_system_users");
  if (saved) return JSON.parse(saved);
  const defaultUsers = [
    {
      id: "usr_owner_1",
      displayName: "Shop Owner (संदीप यादव)",
      username: "sandeep",
      password: "sandeep123",
      role: "owner",
      perms: { createBill: true, allBills: true, repairs: true, stock: true, due: true, analytics: true }
    },
    {
      id: "usr_admin_1",
      displayName: "Super Admin (Master Control)",
      username: "admin",
      password: "admin123",
      role: "superadmin",
      perms: { createBill: true, allBills: true, repairs: true, stock: true, due: true, analytics: true }
    }
  ];
  localStorage.setItem("scw_system_users", JSON.stringify(defaultUsers));
  return defaultUsers;
}

function initLoginPage() {
  const select = document.getElementById("loginUserSelect");
  if (!select) return;
  const users = getSystemUsers();
  select.innerHTML = users.map(u => `<option value="${u.id}">${u.displayName}</option>`).join("");

  const clockEl = document.getElementById("loginLiveClock");
  if (clockEl) {
    const tick = () => {
      clockEl.innerText = "🕒 " + new Date().toLocaleString("hi-IN", { dateStyle: "medium", timeStyle: "medium" });
    };
    tick();
    setInterval(tick, 1000);
  }
}

function togglePasswordVisibility() {
  const inp = document.getElementById("loginPass");
  if (!inp) return;
  inp.type = inp.type === "password" ? "text" : "password";
}

function checkCapsLock(e) {
  const warn = document.getElementById("capsLockWarning");
  if (!warn || !e.getModifierState) return;
  warn.style.display = e.getModifierState("CapsLock") ? "block" : "none";
}

function handleLogin(event) {
  if (event) event.preventDefault();
  const selectedId = document.getElementById("loginUserSelect").value;
  const userInput = document.getElementById("loginUser").value.trim().toLowerCase();
  const passInput = document.getElementById("loginPass").value.trim();

  const users = getSystemUsers();
  const account = users.find(u => u.id === selectedId);

  if (account && account.username.toLowerCase() === userInput && account.password === passInput) {
    localStorage.setItem("scw_auth_role", account.role);
    localStorage.setItem("scw_auth_user", JSON.stringify(account));

    const logs = getDB("scw_login_logs", []);
    logs.unshift({
      time: new Date().toLocaleString("hi-IN"),
      displayName: account.displayName,
      username: account.username,
      role: account.role
    });
    setDB("scw_login_logs", logs.slice(0, 100));
    window.location.href = "dashboard.html";
  } else {
    const failed = getDB("scw_failed_logins", []);
    failed.unshift({
      time: new Date().toLocaleString("hi-IN"),
      username: userInput || "Unknown",
      status: "Wrong Password / Mismatch"
    });
    setDB("scw_failed_logins", failed.slice(0, 50));
    alert("❌ गलत यूज़रनेम या पासवर्ड! कृपया सही जानकारी डालें।");
  }
}

function logoutUser() {
  localStorage.removeItem("scw_auth_role");
  localStorage.removeItem("scw_auth_user");
  window.location.href = "login.html";
}

// ==================== 6. STORAGE & EXCEL EXPORT ====================
function getDB(key, fallback = []) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : fallback;
}

function setDB(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function exportTableToExcel(filename, headers, rows) {
  if (!rows || rows.length === 0) {
    alert("एक्सपोर्ट करने के लिए कोई डेटा उपलब्ध नहीं है!");
    return;
  }
  const csvContent = [
    headers.join(","),
    ...rows.map(r => r.map(cell => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ==================== 7. DASHBOARD INIT & ROLE-BASED PERMISSION LOCK ====================
function switchTab(tabId, btnEl) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".sidebar-btn").forEach(b => b.classList.remove("active"));
  const panel = document.getElementById(tabId);
  if (panel) panel.classList.add("active");
  if (btnEl) btnEl.classList.add("active");
  document.getElementById("erpSidebar")?.classList.remove("open");

  if (tabId === "tab-overview") refreshOverviewStats();
  if (tabId === "tab-analytics") renderBusinessAnalytics();
  if (tabId === "tab-bills") renderBillsTable();
  if (tabId === "tab-customers") renderCustomersTable();
  if (tabId === "tab-repairs") renderRepairsTable();
  if (tabId === "tab-stock") renderStockTable();
  if (tabId === "tab-amc") renderAmcReminders();
  if (tabId === "tab-due") renderDueTable();
  if (tabId === "tab-superadmin") renderSuperAdminPanel();
}

function openFreshBill() {
  switchTab("tab-create-bill", document.getElementById("navCreateBill"));
  updateNextBillNo();
  document.getElementById("custName").value = "";
  document.getElementById("custPhone").value = "";
  document.getElementById("custAddress").value = "";
  document.getElementById("itemsContainer").innerHTML = "";
  addItemRow("Laptop / Computer Service", 1, 500, "No Warranty");
  updateBillPreview();
}

function openQuickRateModal() {
  const modal = document.getElementById("quickRateModal");
  if (!modal) return;
  modal.style.display = "flex";
  renderQuickRateModal();
}

function renderQuickRateModal() {
  const q = (document.getElementById("quickRateSearch")?.value || "").toLowerCase();
  const stock = getDB("scw_stock", []).filter(s => s.name.toLowerCase().includes(q));
  const tbody = document.getElementById("quickRateModalBody");
  if (!tbody) return;
  tbody.innerHTML = stock.map(s => `
    <tr>
      <td><strong>${s.name}</strong></td>
      <td>₹${Number(s.rate).toFixed(2)}</td>
      <td>${Number(s.qty ?? 10) < 2 ? `<span class="status-pill pill-due">${s.qty ?? 0} Low</span>` : `${s.qty ?? 10} pcs`}</td>
      <td>${s.warranty}</td>
    </tr>
  `).join("");
}

function applyInvoiceBrandingToPreview() {
  const b = getInvoiceBranding();
  if (document.getElementById("invShopTitle")) document.getElementById("invShopTitle").innerText = b.shopName;
  if (document.getElementById("invShopTagline")) document.getElementById("invShopTagline").innerText = b.tagline;
  if (document.getElementById("invShopAddressLine")) document.getElementById("invShopAddressLine").innerText = b.addressLine;
  if (document.getElementById("invTermsContent")) document.getElementById("invTermsContent").innerText = b.terms;
  if (b.defaultGstin && document.getElementById("shopGstin") && !document.getElementById("shopGstin").value) {
    document.getElementById("shopGstin").value = b.defaultGstin;
  }
}

function initDashboard() {
  const wrapper = document.getElementById("erpWrapper");
  if (!wrapper) return;

  const role = localStorage.getItem("scw_auth_role");
  const activeUserRaw = localStorage.getItem("scw_auth_user");
  const activeUser = activeUserRaw ? JSON.parse(activeUserRaw) : null;

  if (!role) {
    window.location.href = "login.html";
    return;
  }

  // Apply Custom Checkbox Role Permissions
  const p = (activeUser && activeUser.perms) ? activeUser.perms : { createBill: true, allBills: true, repairs: true, stock: true, due: true, analytics: true };
  if (role !== "superadmin" && role !== "owner") {
    if (!p.createBill) {
      document.getElementById("navItemCreateBill")?.remove();
      document.getElementById("tqQuickBill")?.remove();
      document.getElementById("ovBtnNewBill")?.remove();
      document.getElementById("dockNewBill")?.remove();
    }
    if (!p.allBills) {
      document.getElementById("navItemAllBills")?.remove();
      document.getElementById("ovRecentBillsCard")?.remove();
      document.getElementById("ovBtnExport")?.remove();
      document.getElementById("dockAllBills")?.remove();
    }
    if (!p.repairs) {
      document.getElementById("navItemRepairs")?.remove();
      document.getElementById("tqWorkshop")?.remove();
    }
    if (!p.stock) {
      document.getElementById("navItemStock")?.remove();
      document.getElementById("tqLowStock")?.remove();
    }
    if (!p.due) {
      document.getElementById("navItemDue")?.remove();
      document.getElementById("cardStatDue")?.remove();
      document.getElementById("ovTopDuesCard")?.remove();
      document.getElementById("dockDue")?.remove();
    }
    if (!p.analytics) {
      document.getElementById("navItemAnalytics")?.remove();
      document.getElementById("cardStatToday")?.remove();
      document.getElementById("cardStatMonth")?.remove();
      document.getElementById("cardStatCashUpi")?.remove();
    }
  }

  if (role === "superadmin") {
    document.getElementById("superAdminNavItem").style.display = "block";
    document.getElementById("roleBadge").innerText = `🛡️ ${activeUser ? activeUser.displayName : "Super Admin"}`;
    renderSuperAdminPanel();
  } else {
    document.getElementById("roleBadge").innerText = `👤 ${activeUser ? activeUser.displayName : "Staff"}`;
  }

  if (getDB("scw_stock", null) === null) {
    setDB("scw_stock", [
      { id: 1, name: "Laptop General Service & Cleaning", rate: 300, qty: 50, warranty: "No Warranty" },
      { id: 2, name: "Windows 10/11 Installation + Software", rate: 400, qty: 50, warranty: "No Warranty" },
      { id: 3, name: "256GB NVMe / SATA SSD Upgrade", rate: 2200, qty: 6, warranty: "3 Years" },
      { id: 4, name: "CCTV 2MP HD Bullet/Dome Camera", rate: 1450, qty: 12, warranty: "2 Years" },
      { id: 5, name: "4 Channel DVR Setup + Installation", rate: 3500, qty: 4, warranty: "2 Years" }
    ]);
  }

  applyInvoiceBrandingToPreview();
  const todayISO = new Date().toISOString().slice(0, 10);
  document.getElementById("billDateInput").value = todayISO;
  updateNextBillNo();
  populateStockDatalist();
  addItemRow("Laptop / Computer Service", 1, 500, "No Warranty");
  refreshOverviewStats();
}

function updateNextBillNo() {
  const bills = getDB("scw_bills", []);
  const branding = getInvoiceBranding();
  const startNo = Number(branding.startBillNo) || 1001;
  document.getElementById("prevBillNo").innerText = "SCW-" + (startNo + bills.length);
}

// ==================== 8. A4 BILLING + AUTO STOCK DEDUCTION ====================
function handleMobileLookup() {
  const rawPhone = document.getElementById("custPhone").value.replace(/\D/g, "");
  const hint = document.getElementById("custLookupHint");
  if (rawPhone.length < 10) {
    if (hint) hint.style.display = "none";
    return;
  }
  const customers = getDB("scw_customers", []);
  const found = customers.find(c => (c.phone || "").replace(/\D/g, "").endsWith(rawPhone.slice(-10)));
  if (found) {
    document.getElementById("custName").value = found.name || "";
    document.getElementById("custAddress").value = found.address || "";
    if (hint) hint.style.display = "block";
    updateBillPreview();
  } else if (hint) {
    hint.style.display = "none";
  }
}

function saveCustomerPermanently(name, phone, address) {
  if (!name) return;
  const customers = getDB("scw_customers", []);
  const cleanPhone = (phone || "").replace(/\D/g, "");
  const existingIdx = customers.findIndex(c => (cleanPhone && (c.phone || "").replace(/\D/g, "") === cleanPhone) || c.name.toLowerCase() === name.toLowerCase());
  const record = { name, phone: phone || "", address: address || "", lastVisit: new Date().toISOString().slice(0, 10) };
  if (existingIdx >= 0) customers[existingIdx] = { ...customers[existingIdx], ...record };
  else customers.push(record);
  setDB("scw_customers", customers);
}

function populateStockDatalist() {
  const stock = getDB("scw_stock", []);
  const dl = document.getElementById("stockSuggestionsDatalist");
  if (!dl) return;
  dl.innerHTML = stock.map(item => `<option value="${item.name}">₹${item.rate} | Stock: ${item.qty ?? 10}</option>`).join("");
}

function handleItemNameInput(inputEl) {
  const val = inputEl.value.trim().toLowerCase();
  if (!val) { updateBillPreview(); return; }
  const stock = getDB("scw_stock", []);
  const matched = stock.find(s => s.name.toLowerCase() === val);
  if (matched) {
    const row = inputEl.closest(".item-row");
    if (row) {
      row.querySelector(".item-rate").value = matched.rate;
      row.querySelector(".item-warranty").value = matched.warranty || "No Warranty";
    }
  }
  updateBillPreview();
}

function syncItemsAndDeductStock(itemsList, isNewBill) {
  const stock = getDB("scw_stock", []);
  let updated = false;
  itemsList.forEach(it => {
    const cleanName = (it.desc || "").trim();
    if (!cleanName || cleanName.startsWith("Item ")) return;
    const idx = stock.findIndex(s => s.name.toLowerCase() === cleanName.toLowerCase());
    if (idx >= 0) {
      if (isNewBill && typeof stock[idx].qty === "number") {
        stock[idx].qty = Math.max(0, stock[idx].qty - (Number(it.qty) || 1));
        updated = true;
      }
    } else {
      stock.push({ id: Date.now() + Math.random(), name: cleanName, rate: Number(it.rate) || 0, qty: 10, warranty: it.warranty || "No Warranty" });
      updated = true;
    }
  });
  if (updated) { setDB("scw_stock", stock); populateStockDatalist(); }
}

function addItemRow(desc = "", qty = 1, rate = 0, warranty = "No Warranty") {
  const container = document.getElementById("itemsContainer");
  const row = document.createElement("div");
  row.className = "item-row";
  row.style.cssText = "display: grid; grid-template-columns: 2.2fr 1.1fr 0.6fr 0.9fr auto; gap: 8px; margin-bottom: 8px;";
  row.innerHTML = `
    <input type="text" list="stockSuggestionsDatalist" class="form-control item-desc" placeholder="सामान / सर्विस का नाम..." value="${desc}" oninput="handleItemNameInput(this)" />
    <input type="text" class="form-control item-warranty" placeholder="Warranty" value="${warranty}" oninput="updateBillPreview()" />
    <input type="number" class="form-control item-qty" placeholder="Qty" value="${qty}" min="1" oninput="updateBillPreview()" />
    <input type="number" class="form-control item-rate" placeholder="Rate ₹" value="${rate}" min="0" oninput="updateBillPreview()" />
    <button type="button" class="btn btn-danger" onclick="this.parentElement.remove(); updateBillPreview();" style="padding: 0.45rem 0.75rem;">✕</button>
  `;
  container.appendChild(row);
  updateBillPreview();
}

function getSelectedTick(name) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
}

function updateBillPreview() {
  document.getElementById("prevCustName").innerText = document.getElementById("custName").value || "______________________";
  document.getElementById("prevCustPhone").innerText = document.getElementById("custPhone").value || "______________";
  document.getElementById("prevCustAddress").innerText = document.getElementById("custAddress").value || "______________________";

  const rawDate = document.getElementById("billDateInput").value;
  if (rawDate) {
    const [y, m, d] = rawDate.split("-");
    document.getElementById("prevDate").innerText = `${d}/${m}/${y}`;
  }

  const payMode = getSelectedTick("payMode");
  const payStatus = getSelectedTick("payStatus");
  document.getElementById("prevPayMode").innerText = payMode;
  document.getElementById("prevPayStatus").innerText = payStatus;
  document.getElementById("partialPaidBox").style.display = payStatus === "Partial (आधा जमा)" ? "block" : "none";

  const rows = document.querySelectorAll(".item-row");
  const tbody = document.getElementById("prevItemsBody");
  tbody.innerHTML = "";
  let subTotal = 0;
  const itemsList = [];

  rows.forEach((row, index) => {
    const desc = row.querySelector(".item-desc").value || "Item " + (index + 1);
    const warranty = row.querySelector(".item-warranty").value || "-";
    const qty = parseFloat(row.querySelector(".item-qty").value) || 0;
    const rate = parseFloat(row.querySelector(".item-rate").value) || 0;
    const amount = qty * rate;
    subTotal += amount;
    itemsList.push({ desc, warranty, qty, rate, amount });
    tbody.innerHTML += `<tr><td>${index + 1}</td><td>${desc}</td><td>${warranty}</td><td>${qty}</td><td>₹ ${rate.toFixed(2)}</td><td>₹ ${amount.toFixed(2)}</td></tr>`;
  });

  const discount = parseFloat(document.getElementById("billDiscount").value) || 0;
  const taxableAmount = Math.max(0, subTotal - discount);

  document.getElementById("prevSubTotal").innerText = subTotal.toFixed(2);
  document.getElementById("prevDiscountRow").style.display = discount > 0 ? "table-row" : "none";
  document.getElementById("prevDiscount").innerText = discount.toFixed(2);

  const isGstApplied = document.getElementById("gstToggle").checked;
  const gstPercent = parseFloat(document.getElementById("gstPercent").value) || 0;
  let gstAmount = 0;

  if (isGstApplied) {
    document.getElementById("gstNumberBox").style.display = "block";
    document.getElementById("prevGstRow").style.display = "table-row";
    document.getElementById("invoiceTypeTitle").innerText = "TAX INVOICE (GST)";
    const gstinVal = document.getElementById("shopGstin").value.trim();
    document.getElementById("printGstinRow").style.display = gstinVal ? "block" : "none";
    document.getElementById("prevGstin").innerText = gstinVal;
    gstAmount = (taxableAmount * gstPercent) / 100;
    document.getElementById("prevGstRate").innerText = gstPercent;
    document.getElementById("prevGstAmount").innerText = gstAmount.toFixed(2);
  } else {
    document.getElementById("gstNumberBox").style.display = "none";
    document.getElementById("prevGstRow").style.display = "none";
    document.getElementById("printGstinRow").style.display = "none";
    document.getElementById("invoiceTypeTitle").innerText = "CASH MEMO / INVOICE";
  }

  const grandTotal = taxableAmount + gstAmount;
  document.getElementById("prevGrandTotal").innerText = grandTotal.toFixed(2);

  let paidAmount = grandTotal;
  let dueAmount = 0;
  if (payStatus === "Unpaid (उधार)") { paidAmount = 0; dueAmount = grandTotal; }
  else if (payStatus === "Partial (आधा जमा)") {
    paidAmount = parseFloat(document.getElementById("paidAmountInput").value) || 0;
    dueAmount = Math.max(0, grandTotal - paidAmount);
  }

  document.getElementById("prevPaidRow").style.display = dueAmount > 0 ? "table-row" : "none";
  document.getElementById("prevDueRow").style.display = dueAmount > 0 ? "table-row" : "none";
  document.getElementById("prevPaidAmount").innerText = paidAmount.toFixed(2);
  document.getElementById("prevDueAmount").innerText = dueAmount.toFixed(2);

  return {
    billNo: document.getElementById("prevBillNo").innerText, date: rawDate,
    custName: document.getElementById("custName").value.trim(), custPhone: document.getElementById("custPhone").value.trim(),
    custAddress: document.getElementById("custAddress").value.trim(), payMode, payStatus, isGstApplied, gstPercent,
    gstin: document.getElementById("shopGstin").value.trim(), items: itemsList, subTotal, discount, gstAmount, grandTotal, paidAmount, dueAmount
  };
}

function persistCurrentBill() {
  const billData = updateBillPreview();
  if (!billData.custName) { alert("कृपया ग्राहक का नाम जरूर लिखें!"); return null; }
  saveCustomerPermanently(billData.custName, billData.custPhone, billData.custAddress);

  const bills = getDB("scw_bills", []);
  const existingIndex = bills.findIndex(b => b.billNo === billData.billNo);
  const isNew = existingIndex < 0;
  syncItemsAndDeductStock(billData.items, isNew);

  if (existingIndex >= 0) bills[existingIndex] = billData;
  else bills.unshift(billData);
  setDB("scw_bills", bills);
  refreshOverviewStats();
  return billData;
}

function saveAndPrintInvoice() {
  const saved = persistCurrentBill();
  if (!saved) return;
  window.print();
  updateNextBillNo();
}

async function createNonBlankPdfBlob(billData) {
  const element = document.getElementById("printableInvoice");
  const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: "#ffffff", scrollX: 0, scrollY: -window.scrollY, windowWidth: element.scrollWidth, windowHeight: element.scrollHeight });
  const imgData = canvas.toDataURL("image/jpeg", 0.98);
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const imgProps = pdf.getImageProperties(imgData);
  pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, (imgProps.height * pdfWidth) / imgProps.width);
  return pdf.output("blob");
}

async function downloadPdfOnly() {
  const billData = persistCurrentBill();
  if (!billData) return;
  const pdfBlob = await createNonBlankPdfBlob(billData);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(pdfBlob);
  link.download = `${billData.billNo}_${billData.custName.replace(/\s+/g, "_")}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  updateNextBillNo();
}

async function sendPdfOnWhatsApp() {
  const billData = persistCurrentBill();
  if (!billData) return;
  const phone = billData.custPhone.replace(/\D/g, "");
  if (phone.length < 10) { alert("कृपया ग्राहक का 10 अंकों का सही मोबाइल नंबर डालें!"); return; }

  const pdfBlob = await createNonBlankPdfBlob(billData);
  const filename = `${billData.billNo}_${billData.custName.replace(/\s+/g, "_")}.pdf`;
  const pdfFile = new File([pdfBlob], filename, { type: "application/pdf" });

  if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
    await navigator.share({ files: [pdfFile], title: `Invoice ${billData.billNo}`, text: `Sandeep Computer World - Bill ${billData.billNo}` });
    updateNextBillNo();
    return;
  }

  const dlLink = document.createElement("a");
  dlLink.href = URL.createObjectURL(pdfBlob);
  dlLink.download = filename;
  document.body.appendChild(dlLink);
  dlLink.click();
  document.body.removeChild(dlLink);

  const waNumber = phone.length === 10 ? "91" + phone : phone;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(`नमस्ते *${billData.custName}* जी, SANDEEP COMPUTER WORLD से आपका A4 PDF बिल (${billData.billNo}) नीचे संलग्न किया जा रहा है।`)}`, "_blank");
  updateNextBillNo();
}

function sendTextDetailsOnWhatsApp() {
  const billData = persistCurrentBill();
  if (!billData) return;
  const phone = billData.custPhone.replace(/\D/g, "");
  if (phone.length < 10) { alert("कृपया ग्राहक का 10 अंकों का सही मोबाइल नंबर डालें!"); return; }

  const itemsText = billData.items.map((it, i) => `${i + 1}. ${it.desc} (${it.qty} x ₹${it.rate}) = ₹${it.amount.toFixed(2)}`).join("\n");
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD*\n📍 जीयनपुर, आज़मगढ़ | 📞 7388245758\n--------------------------\n🧾 *Bill No:* ${billData.billNo}\n📅 *Date:* ${billData.date}\n👤 *Customer:* ${billData.custName}\n--------------------------\n*विवरण:*\n${itemsText}\n--------------------------\n💰 *Grand Total:* ₹${billData.grandTotal.toFixed(2)}\n💳 *Payment:* ${billData.payMode} (${billData.payStatus})\n--------------------------\nधन्यवाद! प्रो. संदीप यादव`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  updateNextBillNo();
}

// ==================== 9. FULL BI ANALYTICS + EXPENSE & NET PROFIT STUDIO ====================
function addShopExpense(e) {
  e.preventDefault();
  const exps = getDB("scw_expenses", []);
  exps.unshift({
    id: Date.now(),
    date: new Date().toISOString().slice(0, 10),
    title: document.getElementById("expTitle").value.trim(),
    cat: document.getElementById("expCat").value,
    amount: parseFloat(document.getElementById("expAmount").value) || 0
  });
  setDB("scw_expenses", exps);
  e.target.reset();
  renderBusinessAnalytics();
}

function deleteShopExpense(id) {
  setDB("scw_expenses", getDB("scw_expenses", []).filter(x => x.id !== id));
  renderBusinessAnalytics();
}

function renderBusinessAnalytics() {
  const allBills = getDB("scw_bills", []);
  const allExps = getDB("scw_expenses", []);
  const range = document.getElementById("anaRangeFilter")?.value || "ALL";
  const today = new Date().toISOString().slice(0, 10);
  const thisMonth = today.slice(0, 7);

  const filterByRange = (arr) => {
    if (range === "MONTH") return arr.filter(x => (x.date || "").startsWith(thisMonth));
    if (range === "7DAYS") {
      const d7 = new Date(); d7.setDate(d7.getDate() - 7);
      const iso7 = d7.toISOString().slice(0, 10);
      return arr.filter(x => (x.date || "") >= iso7);
    }
    return arr;
  };

  const bills = filterByRange(allBills);
  const exps = filterByRange(allExps);

  const totalRev = bills.reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const totalExp = exps.reduce((s, x) => s + Number(x.amount || 0), 0);
  const netProfit = totalRev - totalExp;
  const totalPaid = bills.reduce((s, b) => s + Number(b.paidAmount || 0), 0);
  const avgBill = bills.length ? totalRev / bills.length : 0;
  const collectionRate = totalRev > 0 ? Math.round((totalPaid / totalRev) * 100) : 100;

  const prevDate = new Date(); prevDate.setMonth(prevDate.getMonth() - 1);
  const lastMonth = prevDate.toISOString().slice(0, 7);
  const thisMRev = allBills.filter(b => (b.date || "").startsWith(thisMonth)).reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const lastMRev = allBills.filter(b => (b.date || "").startsWith(lastMonth)).reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const growthPct = lastMRev > 0 ? Math.round(((thisMRev - lastMRev) / lastMRev) * 100) : (thisMRev > 0 ? 100 : 0);

  if (document.getElementById("anaTotalRev")) document.getElementById("anaTotalRev").innerText = "₹" + totalRev.toFixed(2);
  if (document.getElementById("anaMonthlyGrowthText")) document.getElementById("anaMonthlyGrowthText").innerText = `${growthPct >= 0 ? "📈 +" : "📉 "}${growthPct}% vs Last Month`;
  if (document.getElementById("anaTotalExpense")) document.getElementById("anaTotalExpense").innerText = "₹" + totalExp.toFixed(2);
  if (document.getElementById("anaNetProfit")) {
    const npEl = document.getElementById("anaNetProfit");
    npEl.innerText = "₹" + netProfit.toFixed(2);
    npEl.style.color = netProfit >= 0 ? "#16a34a" : "#dc2626";
  }
  if (document.getElementById("anaCollectionRate")) document.getElementById("anaCollectionRate").innerText = collectionRate + "%";
  if (document.getElementById("anaAvgBill")) document.getElementById("anaAvgBill").innerText = "Avg Bill: ₹" + avgBill.toFixed(0);

  const profitBox = document.getElementById("anaProfitBarChart");
  if (profitBox) {
    const maxVal = Math.max(totalRev, totalExp, Math.abs(netProfit), 1);
    const bars = [
      { label: "💵 कुल बिक्री (Gross Sales)", val: totalRev, color: "#2563eb" },
      { label: "📤 कुल खर्च (Total Expenses)", val: totalExp, color: "#dc2626" },
      { label: "🏆 शुद्ध मुनाफा (Net Profit)", val: Math.max(0, netProfit), color: "#16a34a" }
    ];
    profitBox.innerHTML = bars.map(b => `
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;font-size:0.88rem;margin-bottom:4px;"><strong>${b.label}</strong><span>₹${b.val.toFixed(2)}</span></div>
        <div style="background:rgba(148,163,184,0.2);height:14px;border-radius:8px;overflow:hidden;"><div style="width:${Math.round((b.val / maxVal) * 100)}%;background:${b.color};height:100%;"></div></div>
      </div>
    `).join("");
  }

  const catBox = document.getElementById("anaCategoryChart");
  if (catBox) {
    let cctv = 0, repair = 0, hardware = 0;
    bills.forEach(b => (b.items || []).forEach(it => {
      const d = (it.desc || "").toLowerCase();
      const amt = Number(it.amount || 0);
      if (d.includes("cctv") || d.includes("dvr") || d.includes("camera")) cctv += amt;
      else if (d.includes("repair") || d.includes("service") || d.includes("windows")) repair += amt;
      else hardware += amt;
    }));
    const base = Math.max(cctv + repair + hardware, 1);
    const cats = [
      { name: "📹 CCTV & Security", val: cctv, color: "#f59e0b" },
      { name: "🔧 Laptop / PC Repair", val: repair, color: "#0891b2" },
      { name: "💾 Hardware / SSD / Parts", val: hardware, color: "#7c3aed" }
    ];
    catBox.innerHTML = cats.map(c => {
      const pct = (cctv + repair + hardware) > 0 ? Math.round((c.val / base) * 100) : 0;
      return `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;font-size:0.88rem;margin-bottom:4px;"><strong>${c.name}</strong><span>₹${c.val.toFixed(2)} (${pct}%)</span></div><div style="background:rgba(148,163,184,0.2);height:14px;border-radius:8px;overflow:hidden;"><div style="width:${pct}%;background:${c.color};height:100%;"></div></div></div>`;
    }).join("");
  }

  const weekBox = document.getElementById("anaWeeklyPeakChart");
  if (weekBox) {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const sums = [0, 0, 0, 0, 0, 0, 0];
    bills.forEach(b => {
      if (b.date) {
        const dow = new Date(b.date).getDay();
        if (!isNaN(dow)) sums[dow] += Number(b.grandTotal || 0);
      }
    });
    const maxD = Math.max(...sums, 1);
    weekBox.innerHTML = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end;height:145px;padding-top:10px;">
      ${dayNames.map((dn, i) => {
        const h = Math.max(8, Math.round((sums[i] / maxD) * 110));
        return `<div style="text-align:center;">
          <small style="font-size:0.7rem;display:block;margin-bottom:3px;">₹${Math.round(sums[i])}</small>
          <div style="height:${h}px;background:var(--primary);border-radius:6px 6px 0 0;margin:0 auto;width:75%;"></div>
          <strong style="font-size:0.78rem;">${dn}</strong>
        </div>`;
      }).join("")}
    </div>`;
  }

  const agingBox = document.getElementById("anaDueAgingChart");
  if (agingBox) {
    let d0_7 = 0, d8_30 = 0, d30plus = 0;
    const nowMs = Date.now();
    allBills.filter(b => Number(b.dueAmount) > 0).forEach(b => {
      const diffDays = Math.floor((nowMs - new Date(b.date).getTime()) / (1000 * 60 * 60 * 24));
      const due = Number(b.dueAmount || 0);
      if (diffDays <= 7) d0_7 += due;
      else if (diffDays <= 30) d8_30 += due;
      else d30plus += due;
    });
    const maxA = Math.max(d0_7 + d8_30 + d30plus, 1);
    const ag = [
      { label: "🟢 0–7 दिन का नया उधार", val: d0_7, color: "#16a34a" },
      { label: "🟡 8–30 दिन पुराना उधार", val: d8_30, color: "#eab308" },
      { label: "🔴 30+ दिन से अटका उधार", val: d30plus, color: "#dc2626" }
    ];
    agingBox.innerHTML = ag.map(a => `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;font-size:0.88rem;margin-bottom:4px;"><strong>${a.label}</strong><span>₹${a.val.toFixed(2)}</span></div><div style="background:rgba(148,163,184,0.2);height:13px;border-radius:8px;overflow:hidden;"><div style="width:${Math.round((a.val / maxA) * 100)}%;background:${a.color};height:100%;"></div></div></div>`).join("");
  }

  const payBox = document.getElementById("anaPayModeChart");
  if (payBox) {
    const cashSum = bills.filter(b => b.payMode === "Cash").reduce((s, b) => s + Number(b.grandTotal || 0), 0);
    const upiSum = bills.filter(b => (b.payMode || "").includes("UPI")).reduce((s, b) => s + Number(b.grandTotal || 0), 0);
    const bankSum = bills.filter(b => (b.payMode || "").includes("Bank")).reduce((s, b) => s + Number(b.grandTotal || 0), 0);
    const base = Math.max(totalRev, 1);
    const modes = [{ name: "💵 Cash", val: cashSum, color: "#16a34a" }, { name: "📱 UPI", val: upiSum, color: "#0891b2" }, { name: "🏦 Bank/Card", val: bankSum, color: "#eab308" }];
    payBox.innerHTML = modes.map(m => {
      const pct = totalRev > 0 ? Math.round((m.val / base) * 100) : 0;
      return `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;font-size:0.88rem;"><strong>${m.name}</strong><span>₹${m.val.toFixed(2)} (${pct}%)</span></div><div style="background:rgba(148,163,184,0.2);height:13px;border-radius:6px;overflow:hidden;"><div style="width:${pct}%;background:${m.color};height:100%;"></div></div></div>`;
    }).join("");
  }

  const expBody = document.getElementById("expensesListBody");
  if (expBody) {
    expBody.innerHTML = exps.length ? exps.map(x => `
      <tr>
        <td>${x.date}</td>
        <td><strong>${x.title}</strong></td>
        <td><small>${x.cat}</small></td>
        <td style="color:#dc2626; font-weight:700;">₹${Number(x.amount).toFixed(2)}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteShopExpense(${x.id})">✕</button></td>
      </tr>
    `).join("") : `<tr><td colspan="5" style="text-align:center;">कोई खर्च दर्ज नहीं है।</td></tr>`;
  }
}

function exportAnalyticsReport() {
  const bills = getDB("scw_bills", []);
  exportTableToExcel("SCW_BI_Analytics", ["Date", "Bill No", "Customer", "Payment", "Status", "Total", "Paid", "Due"], bills.map(b => [b.date, b.billNo, b.custName, b.payMode, b.payStatus, b.grandTotal, b.paidAmount, b.dueAmount]));
}

// ==================== 10. AMC / 6-MONTH & 1-YEAR SERVICE REMINDERS ====================
function getEligibleAmcReminders() {
  const bills = getDB("scw_bills", []);
  const nowMs = Date.now();
  return bills.map(b => {
    const days = Math.floor((nowMs - new Date(b.date).getTime()) / (1000 * 60 * 60 * 24));
    return { ...b, daysPassed: isNaN(days) ? 0 : days };
  }).filter(b => b.daysPassed >= 170);
}

function renderAmcReminders() {
  const list = getEligibleAmcReminders();
  const tbody = document.getElementById("amcRemindersBody");
  if (!tbody) return;
  tbody.innerHTML = list.length ? list.map(b => `
    <tr>
      <td><strong>${b.billNo}</strong><br><small>${b.date}</small></td>
      <td><strong>${b.custName}</strong><br><small>${b.custPhone || "-"}</small></td>
      <td><small>${(b.items || []).map(i => i.desc).join(", ")}</small></td>
      <td><span class="status-pill pill-due">${b.daysPassed} Days Ago</span></td>
      <td><button class="btn btn-whatsapp btn-sm" onclick="sendAmcWhatsApp('${b.billNo}')">📲 Send Service Reminder</button></td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center;">अभी 6 महीने या 1 साल पुराना कोई सर्विस फॉलो-अप पेंडिंग नहीं है।</td></tr>`;
}

function sendAmcWhatsApp(billNo) {
  const b = getDB("scw_bills", []).find(x => x.billNo === billNo);
  if (!b) return;
  const phone = (b.custPhone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ ग्राहक का 10 अंकों का मोबाइल नंबर उपलब्ध नहीं है!"); return; }
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD* (जीयनपुर, आज़मगढ़)\n\nनमस्ते *${b.custName}* जी,\nआपके लैपटॉप / CCTV सिस्टम की नियमित सर्विस (AMC Checkup) का समय हो गया है ताकि आपकी मशीन व कैमरे बिना रुकावट बेहतरीन काम करते रहें।\n\nसर्विस बुक करने के लिए कॉल या मैसेज करें: *7388245758*\nधन्यवाद! - *प्रो. संदीप यादव*`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ==================== 11. SUPER ADMIN MASTER PANEL FUNCTIONS ====================
function renderSuperAdminPanel() {
  const socials = getSocialConfig();
  if (document.getElementById("adminOfferActive")) document.getElementById("adminOfferActive").checked = !!socials.offerActive;
  if (document.getElementById("adminOfferText")) document.getElementById("adminOfferText").value = socials.offerText || "";
  if (document.getElementById("adminGmapsUrl")) document.getElementById("adminGmapsUrl").value = socials.gmapsUrl || "";
  if (document.getElementById("adminGreviewUrl")) document.getElementById("adminGreviewUrl").value = socials.greviewUrl || "";
  if (document.getElementById("adminFbUrl")) document.getElementById("adminFbUrl").value = socials.facebook || "";
  if (document.getElementById("adminIgUrl")) document.getElementById("adminIgUrl").value = socials.instagram || "";

  const br = getInvoiceBranding();
  if (document.getElementById("brandShopName")) document.getElementById("brandShopName").value = br.shopName;
  if (document.getElementById("brandStartBillNo")) document.getElementById("brandStartBillNo").value = br.startBillNo;
  if (document.getElementById("brandTagline")) document.getElementById("brandTagline").value = br.tagline;
  if (document.getElementById("brandAddressLine")) document.getElementById("brandAddressLine").value = br.addressLine;
  if (document.getElementById("adminDefaultGstin")) document.getElementById("adminDefaultGstin").value = br.defaultGstin || "";
  if (document.getElementById("brandTerms")) document.getElementById("brandTerms").value = br.terms;

  renderSuperAdminUsers();
  renderAdminReviewsList();
  renderFailedLoginsTable();
}

function saveSocialLinks(e) {
  e.preventDefault();
  localStorage.setItem("scw_social_links", JSON.stringify({
    offerActive: document.getElementById("adminOfferActive").checked,
    offerText: document.getElementById("adminOfferText").value.trim(),
    gmapsUrl: document.getElementById("adminGmapsUrl").value.trim(),
    greviewUrl: document.getElementById("adminGreviewUrl").value.trim(),
    facebook: document.getElementById("adminFbUrl").value.trim(),
    instagram: document.getElementById("adminIgUrl").value.trim()
  }));
  alert("✅ Live Offer Banner, Google Maps और सोशल लिंक अपडेट हो गए हैं!");
}

function saveInvoiceBranding(e) {
  e.preventDefault();
  localStorage.setItem("scw_invoice_branding", JSON.stringify({
    shopName: document.getElementById("brandShopName").value.trim(),
    startBillNo: parseInt(document.getElementById("brandStartBillNo").value, 10) || 1001,
    tagline: document.getElementById("brandTagline").value.trim(),
    addressLine: document.getElementById("brandAddressLine").value.trim(),
    defaultGstin: document.getElementById("adminDefaultGstin").value.trim(),
    terms: document.getElementById("brandTerms").value.trim()
  }));
  applyInvoiceBrandingToPreview();
  updateNextBillNo();
  alert("✅ A4 Invoice ब्रांडिंग, बिल नंबर और नियम-शर्तें अपडेट हो गई हैं!");
}

function addPublicReview(e) {
  e.preventDefault();
  const reviews = getPublicReviews();
  reviews.unshift({
    id: Date.now(),
    author: document.getElementById("revAuthor").value.trim(),
    title: document.getElementById("revTitle").value.trim(),
    body: document.getElementById("revBody").value.trim()
  });
  localStorage.setItem("scw_public_reviews", JSON.stringify(reviews));
  e.target.reset();
  renderAdminReviewsList();
  alert("✅ नया ग्राहक रिव्यू वेबसाइट पर जोड़ दिया गया है!");
}

function deletePublicReview(id) {
  localStorage.setItem("scw_public_reviews", JSON.stringify(getPublicReviews().filter(r => r.id !== id)));
  renderAdminReviewsList();
}

function renderAdminReviewsList() {
  const box = document.getElementById("adminReviewsList");
  if (!box) return;
  box.innerHTML = getPublicReviews().map(r => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:6px; border-bottom:1px solid var(--border);">
      <div><strong>${r.title}</strong> (${r.author})</div>
      <button class="btn btn-danger btn-sm" onclick="deletePublicReview(${r.id})">✕</button>
    </div>
  `).join("");
}

function createNewUserAccount(e) {
  e.preventDefault();
  const displayName = document.getElementById("newDispName").value.trim();
  const username = document.getElementById("newUsername").value.trim().toLowerCase();
  const password = document.getElementById("newPassword").value.trim();
  const role = document.getElementById("newUserRole").value;
  const perms = {
    createBill: document.getElementById("permCreateBill").checked,
    allBills: document.getElementById("permAllBills").checked,
    repairs: document.getElementById("permRepairs").checked,
    stock: document.getElementById("permStock").checked,
    due: document.getElementById("permDue").checked,
    analytics: document.getElementById("permAnalytics").checked
  };

  const users = getSystemUsers();
  if (users.some(u => u.username.toLowerCase() === username)) { alert("⚠️ यह Username पहले से मौजूद है!"); return; }
  users.push({ id: "usr_" + Date.now(), displayName, username, password, role, perms });
  localStorage.setItem("scw_system_users", JSON.stringify(users));
  e.target.reset();
  renderSuperAdminUsers();
  alert(`✅ नया यूज़र "${displayName}" कस्टम परमिशन के साथ बना दिया गया है!`);
}

function resetUserPassword(id) {
  const newPass = prompt("इस यूज़र के लिए नया पासवर्ड लिखें:");
  if (!newPass || newPass.trim() === "") return;
  const users = getSystemUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx >= 0) {
    users[idx].password = newPass.trim();
    localStorage.setItem("scw_system_users", JSON.stringify(users));
    renderSuperAdminUsers();
    alert("✅ पासवर्ड सफलतापूर्वक बदल दिया गया है!");
  }
}

function deleteSystemUser(id) {
  let users = getSystemUsers();
  if (users.length <= 1) { alert("⚠️ कम से कम एक एडमिन अकाउंट होना अनिवार्य है!"); return; }
  if (!confirm("क्या आप इस यूज़र को हटाना चाहते हैं?")) return;
  localStorage.setItem("scw_system_users", JSON.stringify(users.filter(u => u.id !== id)));
  renderSuperAdminUsers();
}

function renderSuperAdminUsers() {
  const tbody = document.getElementById("superAdminUsersBody");
  if (!tbody) return;
  tbody.innerHTML = getSystemUsers().map((u, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${u.displayName}</strong></td>
      <td><code>${u.username}</code></td>
      <td><code>${u.password}</code></td>
      <td><span class="status-pill ${u.role === "superadmin" ? "pill-due" : "pill-paid"}">${u.role}</span></td>
      <td style="display:flex; gap:5px;">
        <button class="btn btn-accent btn-sm" onclick="resetUserPassword('${u.id}')">🔑 Reset Pass</button>
        <button class="btn btn-danger btn-sm" onclick="deleteSystemUser('${u.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderFailedLoginsTable() {
  const tbody = document.getElementById("failedLoginsBody");
  if (!tbody) return;
  const failed = getDB("scw_failed_logins", []);
  tbody.innerHTML = failed.length ? failed.map(f => `<tr><td><small>${f.time}</small></td><td><code>${f.username}</code></td><td><span class="status-pill pill-due">${f.status}</span></td></tr>`).join("") : `<tr><td colspan="3" style="text-align:center;">कोई असफल लॉगिन प्रयास नहीं।</td></tr>`;
}

function cleanupDatabase(type) {
  if (!confirm("⚠️ चेतावनी: क्या आप वाकई यह डेटा स्थायी रूप से हटाना चाहते हैं?")) return;
  if (type === "bills") { localStorage.removeItem("scw_bills"); refreshOverviewStats(); updateNextBillNo(); alert("✅ सभी बिल साफ़ कर दिए गए हैं।"); }
  else if (type === "expenses") { localStorage.removeItem("scw_expenses"); renderBusinessAnalytics(); alert("✅ सभी खर्च साफ़ कर दिए गए हैं।"); }
  else if (type === "logs") { localStorage.removeItem("scw_login_logs"); localStorage.removeItem("scw_failed_logins"); renderFailedLoginsTable(); alert("✅ सभी सिक्योरिटी लॉग्स साफ़ कर दिए गए हैं।"); }
}

function exportFullSystemBackup() {
  const backup = {
    exportedAt: new Date().toISOString(),
    look: localStorage.getItem("scw_global_look") || "crimson",
    users: getSystemUsers(),
    bills: getDB("scw_bills", []),
    expenses: getDB("scw_expenses", []),
    customers: getDB("scw_customers", []),
    repairs: getDB("scw_repairs", []),
    stock: getDB("scw_stock", []),
    socials: getSocialConfig(),
    branding: getInvoiceBranding(),
    reviews: getPublicReviews()
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `SCW_Master_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
}

function restoreSystemBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.users) localStorage.setItem("scw_system_users", JSON.stringify(data.users));
      if (data.bills) setDB("scw_bills", data.bills);
      if (data.expenses) setDB("scw_expenses", data.expenses);
      if (data.customers) setDB("scw_customers", data.customers);
      if (data.repairs) setDB("scw_repairs", data.repairs);
      if (data.stock) setDB("scw_stock", data.stock);
      if (data.socials) localStorage.setItem("scw_social_links", JSON.stringify(data.socials));
      if (data.branding) localStorage.setItem("scw_invoice_branding", JSON.stringify(data.branding));
      if (data.reviews) localStorage.setItem("scw_public_reviews", JSON.stringify(data.reviews));
      alert("✅ पूरा बैकअप सफलतापूर्वक रिकवर हो गया है! पेज रीलोड हो रहा है...");
      location.reload();
    } catch (err) {
      alert("❌ अमान्य बैकअप फाइल!");
    }
  };
  reader.readAsText(file);
}

// ==================== 12. BILLS, CUSTOMERS, REPAIRS, STOCK & DUE TABLES ====================
function setBillDatePreset(preset) {
  const fromEl = document.getElementById("filterFromDate");
  const toEl = document.getElementById("filterToDate");
  const today = new Date().toISOString().slice(0, 10);
  if (preset === "today") { fromEl.value = today; toEl.value = today; }
  else if (preset === "month") { fromEl.value = today.slice(0, 7) + "-01"; toEl.value = today; }
  else { fromEl.value = ""; toEl.value = ""; }
  renderBillsTable();
}

function renderBillsTable() {
  const bills = getDB("scw_bills", []);
  const search = (document.getElementById("billSearchInput")?.value || "").toLowerCase();
  const statusFilter = document.getElementById("filterStatusSelect")?.value || "ALL";
  const fromDate = document.getElementById("filterFromDate")?.value || "";
  const toDate = document.getElementById("filterToDate")?.value || "";

  const filtered = bills.filter(b => {
    const matchText = b.custName.toLowerCase().includes(search) || b.billNo.toLowerCase().includes(search) || (b.custPhone || "").includes(search);
    const matchFrom = !fromDate || b.date >= fromDate;
    const matchTo = !toDate || b.date <= toDate;
    const isDue = Number(b.dueAmount || 0) > 0;
    const matchStatus = statusFilter === "ALL" || (statusFilter === "DUE" && isDue) || (statusFilter === "PAID" && !isDue);
    return matchText && matchFrom && matchTo && matchStatus;
  });

  const tbody = document.getElementById("allBillsBody");
  if (!tbody) return;
  tbody.innerHTML = filtered.length ? filtered.map(b => `
    <tr>
      <td><strong>${b.billNo}</strong></td><td>${b.date}</td>
      <td><strong>${b.custName}</strong><br><small>${b.custPhone || "-"}</small></td>
      <td><small>${(b.items || []).map(i => i.desc).join(", ") || "-"}</small></td>
      <td>${b.payMode}</td><td><strong>₹${Number(b.grandTotal).toFixed(2)}</strong></td>
      <td>${Number(b.dueAmount) > 0 ? `<span class="status-pill pill-due">Due: ₹${Number(b.dueAmount).toFixed(2)}</span>` : `<span class="status-pill pill-paid">Paid</span>`}</td>
      <td style="display:flex; gap:5px; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="loadBillForReprint('${b.billNo}')">🖨️ View</button>
        ${Number(b.dueAmount) > 0 ? `<button class="btn btn-whatsapp btn-sm" onclick="sendDueWhatsAppReminder('${b.billNo}')">📲 Reminder</button>` : ""}
      </td>
    </tr>
  `).join("") : `<tr><td colspan="8" style="text-align:center;">कोई बिल नहीं मिला।</td></tr>`;
}

function loadBillForReprint(billNo) {
  const b = getDB("scw_bills", []).find(item => item.billNo === billNo);
  if (!b) return;
  switchTab("tab-create-bill", document.getElementById("navCreateBill"));
  document.getElementById("prevBillNo").innerText = b.billNo;
  document.getElementById("billDateInput").value = b.date;
  document.getElementById("custName").value = b.custName;
  document.getElementById("custPhone").value = b.custPhone;
  document.getElementById("custAddress").value = b.custAddress;
  document.getElementById("billDiscount").value = b.discount || 0;
  document.getElementById("gstToggle").checked = !!b.isGstApplied;
  document.getElementById("gstPercent").value = b.gstPercent || 18;
  document.getElementById("shopGstin").value = b.gstin || "";
  document.querySelectorAll(`input[name="payMode"]`).forEach(r => { r.checked = (r.value === b.payMode); });
  document.querySelectorAll(`input[name="payStatus"]`).forEach(r => { r.checked = (r.value === b.payStatus); });
  document.getElementById("paidAmountInput").value = b.paidAmount || 0;
  const container = document.getElementById("itemsContainer");
  container.innerHTML = "";
  (b.items || []).forEach(it => addItemRow(it.desc, it.qty, it.rate, it.warranty || "No Warranty"));
  updateBillPreview();
}

function exportBillsExcel() {
  const bills = getDB("scw_bills", []);
  exportTableToExcel("SCW_Bills", ["Bill No", "Date", "Customer", "Mobile", "Address", "Payment", "Status", "SubTotal", "Discount", "GST", "Grand Total", "Paid", "Due"], bills.map(b => [b.billNo, b.date, b.custName, b.custPhone, b.custAddress, b.payMode, b.payStatus, b.subTotal, b.discount, b.gstAmount, b.grandTotal, b.paidAmount, b.dueAmount]));
}

function renderCustomersTable() {
  const customers = getDB("scw_customers", []);
  const q = (document.getElementById("custSearchInput")?.value || "").toLowerCase();
  const filtered = customers.filter(c => c.name.toLowerCase().includes(q) || (c.phone || "").includes(q));
  const tbody = document.getElementById("savedCustomersBody");
  if (tbody) tbody.innerHTML = filtered.length ? filtered.map((c, idx) => `<tr><td>${idx + 1}</td><td><strong>${c.name}</strong></td><td>${c.phone || "-"}</td><td>${c.address || "-"}</td><td>${c.lastVisit || "-"}</td><td><button class="btn btn-primary btn-sm" onclick="startBillForCustomer('${c.name}', '${c.phone}', '${c.address}')">🧾 नया बिल</button></td></tr>`).join("") : `<tr><td colspan="6" style="text-align:center;">कोई ग्राहक सेव नहीं है।</td></tr>`;
}

function startBillForCustomer(name, phone, address) {
  switchTab("tab-create-bill", document.getElementById("navCreateBill"));
  updateNextBillNo();
  document.getElementById("custName").value = name;
  document.getElementById("custPhone").value = phone;
  document.getElementById("custAddress").value = address;
  updateBillPreview();
}

function exportCustomersExcel() {
  exportTableToExcel("Saved_Customers", ["Name", "Mobile", "Address", "Last Visit"], getDB("scw_customers", []).map(c => [c.name, c.phone, c.address, c.lastVisit]));
}

function addRepairJob(e) {
  e.preventDefault();
  const jobs = getDB("scw_repairs", []);
  jobs.unshift({ jobId: "JOB-" + (101 + jobs.length), date: new Date().toISOString().slice(0, 10), custName: document.getElementById("repCustName").value.trim(), custPhone: document.getElementById("repCustPhone").value.trim(), device: document.getElementById("repDevice").value.trim(), issue: document.getElementById("repIssue").value.trim(), estCost: parseFloat(document.getElementById("repCost").value) || 0, status: "Pending" });
  setDB("scw_repairs", jobs);
  saveCustomerPermanently(document.getElementById("repCustName").value.trim(), document.getElementById("repCustPhone").value.trim(), "");
  e.target.reset();
  renderRepairsTable();
  refreshOverviewStats();
}

function updateRepairStatus(idx, newStatus) {
  const jobs = getDB("scw_repairs", []);
  if (jobs[idx]) { jobs[idx].status = newStatus; setDB("scw_repairs", jobs); renderRepairsTable(); refreshOverviewStats(); }
}

function convertRepairToBill(idx) {
  const j = getDB("scw_repairs", [])[idx];
  if (!j) return;
  switchTab("tab-create-bill", document.getElementById("navCreateBill"));
  updateNextBillNo();
  document.getElementById("custName").value = j.custName;
  document.getElementById("custPhone").value = j.custPhone;
  document.getElementById("itemsContainer").innerHTML = "";
  addItemRow(`${j.device} Repair (${j.issue})`, 1, j.estCost, "No Warranty");
  updateBillPreview();
}

function renderRepairsTable() {
  const jobs = getDB("scw_repairs", []);
  const tbody = document.getElementById("repairsBody");
  if (tbody) tbody.innerHTML = jobs.length ? jobs.map((j, idx) => `<tr><td><strong>${j.jobId}</strong><br><small>${j.date}</small></td><td>${j.custName}<br><small>${j.custPhone}</small></td><td>${j.device}<br><small>${j.issue}</small></td><td>₹${j.estCost}</td><td><select class="form-control" style="padding:4px;" onchange="updateRepairStatus(${idx}, this.value)"><option value="Pending" ${j.status === "Pending" ? "selected" : ""}>Pending</option><option value="Ready" ${j.status === "Ready" ? "selected" : ""}>Ready</option><option value="Delivered" ${j.status === "Delivered" ? "selected" : ""}>Delivered</option></select></td><td><button class="btn btn-primary btn-sm" onclick="convertRepairToBill(${idx})">🧾 Bill</button></td></tr>`).join("") : `<tr><td colspan="6" style="text-align:center;">कोई एंट्री नहीं।</td></tr>`;
}

function exportRepairsExcel() {
  exportTableToExcel("Repairing_Jobs", ["Job ID", "Date", "Customer", "Mobile", "Device", "Issue", "Est Cost", "Status"], getDB("scw_repairs", []).map(j => [j.jobId, j.date, j.custName, j.custPhone, j.device, j.issue, j.estCost, j.status]));
}

function saveStockItem(e) {
  e.preventDefault();
  const stock = getDB("scw_stock", []);
  const editIdx = parseInt(document.getElementById("stkEditIndex").value, 10);
  const itemObj = {
    id: editIdx >= 0 && stock[editIdx] ? stock[editIdx].id : Date.now(),
    name: document.getElementById("stkName").value.trim(),
    rate: parseFloat(document.getElementById("stkRate").value) || 0,
    qty: parseInt(document.getElementById("stkQty").value, 10) || 0,
    warranty: document.getElementById("stkWarranty").value.trim() || "No Warranty"
  };
  if (editIdx >= 0 && stock[editIdx]) stock[editIdx] = itemObj;
  else stock.push(itemObj);
  setDB("scw_stock", stock);
  cancelStockEdit();
  renderStockTable();
  populateStockDatalist();
  refreshOverviewStats();
}

function editStockItem(idx) {
  const item = getDB("scw_stock", [])[idx];
  if (!item) return;
  document.getElementById("stkEditIndex").value = idx;
  document.getElementById("stkName").value = item.name;
  document.getElementById("stkRate").value = item.rate;
  document.getElementById("stkQty").value = item.qty ?? 10;
  document.getElementById("stkWarranty").value = item.warranty;
  document.getElementById("stkSubmitBtn").innerText = "💾 Update";
  document.getElementById("stkCancelEditBtn").style.display = "inline-flex";
}

function cancelStockEdit() {
  document.getElementById("stkEditIndex").value = "-1";
  document.getElementById("stockForm")?.reset();
  if (document.getElementById("stkQty")) document.getElementById("stkQty").value = 10;
  if (document.getElementById("stkSubmitBtn")) document.getElementById("stkSubmitBtn").innerText = "+ जोड़ें";
  if (document.getElementById("stkCancelEditBtn")) document.getElementById("stkCancelEditBtn").style.display = "none";
}

function deleteStockItem(idx) {
  if (!confirm("क्या आप इस आइटम को हटाना चाहते हैं?")) return;
  const stock = getDB("scw_stock", []);
  stock.splice(idx, 1);
  setDB("scw_stock", stock);
  renderStockTable();
  populateStockDatalist();
  refreshOverviewStats();
}

function renderStockTable() {
  const tbody = document.getElementById("stockBody");
  if (!tbody) return;
  tbody.innerHTML = getDB("scw_stock", []).map((s, idx) => {
    const q = Number(s.qty ?? 10);
    const qtyBadge = q < 2 ? `<span class="status-pill pill-due">⚠️ ${q} Low Stock</span>` : `<span class="status-pill pill-paid">${q} pcs</span>`;
    return `<tr><td>${idx + 1}</td><td><strong>${s.name}</strong></td><td>₹${Number(s.rate).toFixed(2)}</td><td>${qtyBadge}</td><td>${s.warranty}</td><td style="display:flex;gap:6px;"><button class="btn btn-accent btn-sm" onclick="editStockItem(${idx})">✏️ Edit</button><button class="btn btn-danger btn-sm" onclick="deleteStockItem(${idx})">Delete</button></td></tr>`;
  }).join("");
}

function exportStockExcel() {
  exportTableToExcel("Stock_Rate_List", ["Item / Service", "Rate", "Available Qty", "Warranty"], getDB("scw_stock", []).map(s => [s.name, s.rate, s.qty ?? 10, s.warranty]));
}

function sendDueWhatsAppReminder(billNo) {
  const b = getDB("scw_bills", []).find(item => item.billNo === billNo);
  if (!b) return;
  const phone = (b.custPhone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ ग्राहक का सही 10 अंकों का मोबाइल नंबर नहीं है!"); return; }
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD* (जीयनपुर, आज़मगढ़)\n\nनमस्ते *${b.custName}* जी,\nयह आपके बकाया भुगतान (Payment Reminder) के संबंध में विनम्र संदेश है:\n\n🧾 *Bill No:* ${b.billNo}\n📅 *तारीख:* ${b.date}\n💰 *कुल बिल:* ₹${Number(b.grandTotal).toFixed(2)}\n⚠️ *शेष बकाया (Due):* ₹${Number(b.dueAmount).toFixed(2)}\n\nकृपया शीघ्र भुगतान करने का कष्ट करें।\nधन्यवाद! - *संदीप यादव* (7388245758)`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

function renderDueTable() {
  const dueBills = getDB("scw_bills", []).filter(b => Number(b.dueAmount) > 0);
  const tbody = document.getElementById("dueBody");
  if (tbody) tbody.innerHTML = dueBills.length ? dueBills.map(b => `<tr><td><strong>${b.billNo}</strong><br><small>${b.date}</small></td><td><strong>${b.custName}</strong><br><small>${b.custPhone || "-"}</small></td><td>₹${Number(b.grandTotal).toFixed(2)}</td><td>₹${Number(b.paidAmount).toFixed(2)}</td><td><strong style="color:var(--danger);">₹${Number(b.dueAmount).toFixed(2)}</strong></td><td style="display:flex;gap:6px;"><button class="btn btn-whatsapp btn-sm" onclick="sendDueWhatsAppReminder('${b.billNo}')">📲 Reminder</button><button class="btn btn-primary btn-sm" onclick="markBillAsPaid('${b.billNo}')">✅ Paid</button></td></tr>`).join("") : `<tr><td colspan="6" style="text-align:center;">कोई बकाया नहीं है!</td></tr>`;
}

function markBillAsPaid(billNo) {
  const bills = getDB("scw_bills", []);
  const idx = bills.findIndex(b => b.billNo === billNo);
  if (idx >= 0) {
    bills[idx].paidAmount = bills[idx].grandTotal;
    bills[idx].dueAmount = 0;
    bills[idx].payStatus = "Paid (पूरा जमा)";
    setDB("scw_bills", bills);
    renderDueTable();
    refreshOverviewStats();
  }
}

function exportDueExcel() {
  exportTableToExcel("Due_Udhaar_Khata", ["Bill No", "Date", "Customer", "Mobile", "Total", "Paid", "Due"], getDB("scw_bills", []).filter(b => Number(b.dueAmount) > 0).map(b => [b.billNo, b.date, b.custName, b.custPhone, b.grandTotal, b.paidAmount, b.dueAmount]));
}

function refreshOverviewStats() {
  const bills = getDB("scw_bills", []);
  const repairs = getDB("scw_repairs", []);
  const stock = getDB("scw_stock", []);
  const amcList = getEligibleAmcReminders();
  const today = new Date().toISOString().slice(0, 10);
  const currentMonth = today.slice(0, 7);

  const todayBills = bills.filter(b => b.date === today);
  const todaySales = todayBills.reduce((sum, b) => sum + Number(b.grandTotal || 0), 0);
  const monthSales = bills.filter(b => (b.date || "").startsWith(currentMonth)).reduce((sum, b) => sum + Number(b.grandTotal || 0), 0);
  const totalDue = bills.reduce((sum, b) => sum + Number(b.dueAmount || 0), 0);
  const cashPaid = bills.filter(b => b.payMode === "Cash").reduce((sum, b) => sum + Number(b.paidAmount || 0), 0);
  const upiPaid = bills.filter(b => (b.payMode || "").includes("UPI")).reduce((sum, b) => sum + Number(b.paidAmount || 0), 0);
  const pendingRep = repairs.filter(r => r.status === "Pending").length;
  const readyRep = repairs.filter(r => r.status === "Ready").length;
  const lowStockItems = stock.filter(s => Number(s.qty ?? 10) < 2).length;

  // Update Top Header Live Counter & Quick Tab Badges
  if (document.getElementById("topLiveCounter")) document.getElementById("topLiveCounter").innerText = `🟢 आज के बिल: ${todayBills.length}`;
  if (document.getElementById("badgePendingRepairs")) document.getElementById("badgePendingRepairs").innerText = pendingRep;
  if (document.getElementById("badgeLowStock")) document.getElementById("badgeLowStock").innerText = lowStockItems;
  if (document.getElementById("badgeServiceDue")) document.getElementById("badgeServiceDue").innerText = amcList.length;

  if (document.getElementById("statTodaySales")) document.getElementById("statTodaySales").innerText = "₹" + todaySales.toFixed(2);
  if (document.getElementById("statMonthSales")) document.getElementById("statMonthSales").innerText = "₹" + monthSales.toFixed(2);
  if (document.getElementById("statTotalDue")) document.getElementById("statTotalDue").innerText = "₹" + totalDue.toFixed(2);
  if (document.getElementById("statCashUpi")) document.getElementById("statCashUpi").innerText = `Cash: ₹${cashPaid.toFixed(0)} | UPI: ₹${upiPaid.toFixed(0)}`;
  if (document.getElementById("statRepairBreakdown")) document.getElementById("statRepairBreakdown").innerText = `Pending: ${pendingRep} | Ready: ${readyRep}`;
  if (document.getElementById("statLowStockCount")) document.getElementById("statLowStockCount").innerText = `${lowStockItems} Items Low`;

  const recentTbody = document.getElementById("overviewRecentBills");
  if (recentTbody) recentTbody.innerHTML = bills.slice(0, 5).length ? bills.slice(0, 5).map(b => `<tr><td><strong>${b.billNo}</strong><br><small>${b.date}</small></td><td>${b.custName}</td><td>₹${Number(b.grandTotal).toFixed(2)}</td><td><button class="btn btn-primary btn-sm" onclick="loadBillForReprint('${b.billNo}')">🖨️ Print</button></td></tr>`).join("") : `<tr><td colspan="4" style="text-align:center;">कोई बिल नहीं।</td></tr>`;

  const duesTbody = document.getElementById("overviewTopDues");
  if (duesTbody) {
    const topDues = bills.filter(b => Number(b.dueAmount) > 0).slice(0, 5);
    duesTbody.innerHTML = topDues.length ? topDues.map(b => `<tr><td>${b.custName}<br><small>${b.custPhone || "-"}</small></td><td>${b.billNo}</td><td><strong style="color:var(--danger);">₹${Number(b.dueAmount).toFixed(2)}</strong></td><td><button class="btn btn-whatsapp btn-sm" onclick="sendDueWhatsAppReminder('${b.billNo}')">📲 Reminder</button></td></tr>`).join("") : `<tr><td colspan="4" style="text-align:center;">कोई बकाया नहीं।</td></tr>`;
  }
}

// Initialize Everything on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".inject-logo").forEach((el, idx) => { el.innerHTML = generateLogoSVG("logo_" + idx); });
  applyGlobalLook(localStorage.getItem("scw_global_look") || "crimson");
  applyTheme(localStorage.getItem("scw_theme") || "light");
  applyLanguage(localStorage.getItem("scw_lang") || "hi");
  renderPublicSiteExtras();
  initLoginPage();
  initDashboard();
});