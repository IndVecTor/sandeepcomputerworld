const OWNER_WA = "917388245758";
let DEFERRED_PWA_PROMPT = null;

// 0. Register Live PWA Service Worker & Install Prompt Handler
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  DEFERRED_PWA_PROMPT = e;
  document.querySelectorAll(".pwa-install-btn").forEach(btn => {
    btn.style.display = "inline-flex";
  });
});

async function triggerPwaInstall() {
  if (!DEFERRED_PWA_PROMPT) {
    alert("📱 इस ऐप को इंस्टॉल करने के लिए अपने ब्राउज़र के मेनू (⋮) से 'Install App' या 'Add to Home Screen' चुनें।");
    return;
  }
  DEFERRED_PWA_PROMPT.prompt();
  await DEFERRED_PWA_PROMPT.userChoice;
  DEFERRED_PWA_PROMPT = null;
  document.querySelectorAll(".pwa-install-btn").forEach(btn => {
    btn.style.display = "none";
  });
}

// 1. Master Feature Control Flags (Controlled by Super Admin)
function getFeatureFlags() {
  const saved = localStorage.getItem("scw_feature_flags");
  const defaults = {
    enableInvQr: false,
    invUpiId: "7388245758@upi",
    enableInvStamp: false,
    modCustomers: true,
    modCctvPlanner: true,
    modReports: true,
    modWorkshop: true,
    modHr: true,
    modAmcAlerts: true,
    modCommissions: true
  };
  return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
}

// 2. Self-Assembling & Continuous Loop Mechanical SVG Logo Generator
function generateLogoSVG(uid) {
  return `<svg class="scw-animated-logo" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style="display:block; overflow:visible;">
    <defs>
      <radialGradient id="bgGrad_${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#070b14"/>
      </radialGradient>
      <linearGradient id="goldRim_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="50%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#fef08a"/>
      </linearGradient>
      <path id="topArc_${uid}" d="M 38,150 A 112,112 0 1,1 262,150" />
      <path id="bottomArc_${uid}" d="M 32,155 A 118,118 0 0,0 268,155" />
    </defs>
    <g class="logo-part-outer">
      <circle cx="150" cy="150" r="144" fill="url(#bgGrad_${uid})" stroke="url(#goldRim_${uid})" stroke-width="7"/>
      <circle cx="28" cy="150" r="5" fill="#ef4444"/>
      <circle cx="272" cy="150" r="5" fill="#ef4444"/>
    </g>
    <g class="logo-part-ring">
      <circle cx="150" cy="150" r="102" fill="#0b1120" stroke="#facc15" stroke-width="2.5" stroke-dasharray="6 3"/>
      <text fill="#ffffff" font-size="20" font-weight="900" letter-spacing="1.4">
        <textPath href="#topArc_${uid}" startOffset="50%" text-anchor="middle">SANDEEP COMPUTER WORLD</textPath>
      </text>
      <text fill="#facc15" font-size="13.5" font-weight="800" letter-spacing="1">
        <textPath href="#bottomArc_${uid}" startOffset="50%" text-anchor="middle">LAPTOP, COMPUTER &amp; CCTV SERVICES</textPath>
      </text>
      <text x="150" y="76" fill="#facc15" font-size="13" font-weight="700" text-anchor="middle">जीयनपुर, आज़मगढ़</text>
      <text x="150" y="92" fill="#93c5fd" font-size="10" font-weight="700" text-anchor="middle">JIYANPUR, AZAMGARH</text>
    </g>
    <g class="logo-part-monitor">
      <rect x="74" y="112" width="68" height="46" rx="4" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>
      <rect x="80" y="118" width="56" height="34" fill="#0f172a"/>
      <line x1="87" y1="127" x2="118" y2="127" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="87" y1="135" x2="126" y2="135" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="102" y="158" width="12" height="10" fill="#cbd5e1"/>
      <rect x="92" y="168" width="32" height="4" rx="2" fill="#facc15"/>
    </g>
    <g class="logo-part-cctv" transform="translate(158, 114)">
      <rect x="0" y="6" width="48" height="22" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <circle cx="10" cy="12" r="3" fill="#ef4444" class="cctv-rec-led"/>
      <circle cx="48" cy="17" r="9" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
      <circle cx="48" cy="17" r="4" fill="#38bdf8"/>
      <path d="M18,28 L18,42 L34,42" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="logo-part-laptop">
      <rect x="115" y="156" width="66" height="40" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <rect x="120" y="161" width="56" height="30" fill="#0284c7"/>
      <polyline points="134,176 144,183 162,168" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="105,196 191,196 198,203 98,203" fill="#facc15"/>
    </g>
  </svg>`;
}

