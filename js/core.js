const OWNER_WA = "917388245758";

// 1. Unique SVG Logo Generator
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

// 2. Database & Excel Helpers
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

// 3. Themes, Dark Mode & Bilingual Support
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
    login_desc: "बिलिंग सिस्टम, इन्वेंट्री, HR और एडमिन कंट्रोल के लिए लॉगिन करें",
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
    login_desc: "Sign in to access Billing, Inventory, HR & Admin Panel",
    login_role_lbl: "Select Account",
    login_user_lbl: "Username",
    login_pass_lbl: "Password",
    login_btn: "🔐 Login Securely"
  }
};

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

// 4. Users, Login & RBAC Permissions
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

// 5. Shared ERP Chrome (Sidebar + New Floating Glass Segmented Top Header + Bottom Status Bar + Ctrl+K)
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

  const sidebarSlot = document.getElementById("erpSidebarSlot");
  if (sidebarSlot) {
    sidebarSlot.innerHTML = `
      <aside id="erpSidebar" class="erp-sidebar no-print">
        <div>
          <div class="sidebar-brand">
            <div style="display:flex; align-items:center; gap:9px;">
              <div style="width:38px; height:38px; flex-shrink:0;">${generateLogoSVG("sb_logo")}</div>
              <div>
                <div style="color:var(--accent); font-size:0.86rem; font-weight:900; line-height:1.15;">SANDEEP COMPUTER</div>
                <span style="font-size:0.68rem; color:#cbd5e1;">ERP Master Suite v3.5</span>
              </div>
            </div>
            <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.12); color:#fff; padding:2px 7px;" onclick="document.getElementById('erpSidebar').classList.remove('open')">✕</button>
          </div>

          <ul class="sidebar-menu">
            <li class="sb-cat-title">COMMAND &amp; REPORTS</li>
            <li><a href="dashboard.html" class="sidebar-link ${activePage === "dashboard" ? "active" : ""}"><span class="sb-left">📊 Overview &amp; Expenses</span></a></li>
            ${(isFull || p.analytics) ? `<li><a href="reports.html" class="sidebar-link ${activePage === "reports" ? "active" : ""}"><span class="sb-left">📈 Summary Reports Hub</span><span class="sb-pill">PDF/XLS</span></a></li>` : ""}

            <li class="sb-cat-title">BILLING &amp; QUOTATION</li>
            ${(isFull || p.createBill) ? `<li><a href="billing.html" class="sidebar-link ${activePage === "billing" ? "active" : ""}"><span class="sb-left">🧾 A4 Bill / Quotation</span><span class="sb-pill">+ Split</span></a></li>` : ""}
            ${(isFull || p.allBills) ? `<li><a href="dashboard.html#bills" class="sidebar-link"><span class="sb-left">📂 All Bills &amp; Udhaar</span><span class="sb-pill">${bills.length}</span></a></li>` : ""}

            <li class="sb-cat-title">INVENTORY &amp; WORKSHOP</li>
            ${(isFull || p.stock) ? `<li><a href="inventory.html" class="sidebar-link ${activePage === "inventory" ? "active" : ""}"><span class="sb-left">📦 Stock &amp; Inventory</span>${lowStockCount > 0 ? `<span class="sb-pill" style="background:#dc2626;color:#fff;">${lowStockCount} Low</span>` : `<span class="sb-pill">${stock.length}</span>`}</a></li>` : ""}
            ${(isFull || p.repairs) ? `<li><a href="workshop.html" class="sidebar-link ${activePage === "workshop" ? "active" : ""}"><span class="sb-left">🔧 Workshop Kanban</span><span class="sb-pill">${pendingRep}</span></a></li>` : ""}
            ${(isFull || p.repairs) ? `<li><a href="workshop.html#warranty" class="sidebar-link"><span class="sb-left">🔍 Warranty &amp; Suppliers</span></a></li>` : ""}

            <li class="sb-cat-title">HR &amp; ADMINISTRATION</li>
            ${(isFull || p.hr) ? `<li><a href="hr-staff.html" class="sidebar-link ${activePage === "hr" ? "active" : ""}"><span class="sb-left">👷 Employees &amp; Payroll</span></a></li>` : ""}
            ${role === "superadmin" ? `<li><a href="dashboard.html#superadmin" class="sidebar-link" style="border:1px dashed var(--accent);"><span class="sb-left">🛡️ Super Admin Hub</span></a></li>` : ""}
          </ul>
        </div>

        <div class="sidebar-support-box">
          <div style="color:var(--accent); font-weight:800; margin-bottom:3px;">📞 Direct Tech Support</div>
          <div style="color:#cbd5e1; margin-bottom:6px;">प्रो. संदीप यादव: 7388245758</div>
          <div style="display:flex; gap:6px;">
            <a href="index.html" target="_blank" class="btn btn-accent btn-sm" style="flex:1;">🌐 Website</a>
            <button type="button" onclick="logoutUser()" class="btn btn-danger btn-sm" style="flex:1;">🚪 Logout</button>
          </div>
        </div>
      </aside>
    `;
  }

  // NEW MODERN FLOATING GLASS SEGMENTED TOP HEADER
  const topbarSlot = document.getElementById("erpTopbarSlot");
  if (topbarSlot) {
    topbarSlot.innerHTML = `
      <div class="erp-topbar-glass no-print">
        <div class="topbar-brand-capsule">
          <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.14); color:#fff; padding:2px 7px;" onclick="document.getElementById('erpSidebar').classList.toggle('open')">☰</button>
          <span style="font-size:0.84rem; font-weight:800; color:#f8fafc;">${activeUser ? activeUser.displayName : "Sandeep Computer"}</span>
          <span class="live-online-pill">● LIVE</span>
        </div>

        <!-- Segmented Pill Navigation Dock -->
        <div class="topbar-nav-dock">
          <a href="dashboard.html" class="top-nav-tab ${activePage === "dashboard" ? "active-tab" : ""}">📊 Dashboard</a>
          ${(isFull || p.createBill) ? `<a href="billing.html" class="top-nav-tab ${activePage === "billing" ? "active-tab" : ""}">🧾 Billing</a>` : ""}
          ${(isFull || p.stock) ? `<a href="inventory.html" class="top-nav-tab ${activePage === "inventory" ? "active-tab" : ""}">📦 Stock Hub <span class="top-tab-badge">${stock.length}</span></a>` : ""}
          ${(isFull || p.analytics) ? `<a href="reports.html" class="top-nav-tab ${activePage === "reports" ? "active-tab" : ""}">📈 Reports</a>` : ""}
          ${(isFull || p.repairs) ? `<a href="workshop.html" class="top-nav-tab ${activePage === "workshop" ? "active-tab" : ""}">🔧 Workshop</a>` : ""}
          ${(isFull || p.hr) ? `<a href="hr-staff.html" class="top-nav-tab ${activePage === "hr" ? "active-tab" : ""}">👷 HR</a>` : ""}
        </div>

        <div class="topbar-actions-group">
          <button type="button" class="cmd-trigger-glass" onclick="openCommandPalette()">
            <span>🔍 Search</span>
            <span class="cmd-kbd">Ctrl+K</span>
          </button>
          <button id="themeToggleBtn" type="button" class="btn btn-accent btn-sm" onclick="toggleTheme()">🌙 Dark</button>
        </div>
      </div>
    `;
  }

  // Bottom Desktop Status Bar + Mobile App Dock + Command Palette Modal
  const footerInject = document.createElement("div");
  footerInject.innerHTML = `
    <div class="desktop-status-bar no-print">
      <div>🟢 System Ready • Local &amp; Cloud Synced &nbsp;|&nbsp; 📍 जीयनपुर, आज़मगढ़</div>
      <div>आज के बिल: <strong style="color:var(--accent);">${todayBills.length}</strong> &nbsp;|&nbsp; आज की बिक्री: <strong style="color:#4ade80;">₹${todaySales.toFixed(2)}</strong> &nbsp;|&nbsp; पेंडिंग रिपेयर: <strong style="color:#fbbf24;">${pendingRep}</strong></div>
      <div id="liveFooterClock"></div>
    </div>

    <div class="mobile-bottom-dock no-print">
      <a href="dashboard.html" class="dock-btn"><span>📊</span><span>Home</span></a>
      <a href="billing.html" class="dock-btn"><span>🧾</span><span>Bill</span></a>
      <a href="inventory.html" class="dock-btn"><span>📦</span><span>Stock</span></a>
      <a href="reports.html" class="dock-btn"><span>📈</span><span>Report</span></a>
      <button type="button" class="dock-btn" onclick="document.getElementById('erpSidebar').classList.toggle('open')"><span>☰</span><span>More</span></button>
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

// Command Palette (Ctrl + K)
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

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openCommandPalette();
  } else if (e.key === "Escape") {
    closeCommandPalette();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".inject-logo").forEach((el, idx) => {
    el.style.display = "inline-block";
    if (!el.style.width) el.style.width = "100%";
    if (!el.style.height) el.style.height = "100%";
    el.innerHTML = generateLogoSVG("scw_logo_" + idx);
  });
  applyGlobalLook(localStorage.getItem("scw_global_look") || "crimson");
  applyTheme(localStorage.getItem("scw_theme") || "light");
  applyLanguage(localStorage.getItem("scw_lang") || "hi");
  initLoginPage();
});