// 3. Database & Excel Helpers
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

// 4. Themes, Dark Mode & Bilingual Support
function setGlobalLook(lookName) {
  localStorage.setItem("scw_global_look", lookName);
  applyGlobalLook(lookName);
  alert(`✅ पूरी वेबसाइट और डैशबोर्ड पर "${lookName.toUpperCase()}" थीम लागू हो गई है!`);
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

const TRANSLATIONS = {
  hi: {
    nav_home: "होम", nav_services: "सेवाएं", nav_about: "हमारे बारे में", nav_contact: "संपर्क करें", nav_login: "Staff / Admin Login",
    hero_badge: "जीयनपुर व आज़मगढ़ का भरोसेमंद टेक व सिक्योरिटी सेंटर",
    hero_title: "लैपटॉप रिपेयरिंग, कंप्यूटर और <span>CCTV कैमरा</span> का भरोसेमंद समाधान",
    hero_desc: "प्रो. संदीप यादव द्वारा संचालित — चिप-लेवल लैपटॉप रिपेयरिंग, हाई-स्पीड NVMe SSD अपग्रेड और घर, दुकान व स्कूल के लिए 24x7 HD/IP CCTV कैमरा इंस्टॉलेशन।",
    btn_call: "कॉल करें: 7388245758", btn_wa: "Direct WhatsApp",
    sec_services_title: "हमारी प्रमुख सेवाएं (Our Core Services)",
    sec_services_sub: "लैपटॉप, डेस्कटॉप कंप्यूटर और CCTV सिक्योरिटी सिस्टम की बिक्री, इंस्टॉलेशन व रिपेयरिंग",
    card1_title: "चिप-लेवल लैपटॉप रिपेयरिंग व अपग्रेड", card1_desc: "HP, Dell, Lenovo, Asus व Acer लैपटॉप की मदरबोर्ड रिपेयरिंग, स्क्रीन, बैटरी और NVMe SSD अपग्रेड।",
    card2_title: "डेस्कटॉप कंप्यूटर व डेटा रिकवरी", card2_desc: "ऑफिस, दुकान व ऑनलाइन सेंटर के लिए कस्टम PC असेंबलिंग, Windows इंस्टॉलेशन और डेटा रिकवरी।",
    card3_title: "CCTV कैमरा इंस्टॉलेशन एवं AMC", card3_desc: "घर, दुकान, बैंक, स्कूल और गोदाम के लिए HD, Color Night Vision और Wi-Fi IP CCTV कैमरे।",
    wa_box_title: "सीधे संदीप यादव जी को WhatsApp मैसेज भेजें",
    wa_box_sub: "अपनी डिवाइस की समस्या या CCTV आवश्यकता लिखें — सीधे वर्कशॉप से जवाब पाएं",
    btn_send_wa: "WhatsApp पर मैसेज भेजें",
    login_sub_brand: "ऑफिशियल स्टाफ एवं एडमिन कमांड पोर्टल — जीयनपुर, आज़मगढ़",
    back_home: "← वापस मुख्य वेबसाइट (Home) पर जाएं",
    login_title: "ऑफिशियल लॉगिन (Official Login)",
    login_desc: "बिलिंग सिस्टम, इन्वेंट्री, HR और एडमिन कंट्रोल के लिए लॉगिन करें",
    login_role_lbl: "यूज़र अकाउंट चुनें (Select Account)",
    login_user_lbl: "यूज़रनेम (Username)",
    login_pass_lbl: "पासवर्ड (Password)",
    login_btn: "सुरक्षित लॉगिन करें"
  },
  en: {
    nav_home: "Home", nav_services: "Services", nav_about: "About Us", nav_contact: "Contact", nav_login: "Staff / Admin Login",
    hero_badge: "Trusted IT Hardware & CCTV Security Center in Jiyanpur, Azamgarh",
    hero_title: "Complete Solution for Laptop Repair, PC & <span>CCTV Cameras</span>",
    hero_desc: "Managed by Prop. Sandeep Yadav — Chip-level laptop repair, high-speed NVMe SSD upgrades, and 24x7 HD/IP CCTV camera installation for homes, shops, and institutions.",
    btn_call: "Call Now: 7388245758", btn_wa: "Direct WhatsApp",
    sec_services_title: "Our Core Technical Services",
    sec_services_sub: "Sales, installation, and chip-level repair for laptops, desktops, and surveillance systems",
    card1_title: "Chip-Level Laptop Repair & Upgrade", card1_desc: "Motherboard diagnostics, screen, battery, and NVMe SSD upgrades for HP, Dell, Lenovo & Asus.",
    card2_title: "Custom Desktop PC & Data Recovery", card2_desc: "Custom PC assembling, Windows 10/11 setup, software configuration, and data recovery.",
    card3_title: "CCTV Camera Installation & AMC", card3_desc: "CP Plus, Hikvision & Dahua HD/IP cameras with live mobile monitoring.",
    wa_box_title: "Send Direct WhatsApp Message to Sandeep Yadav",
    wa_box_sub: "Describe your device issue or CCTV requirement for an instant workshop response",
    btn_send_wa: "Send Message on WhatsApp",
    login_sub_brand: "Official Staff & Admin Command Portal — Jiyanpur, Azamgarh",
    back_home: "← Back to Main Website (Home)",
    login_title: "Official Login",
    login_desc: "Sign in to access Billing, Inventory, Reports & Admin Panel",
    login_role_lbl: "Select Account",
    login_user_lbl: "Username",
    login_pass_lbl: "Password",
    login_btn: "Login Securely"
  }
};

function toggleLanguage() {
  const next = (localStorage.getItem("scw_lang") || "hi") === "hi" ? "en" : "hi";
  localStorage.setItem("scw_lang", next);
  applyLanguage(next);
}

function applyLanguage(lang) {
  const btn = document.getElementById("langToggleBtn");
  if (btn) btn.innerText = lang === "hi" ? "English" : "हिंदी";
  const dict = TRANSLATIONS[lang];
  if (!dict) return;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

// 5. Users, Login & RBAC Permissions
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
      perms: { createBill: true, allBills: true, repairs: true, stock: true, due: true, analytics: true, hr: true }
    },
    {
      id: "usr_admin_1",
      displayName: "Super Admin (Master Control)",
      username: "admin",
      password: "admin123",
      role: "superadmin",
      perms: { createBill: true, allBills: true, repairs: true, stock: true, due: true, analytics: true, hr: true }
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
  if (inp) inp.type = inp.type === "password" ? "text" : "password";
}

function checkCapsLock(e) {
  const warn = document.getElementById("capsLockWarning");
  if (warn && e.getModifierState) {
    warn.style.display = e.getModifierState("CapsLock") ? "block" : "none";
  }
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
    window.location.href = "dashboard.html";
  } else {
    const failed = getDB("scw_failed_logins", []);
    failed.unshift({ time: new Date().toLocaleString("hi-IN"), username: userInput || "Unknown", status: "Wrong Password" });
    setDB("scw_failed_logins", failed.slice(0, 50));
    alert("❌ गलत यूज़रनेम या पासवर्ड! कृपया सही जानकारी डालें।");
  }
}

function logoutUser() {
  localStorage.removeItem("scw_auth_role");
  localStorage.removeItem("scw_auth_user");
  window.location.href = "login.html";
}

// Smooth Minimize / Maximize Toggle for Left Sidebar
function toggleSlimSidebar() {
  const sb = document.getElementById("erpSidebar");
  const bar = document.querySelector(".desktop-status-bar");
  const toggleBtn = document.getElementById("sbMinMaxBtn");
  if (!sb) return;
  sb.classList.toggle("slim-mode");
  const isSlim = sb.classList.contains("slim-mode");
  localStorage.setItem("scw_slim_sidebar", isSlim ? "1" : "0");
  if (bar) bar.style.left = isSlim ? "72px" : "256px";
  if (toggleBtn) toggleBtn.innerHTML = isSlim ? "▶" : "◀ Minimize";
}

// 6. Seamless Joint ERP Chrome (Edge-to-Edge Topbar + Joint Collapsible Left Sidebar)
function initErpChrome(activePage) {
  const wrapper = document.getElementById("erpWrapper");
  if (!wrapper) return;

  const role = localStorage.getItem("scw_auth_role");
  const activeUserRaw = localStorage.getItem("scw_auth_user");
  const activeUser = activeUserRaw ? JSON.parse(activeUserRaw) : null;

  if (!role) {
    window.location.href = "login.html";
    return;
  }

  if (getDB("scw_stock", null) === null) {
    setDB("scw_stock", [
      { id: 1, sku: "SCW-SRV-01", brand: "Service", cat: "Repair", hsn: "9987", name: "Laptop General Service & Cleaning", buyRate: 50, rate: 300, qty: 99, minAlert: 5, rack: "Counter", warranty: "No Warranty" },
      { id: 2, sku: "SCW-SW-02", brand: "Microsoft", cat: "Software", hsn: "9983", name: "Windows 10/11 Installation + Drivers", buyRate: 0, rate: 400, qty: 99, minAlert: 5, rack: "Counter", warranty: "No Warranty" },
      { id: 3, sku: "SCW-SSD-256", brand: "WD / Crucial", cat: "Hardware", hsn: "8471", name: "256GB NVMe / SATA SSD Upgrade", buyRate: 1650, rate: 2200, qty: 6, minAlert: 3, rack: "Rack-A1", warranty: "3 Years" },
      { id: 4, sku: "SCW-CAM-2MP", brand: "CP Plus", cat: "CCTV", hsn: "8525", name: "CCTV 2MP HD Bullet/Dome Camera", buyRate: 1050, rate: 1450, qty: 12, minAlert: 4, rack: "Rack-B2", warranty: "2 Years" },
      { id: 5, sku: "SCW-DVR-4CH", brand: "Hikvision", cat: "CCTV", hsn: "8521", name: "4 Channel DVR Setup + Installation", buyRate: 2600, rate: 3500, qty: 4, minAlert: 2, rack: "Rack-B1", warranty: "2 Years" }
    ]);
  }

  const flags = getFeatureFlags();
  const bills = getDB("scw_bills", []);
  const stock = getDB("scw_stock", []);
  const repairs = getDB("scw_repairs", []);
  const today = new Date().toISOString().slice(0, 10);
  const todayBills = bills.filter(b => b.date === today);
  const todaySales = todayBills.reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const lowStockCount = stock.filter(s => Number(s.qty) <= Number(s.minAlert || 2)).length;
  const pendingRep = repairs.filter(r => r.status !== "Delivered").length;

  const p = (activeUser && activeUser.perms) ? activeUser.perms : { createBill: true, allBills: true, repairs: true, stock: true, due: true, analytics: true, hr: true };
  const isFull = role === "superadmin" || role === "owner";
  const isSlimSaved = localStorage.getItem("scw_slim_sidebar") === "1";

  let topbarSlot = document.getElementById("erpTopbarSlot");
  let sidebarSlot = document.getElementById("erpSidebarSlot");
  const mainEl = wrapper.querySelector(".erp-main");

  // Ensure topbarSlot is always at the very top of wrapper (fixes any page where it was inside erp-main)
  if (!topbarSlot) {
    topbarSlot = document.createElement("div");
    topbarSlot.id = "erpTopbarSlot";
  }
  wrapper.insertBefore(topbarSlot, wrapper.firstChild);

  // 1. Render Full-Width 2-Row Top Command Header (Flush with top & left edge)
  topbarSlot.innerHTML = `
    <header class="erp-full-topbar no-print">
      <div class="topbar-row-brand">
        <div class="topbar-brand-left">
          <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.12); color:#fff; padding:4px 9px;" onclick="document.getElementById('erpSidebar').classList.toggle('open')">☰</button>
          <div style="width:46px; height:46px; flex-shrink:0; cursor:pointer;" onclick="replayLogoAssembly(this)">${generateLogoSVG("top_brand_logo")}</div>
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="topbar-brand-title">SANDEEP COMPUTER WORLD</span>
              <span class="live-online-pill">● LIVE PWA</span>
            </div>
            <div class="topbar-brand-sub">जीयनपुर, आज़मगढ़ &nbsp;•&nbsp; लॉगिन: <strong style="color:#facc15;">${activeUser ? activeUser.displayName : "Admin"}</strong></div>
          </div>
        </div>

        <div class="topbar-actions-group">
          <button type="button" class="pwa-install-btn btn btn-whatsapp btn-sm" style="display:${DEFERRED_PWA_PROMPT ? "inline-flex" : "none"};" onclick="triggerPwaInstall()">📲 Install App</button>
          <button type="button" class="cmd-trigger-glass" onclick="openCommandPalette()">
            <span>🔍 Quick Search</span>
            <span class="cmd-kbd">Ctrl+K</span>
          </button>
          <button id="themeToggleBtn" type="button" class="btn btn-accent btn-sm" onclick="toggleTheme()">🌙 Dark</button>
          <a href="index.html" target="_blank" class="btn btn-sm" style="background:rgba(255,255,255,0.12); color:#fff;">🌐 Website</a>
          <button type="button" class="btn btn-danger btn-sm" onclick="logoutUser()">🚪 Exit</button>
        </div>
      </div>

      <!-- Row 2: Full-Length Animated Primary Operation Tabs -->
      <nav class="topbar-row-tabs">
        <a href="dashboard.html" class="top-anim-tab ${activePage === "dashboard" ? "active-tab" : ""}">
          <span class="tab-ico">📊</span><span>BI Analytics</span>
        </a>
        ${(isFull || p.createBill) ? `
        <a href="billing.html" class="top-anim-tab ${activePage === "billing" ? "active-tab" : ""}">
          <span class="tab-ico">🧾</span><span>Billing Studio</span>
        </a>` : ""}
        ${(isFull || p.stock) ? `
        <a href="inventory.html" class="top-anim-tab ${activePage === "inventory" ? "active-tab" : ""}">
          <span class="tab-ico">📦</span><span>Stock &amp; Inventory</span>
          ${lowStockCount > 0 ? `<span class="top-tab-badge" style="background:#dc2626;color:#fff;">${lowStockCount} Low</span>` : `<span class="top-tab-badge">${stock.length}</span>`}
        </a>` : ""}
        ${(flags.modCustomers && (isFull || p.due)) ? `
        <a href="customers.html" class="top-anim-tab ${activePage === "customers" ? "active-tab" : ""}">
          <span class="tab-ico">👥</span><span>Customers &amp; Udhaar</span>
        </a>` : ""}
        ${(flags.modCctvPlanner && (isFull || p.createBill)) ? `
        <a href="cctv-planner.html" class="top-anim-tab ${activePage === "cctv" ? "active-tab" : ""}">
          <span class="tab-ico">📹</span><span>CCTV Estimator</span>
        </a>` : ""}
        ${(flags.modReports && (isFull || p.analytics)) ? `
        <a href="reports.html" class="top-anim-tab ${activePage === "reports" ? "active-tab" : ""}">
          <span class="tab-ico">📈</span><span>Summary Reports</span>
        </a>` : ""}
      </nav>
    </header>
  `;

  // 2. Render Joint Collapsible Left Sidebar (Directly attached below Topbar with Minimize/Maximize toggle)
  if (!sidebarSlot) {
    sidebarSlot = document.createElement("div");
    sidebarSlot.id = "erpSidebarSlot";
  }

  sidebarSlot.innerHTML = `
    <aside id="erpSidebar" class="erp-sidebar ${isSlimSaved ? "slim-mode" : ""} no-print">
      <div>
        <div class="sidebar-top-ctrl">
          <span class="sb-text-hide" style="font-size:0.74rem; font-weight:800; color:#facc15; letter-spacing:0.6px;">LAB, HR &amp; ADMIN</span>
          <button id="sbMinMaxBtn" type="button" class="sidebar-minmax-btn" title="Minimize / Maximize Sidebar" onclick="toggleSlimSidebar()">${isSlimSaved ? "▶" : "◀ Minimize"}</button>
        </div>

        <ul class="sidebar-menu">
          ${(flags.modWorkshop && (isFull || p.repairs)) ? `
            <li class="sb-cat-title sb-text-hide">SERVICE LAB &amp; DEALERS</li>
            <li><a href="workshop.html" class="sidebar-link ${activePage === "workshop" ? "active" : ""}" title="Workshop Repair Kanban"><span class="sb-left"><span class="sb-ico">🔧</span><span class="sb-text-hide">Workshop Kanban</span></span><span class="sb-pill sb-text-hide">${pendingRep}</span></a></li>
            <li><a href="workshop.html#warranty" class="sidebar-link" title="Serial Warranty Checker"><span class="sb-left"><span class="sb-ico">🔍</span><span class="sb-text-hide">Warranty Checker</span></span></a></li>
            <li><a href="workshop.html#suppliers" class="sidebar-link" title="Wholesale Suppliers"><span class="sb-left"><span class="sb-ico">🚚</span><span class="sb-text-hide">Supplier Khata</span></span></a></li>
          ` : ""}

          ${(flags.modHr && (isFull || p.hr)) ? `
            <li class="sb-cat-title sb-text-hide">STAFF &amp; PAYROLL</li>
            <li><a href="hr-staff.html" class="sidebar-link ${activePage === "hr" ? "active" : ""}" title="Employees & Payroll"><span class="sb-left"><span class="sb-ico">👷</span><span class="sb-text-hide">Employees &amp; HR</span></span></a></li>
          ` : ""}

          <li class="sb-cat-title sb-text-hide">SHOP OPERATIONS</li>
          <li><a href="dashboard.html#expenses" class="sidebar-link" title="Daily Shop Expenses"><span class="sb-left"><span class="sb-ico">💸</span><span class="sb-text-hide">Shop Expenses</span></span></a></li>
          ${flags.modAmcAlerts !== false ? `<li><a href="dashboard.html#amc" class="sidebar-link" title="AMC Service Reminders"><span class="sb-left"><span class="sb-ico">🔔</span><span class="sb-text-hide">AMC Reminders</span></span></a></li>` : ""}

          ${role === "superadmin" ? `
            <li class="sb-cat-title sb-text-hide">MASTER COMMAND</li>
            <li><a href="dashboard.html#superadmin" class="sidebar-link" style="border:1px dashed #facc15;" title="Super Admin Master Control"><span class="sb-left"><span class="sb-ico">🛡️</span><span class="sb-text-hide">Super Admin Control</span></span></a></li>
          ` : ""}
        </ul>
      </div>

      <div class="sidebar-support-box sb-text-hide">
        <div style="color:#facc15; font-weight:800; margin-bottom:3px;">📞 Direct Tech Support</div>
        <div style="color:#cbd5e1;">प्रो. संदीप यादव: 7388245758</div>
      </div>
    </aside>
  `;

  // Join Sidebar + Main seamlessly inside .erp-body-shell directly under Topbar
  let shell = wrapper.querySelector(".erp-body-shell");
  if (!shell) {
    shell = document.createElement("div");
    shell.className = "erp-body-shell";
    wrapper.appendChild(shell);
  }
  shell.appendChild(sidebarSlot);
  if (mainEl) shell.appendChild(mainEl);

  const footerInject = document.createElement("div");
  footerInject.innerHTML = `
    <div class="desktop-status-bar no-print" style="left:${isSlimSaved ? "72px" : "256px"};">
      <div>🟢 Live PWA Mode &nbsp;|&nbsp; Shortcuts: <strong>Alt+B</strong> Bill • <strong>Alt+I</strong> Stock • <strong>Alt+R</strong> Reports</div>
      <div>आज के बिल: <strong style="color:#facc15;">${todayBills.length}</strong> &nbsp;|&nbsp; आज की बिक्री: <strong style="color:#4ade80;">₹${todaySales.toFixed(2)}</strong> &nbsp;|&nbsp; पेंडिंग रिपेयर: <strong style="color:#fbbf24;">${pendingRep}</strong></div>
      <div id="liveFooterClock"></div>
    </div>

    <div class="mobile-bottom-dock no-print">
      <a href="dashboard.html" class="dock-btn"><span>📊</span><span>BI</span></a>
      <a href="billing.html" class="dock-btn"><span>🧾</span><span>Bill</span></a>
      <a href="inventory.html" class="dock-btn"><span>📦</span><span>Stock</span></a>
      <a href="customers.html" class="dock-btn"><span>👥</span><span>CRM</span></a>
      <a href="reports.html" class="dock-btn"><span>📈</span><span>Report</span></a>
      <button type="button" class="dock-btn" onclick="document.getElementById('erpSidebar').classList.toggle('open')"><span>☰</span><span>Lab/HR</span></button>
    </div>

    <div id="cmdPaletteModal" class="cmd-backdrop no-print" onclick="if(event.target===this) closeCommandPalette()">
      <div class="cmd-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
          <strong>⚡ Command Palette — तुरंत बिल, आइटम रेट या सीरियल वारंटी खोजें</strong>
          <button type="button" class="btn btn-danger btn-sm" onclick="closeCommandPalette()">ESC</button>
        </div>
        <input type="text" id="cmdSearchInput" class="form-control" placeholder="ग्राहक का नाम, Bill No (SCW-1001), आइटम या Serial No लिखें..." oninput="runCommandSearch()" />
        <div id="cmdResultsBox" style="max-height:290px; overflow-y:auto; margin-top:0.75rem; font-size:0.85rem;"></div>
      </div>
    </div>
  `;
  document.body.appendChild(footerInject);

  const updateClock = () => {
    const el = document.getElementById("liveFooterClock");
    if (el) el.innerText = "🕒 " + new Date().toLocaleString("hi-IN", { dateStyle: "medium", timeStyle: "short" });
  };
  updateClock();
  setInterval(updateClock, 15000);
}

function replayLogoAssembly(el) {
  const svg = el.querySelector(".scw-animated-logo");
  if (!svg) return;
  svg.classList.remove("replay-now");
  void svg.offsetWidth;
  svg.classList.add("replay-now");
}

function openCommandPalette() {
  const modal = document.getElementById("cmdPaletteModal");
  if (!modal) return;
  modal.style.display = "flex";
  const inp = document.getElementById("cmdSearchInput");
  if (inp) { inp.value = ""; inp.focus(); }
  runCommandSearch();
}

function closeCommandPalette() {
  const modal = document.getElementById("cmdPaletteModal");
  if (modal) modal.style.display = "none";
}

function runCommandSearch() {
  const q = (document.getElementById("cmdSearchInput")?.value || "").trim().toLowerCase();
  const box = document.getElementById("cmdResultsBox");
  if (!box) return;

  const bills = getDB("scw_bills", []);
  const stock = getDB("scw_stock", []);
  let html = "";

  const matchedStock = stock.filter(s => !q || s.name.toLowerCase().includes(q) || (s.sku || "").toLowerCase().includes(q)).slice(0, 5);
  if (matchedStock.length) {
    html += `<div style="font-weight:800; color:var(--primary); margin-bottom:4px;">📦 Stock &amp; Selling Rate List:</div>`;
    html += matchedStock.map(s => `<div style="padding:6px 8px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between;"><span><strong>${s.name}</strong> (${s.brand || ""})</span><span><strong>₹${s.rate}</strong> | Stock: ${s.qty}</span></div>`).join("");
  }

  const matchedBills = bills.filter(b => !q || b.billNo.toLowerCase().includes(q) || b.custName.toLowerCase().includes(q) || (b.items || []).some(it => (it.serialNo || "").toLowerCase().includes(q))).slice(0, 5);
  if (matchedBills.length) {
    html += `<div style="font-weight:800; color:#16a34a; margin:8px 0 4px;">🧾 Bills &amp; Serial Warranty:</div>`;
    html += matchedBills.map(b => `<div style="padding:6px 8px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;"><span><strong>${b.billNo}</strong> — ${b.custName} (${b.date})</span><a href="billing.html?bill=${b.billNo}" class="btn btn-primary btn-sm">Open</a></div>`).join("");
  }

  box.innerHTML = html || `<p style="color:var(--muted); text-align:center; padding:1rem;">कोई परिणाम नहीं मिला।</p>`;
}

// Global Keyboard Shortcuts (Ctrl+K, Alt+B, Alt+I, Alt+R)
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openCommandPalette();
  } else if (e.key === "Escape") {
    closeCommandPalette();
  } else if (e.altKey && localStorage.getItem("scw_auth_role")) {
    const k = e.key.toLowerCase();
    if (k === "b") { e.preventDefault(); window.location.href = "billing.html"; }
    if (k === "i") { e.preventDefault(); window.location.href = "inventory.html"; }
    if (k === "r") { e.preventDefault(); window.location.href = "reports.html"; }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".inject-logo").forEach((el, idx) => {
    el.style.display = "inline-block";
    el.innerHTML = generateLogoSVG("scw_logo_" + idx);
    el.addEventListener("click", () => replayLogoAssembly(el));
  });
  applyGlobalLook(localStorage.getItem("scw_global_look") || "crimson");
  applyTheme(localStorage.getItem("scw_theme") || "light");
  applyLanguage(localStorage.getItem("scw_lang") || "hi");
  initLoginPage();
});