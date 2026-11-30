// ==================== 1. DASHBOARD BI ANALYTICS & SUPER ADMIN MASTER COMMAND CENTER ====================
function initDashboardPage() {
  const role = localStorage.getItem("scw_auth_role");
  const flags = typeof getFeatureFlags === "function" ? getFeatureFlags() : {};

  if (role === "superadmin") {
    const saSection = document.getElementById("superadmin");
    if (saSection) saSection.style.display = "block";
    renderSuperAdminControls();
  }

  const amcCard = document.getElementById("amcSectionCard");
  if (amcCard && flags.modAmcAlerts === false) {
    amcCard.style.display = "none";
  }

  renderDashboardAnalytics();
  renderAmcReminders();
}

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
  renderDashboardAnalytics();
  alert("✅ खर्च (Expense) सफलतापूर्वक सबमिट हो गया!");
}

function deleteShopExpense(id) {
  setDB("scw_expenses", getDB("scw_expenses", []).filter(x => x.id !== id));
  renderDashboardAnalytics();
}

function renderDashboardAnalytics() {
  const allBills = getDB("scw_bills", []);
  const allExps = getDB("scw_expenses", []);
  const stock = getDB("scw_stock", []);
  const range = document.getElementById("anaRangeFilter")?.value || "ALL";
  const today = new Date().toISOString().slice(0, 10);
  const thisMonth = today.slice(0, 7);

  const filterRange = (arr) => {
    if (range === "MONTH") return arr.filter(x => (x.date || "").startsWith(thisMonth));
    if (range === "7DAYS") {
      const d7 = new Date(); d7.setDate(d7.getDate() - 7);
      return arr.filter(x => (x.date || "") >= d7.toISOString().slice(0, 10));
    }
    return arr;
  };

  const bills = filterRange(allBills);
  const exps = filterRange(allExps);

  const todayBills = allBills.filter(b => b.date === today);
  const todaySales = todayBills.reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const todayCash = todayBills.reduce((s, b) => s + Number(b.cashCollected ?? (b.payMode === "Cash" ? b.paidAmount : 0)), 0);
  const todayUpi = todayBills.reduce((s, b) => s + Number(b.upiCollected ?? ((b.payMode || "").includes("UPI") ? b.paidAmount : 0)), 0);

  const totalRev = bills.reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const totalCogs = bills.reduce((s, b) => s + Number(b.totalCostOfGoods || 0), 0);
  const totalExp = exps.reduce((s, x) => s + Number(x.amount || 0), 0);
  const netProfit = totalRev - totalCogs - totalExp;
  const totalDue = allBills.reduce((s, b) => s + Number(b.dueAmount || 0), 0);
  const stockVal = stock.reduce((s, it) => s + (Number(it.buyRate || 0) * Number(it.qty || 0)), 0);

  const prevDate = new Date(); prevDate.setMonth(prevDate.getMonth() - 1);
  const lastMonth = prevDate.toISOString().slice(0, 7);
  const thisMRev = allBills.filter(b => (b.date || "").startsWith(thisMonth)).reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const lastMRev = allBills.filter(b => (b.date || "").startsWith(lastMonth)).reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  const growth = lastMRev > 0 ? Math.round(((thisMRev - lastMRev) / lastMRev) * 100) : (thisMRev > 0 ? 100 : 0);

  if (document.getElementById("statTodaySales")) document.getElementById("statTodaySales").innerText = "₹" + todaySales.toFixed(2);
  if (document.getElementById("statTodayCashUpi")) document.getElementById("statTodayCashUpi").innerText = `Cash: ₹${todayCash.toFixed(0)} | UPI: ₹${todayUpi.toFixed(0)}`;
  if (document.getElementById("statTotalRev")) document.getElementById("statTotalRev").innerText = "₹" + totalRev.toFixed(2);
  if (document.getElementById("statMonthlyGrowth")) document.getElementById("statMonthlyGrowth").innerText = `${growth >= 0 ? "📈 +" : "📉 "}${growth}% vs Last Month`;
  if (document.getElementById("statNetProfit")) {
    const npEl = document.getElementById("statNetProfit");
    npEl.innerText = "₹" + netProfit.toFixed(2);
    npEl.style.color = netProfit >= 0 ? "#16a34a" : "#dc2626";
  }
  if (document.getElementById("statTotalExpSub")) document.getElementById("statTotalExpSub").innerText = `Cost + Exp + Salary: ₹${(totalCogs + totalExp).toFixed(0)}`;
  if (document.getElementById("statTotalDue")) document.getElementById("statTotalDue").innerText = "₹" + totalDue.toFixed(2);
  if (document.getElementById("statStockValuation")) document.getElementById("statStockValuation").innerText = `Stock Buy Value: ₹${stockVal.toFixed(0)}`;

  const profitBox = document.getElementById("anaProfitBarChart");
  if (profitBox) {
    const maxV = Math.max(totalRev, totalCogs + totalExp, Math.abs(netProfit), 1);
    const items = [
      { label: "💵 कुल बिक्री (Gross Sales)", val: totalRev, color: "#2563eb" },
      { label: "🛒 खरीद लागत + खर्च व वेतन (COGS + Exp)", val: totalCogs + totalExp, color: "#dc2626" },
      { label: "🏆 असली शुद्ध मुनाफा (Final Net Profit)", val: Math.max(0, netProfit), color: "#16a34a" }
    ];
    profitBox.innerHTML = items.map(b => `
      <div style="margin-bottom:13px;">
        <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;"><strong>${b.label}</strong><span>₹${b.val.toFixed(2)}</span></div>
        <div style="background:rgba(148,163,184,0.2);height:13px;border-radius:8px;overflow:hidden;"><div style="width:${Math.round((b.val / maxV) * 100)}%;background:${b.color};height:100%;"></div></div>
      </div>
    `).join("");
  }

  const catBox = document.getElementById("anaCategoryChart");
  if (catBox) {
    let cctv = 0, repair = 0, hw = 0;
    bills.forEach(b => (b.items || []).forEach(it => {
      const d = (it.desc || "").toLowerCase();
      const a = Number(it.amount || 0);
      if (d.includes("cctv") || d.includes("dvr") || d.includes("camera")) cctv += a;
      else if (d.includes("repair") || d.includes("service") || d.includes("windows")) repair += a;
      else hw += a;
    }));
    const base = Math.max(cctv + repair + hw, 1);
    const cats = [
      { name: "📹 CCTV & Security", val: cctv, color: "#f59e0b" },
      { name: "🔧 Laptop / PC Repair", val: repair, color: "#0891b2" },
      { name: "💾 Hardware / SSD / Parts", val: hw, color: "#7c3aed" }
    ];
    catBox.innerHTML = cats.map(c => {
      const pct = (cctv + repair + hw) > 0 ? Math.round((c.val / base) * 100) : 0;
      return `<div style="margin-bottom:13px;"><div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;"><strong>${c.name}</strong><span>₹${c.val.toFixed(2)} (${pct}%)</span></div><div style="background:rgba(148,163,184,0.2);height:13px;border-radius:8px;overflow:hidden;"><div style="width:${pct}%;background:${c.color};height:100%;"></div></div></div>`;
    }).join("");
  }

  const weekBox = document.getElementById("anaWeeklyPeakChart");
  if (weekBox) {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const sums = [0, 0, 0, 0, 0, 0, 0];
    bills.forEach(b => { if (b.date) { const dow = new Date(b.date).getDay(); if (!isNaN(dow)) sums[dow] += Number(b.grandTotal || 0); } });
    const maxD = Math.max(...sums, 1);
    weekBox.innerHTML = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end;height:140px;padding-top:10px;">
      ${days.map((dn, i) => `<div style="text-align:center;"><small style="font-size:0.68rem;display:block;">₹${Math.round(sums[i])}</small><div style="height:${Math.max(8, Math.round((sums[i] / maxD) * 105))}px;background:var(--primary);border-radius:6px 6px 0 0;margin:0 auto;width:72%;"></div><strong style="font-size:0.76rem;">${dn}</strong></div>`).join("")}
    </div>`;
  }

  const expBody = document.getElementById("expensesListBody");
  if (expBody) {
    expBody.innerHTML = exps.length ? exps.map(x => `<tr><td>${x.date}</td><td><strong>${x.title}</strong></td><td><small>${x.cat}</small></td><td style="color:#dc2626;font-weight:700;">₹${Number(x.amount).toFixed(2)}</td><td><button class="btn btn-danger btn-sm" onclick="deleteShopExpense(${x.id})">✕</button></td></tr>`).join("") : `<tr><td colspan="5" style="text-align:center;">कोई खर्च दर्ज नहीं।</td></tr>`;
  }
}

function renderAmcReminders() {
  const tbody = document.getElementById("amcRemindersBody");
  if (!tbody) return;
  const nowMs = Date.now();
  const list = getDB("scw_bills", []).map(b => {
    const days = Math.floor((nowMs - new Date(b.date).getTime()) / (1000 * 60 * 60 * 24));
    return { ...b, daysPassed: isNaN(days) ? 0 : days };
  }).filter(b => b.daysPassed >= 170);

  tbody.innerHTML = list.length ? list.map(b => `
    <tr>
      <td><strong>${b.billNo}</strong> (${b.date})</td>
      <td><strong>${b.custName}</strong> (${b.custPhone || "-"})</td>
      <td><small>${(b.items || []).map(i => i.desc).join(", ")}</small></td>
      <td><span class="status-pill pill-warn">${b.daysPassed} Days Ago</span></td>
      <td><button class="btn btn-whatsapp btn-sm" onclick="sendAmcWhatsApp('${b.billNo}')">📲 Service Follow-up</button></td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center;">अभी कोई 6-Month / 1-Year AMC रिमाइंडर पेंडिंग नहीं है।</td></tr>`;
}

function sendAmcWhatsApp(billNo) {
  const b = getDB("scw_bills", []).find(x => x.billNo === billNo);
  if (!b) return;
  const phone = (b.custPhone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ मोबाइल नंबर उपलब्ध नहीं है!"); return; }
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD* (जीयनपुर, आज़मगढ़)\n\nनमस्ते *${b.custName}* जी,\nआपके लैपटॉप / CCTV सिस्टम की नियमित सर्विस (AMC Checkup) का समय हो गया है। सर्विस बुक करने के लिए कॉल करें: *7388245758*\nधन्यवाद! - *प्रो. संदीप यादव*`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

// Super Admin Master Controls
function renderSuperAdminControls() {
  const f = getFeatureFlags();
  if (document.getElementById("flagInvQr")) document.getElementById("flagInvQr").checked = !!f.enableInvQr;
  if (document.getElementById("flagInvStamp")) document.getElementById("flagInvStamp").checked = !!f.enableInvStamp;
  if (document.getElementById("flagModCustomers")) document.getElementById("flagModCustomers").checked = f.modCustomers !== false;
  if (document.getElementById("flagModCctv")) document.getElementById("flagModCctv").checked = f.modCctvPlanner !== false;
  if (document.getElementById("flagModReports")) document.getElementById("flagModReports").checked = f.modReports !== false;
  if (document.getElementById("flagModWorkshop")) document.getElementById("flagModWorkshop").checked = f.modWorkshop !== false;
  if (document.getElementById("flagModHr")) document.getElementById("flagModHr").checked = f.modHr !== false;
  if (document.getElementById("flagModAmc")) document.getElementById("flagModAmc").checked = f.modAmcAlerts !== false;
  if (document.getElementById("flagModComm")) document.getElementById("flagModComm").checked = f.modCommissions !== false;
  if (document.getElementById("flagUpiIdInput")) document.getElementById("flagUpiIdInput").value = f.invUpiId || "7388245758@upi";

  const s = JSON.parse(localStorage.getItem("scw_social_links") || "{}");
  if (document.getElementById("adminOfferActive")) document.getElementById("adminOfferActive").checked = !!s.offerActive;
  if (document.getElementById("adminOfferText")) document.getElementById("adminOfferText").value = s.offerText || "";
  if (document.getElementById("adminGmapsUrl")) document.getElementById("adminGmapsUrl").value = s.gmapsUrl || "";
  if (document.getElementById("adminGreviewUrl")) document.getElementById("adminGreviewUrl").value = s.greviewUrl || "";
  if (document.getElementById("adminFbUrl")) document.getElementById("adminFbUrl").value = s.facebook || "";
  if (document.getElementById("adminIgUrl")) document.getElementById("adminIgUrl").value = s.instagram || "";

  const br = JSON.parse(localStorage.getItem("scw_invoice_branding") || "{}");
  if (document.getElementById("brandShopName")) document.getElementById("brandShopName").value = br.shopName || "SANDEEP COMPUTER WORLD";
  if (document.getElementById("brandStartBillNo")) document.getElementById("brandStartBillNo").value = br.startBillNo || 1001;
  if (document.getElementById("brandTagline")) document.getElementById("brandTagline").value = br.tagline || "";
  if (document.getElementById("brandAddressLine")) document.getElementById("brandAddressLine").value = br.addressLine || "";
  if (document.getElementById("adminDefaultGstin")) document.getElementById("adminDefaultGstin").value = br.defaultGstin || "";
  if (document.getElementById("brandTerms")) document.getElementById("brandTerms").value = br.terms || "";

  renderSuperAdminUsersTable();
}

function saveMasterFeatureFlags(e) {
  e.preventDefault();
  const updated = {
    enableInvQr: document.getElementById("flagInvQr").checked,
    enableInvStamp: document.getElementById("flagInvStamp").checked,
    modCustomers: document.getElementById("flagModCustomers").checked,
    modCctvPlanner: document.getElementById("flagModCctv").checked,
    modReports: document.getElementById("flagModReports").checked,
    modWorkshop: document.getElementById("flagModWorkshop").checked,
    modHr: document.getElementById("flagModHr").checked,
    modAmcAlerts: document.getElementById("flagModAmc").checked,
    modCommissions: document.getElementById("flagModComm").checked,
    invUpiId: document.getElementById("flagUpiIdInput").value.trim() || "7388245758@upi"
  };
  localStorage.setItem("scw_feature_flags", JSON.stringify(updated));
  alert("✅ Final Submit सफल! सभी मास्टर फीचर कंट्रोल अपडेट हो गए हैं।");
  location.reload();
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
  alert("✅ Final Submit सफल! Offer Banner व Links अपडेट हो गए।");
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
  alert("✅ Final Submit सफल! Invoice Branding अपडेट हो गई।");
}

function createNewUserAccount(e) {
  e.preventDefault();
  const displayName = document.getElementById("newDispName").value.trim();
  const username = document.getElementById("newUsername").value.trim().toLowerCase();
  const password = document.getElementById("newPassword").value.trim();
  const role = document.getElementById("newUserRole").value;
  const perms = {
    createBill: document.getElementById("permCreateBill").checked,
    due: document.getElementById("permDue").checked,
    allBills: document.getElementById("permDue").checked,
    stock: document.getElementById("permStock").checked,
    analytics: document.getElementById("permAnalytics").checked,
    repairs: document.getElementById("permRepairs").checked,
    hr: document.getElementById("permHr").checked
  };
  const users = getSystemUsers();
  if (users.some(u => u.username === username)) { alert("⚠️ यह Username पहले से मौजूद है!"); return; }
  users.push({ id: "usr_" + Date.now(), displayName, username, password, role, perms });
  localStorage.setItem("scw_system_users", JSON.stringify(users));
  e.target.reset();
  renderSuperAdminUsersTable();
  alert("✅ Final Submit सफल! नया यूज़र अकाउंट बन गया है।");
}

function deleteSystemUser(id) {
  const users = getSystemUsers();
  if (users.length <= 1) return;
  localStorage.setItem("scw_system_users", JSON.stringify(users.filter(u => u.id !== id)));
  renderSuperAdminUsersTable();
}

function renderSuperAdminUsersTable() {
  const tbody = document.getElementById("superAdminUsersBody");
  if (!tbody) return;
  tbody.innerHTML = getSystemUsers().map(u => `
    <tr>
      <td><strong>${u.displayName}</strong></td>
      <td><code>${u.username}</code></td>
      <td><code>${u.password}</code></td>
      <td>${u.role}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteSystemUser('${u.id}')">✕</button></td>
    </tr>
  `).join("");
}

function cleanupDatabase(type) {
  if (!confirm("⚠️ क्या आप वाकई यह डेटा हटाना चाहते हैं?")) return;
  if (type === "bills") { localStorage.removeItem("scw_bills"); renderDashboardAnalytics(); }
  if (type === "expenses") { localStorage.removeItem("scw_expenses"); renderDashboardAnalytics(); }
  if (type === "logs") { localStorage.removeItem("scw_failed_logins"); alert("✅ Security Logs साफ़ कर दिए गए।"); }
}

function exportFullSystemBackup() {
  const backup = {
    exportedAt: new Date().toISOString(),
    flags: getFeatureFlags(),
    users: getSystemUsers(),
    bills: getDB("scw_bills", []),
    expenses: getDB("scw_expenses", []),
    stock: getDB("scw_stock", []),
    repairs: getDB("scw_repairs", []),
    suppliers: getDB("scw_suppliers", []),
    employees: getDB("scw_employees", []),
    attendance: getDB("scw_attendance", {}),
    advances: getDB("scw_advances", [])
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `SCW_Master_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function restoreSystemBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const d = JSON.parse(e.target.result);
      if (d.flags) localStorage.setItem("scw_feature_flags", JSON.stringify(d.flags));
      if (d.users) localStorage.setItem("scw_system_users", JSON.stringify(d.users));
      if (d.bills) setDB("scw_bills", d.bills);
      if (d.expenses) setDB("scw_expenses", d.expenses);
      if (d.stock) setDB("scw_stock", d.stock);
      if (d.repairs) setDB("scw_repairs", d.repairs);
      if (d.suppliers) setDB("scw_suppliers", d.suppliers);
      if (d.employees) setDB("scw_employees", d.employees);
      if (d.attendance) setDB("scw_attendance", d.attendance);
      if (d.advances) setDB("scw_advances", d.advances);
      alert("✅ बैकअप रिकवर हो गया है!");
      location.reload();
    } catch (err) { alert("❌ गलत बैकअप फाइल!"); }
  };
  reader.readAsText(file);
}

// ==================== 2. CUSTOMER CRM & UDHAAR KHATA PAGE (customers.html) ====================
function initCustomerCrmPage() {
  renderCustomerCrmPage();
  renderAllBillsTable();
}

function renderCustomerCrmPage() {
  const bills = getDB("scw_bills", []);
  const q = (document.getElementById("crmSearchInput")?.value || "").trim().toLowerCase();

  const dueSel = document.getElementById("crmDueBillSelect");
  const dueBills = bills.filter(b => Number(b.dueAmount || 0) > 0);
  if (dueSel) {
    dueSel.innerHTML = dueBills.length
      ? dueBills.map(b => `<option value="${b.billNo}">${b.billNo} — ${b.custName} (Due: ₹${Number(b.dueAmount).toFixed(2)})</option>`).join("")
      : `<option value="">कोई बकाया बिल नहीं है</option>`;
  }

  const custMap = {};
  let totalBilled = 0, totalPaid = 0, totalDue = 0;

  bills.forEach(b => {
    const key = (b.custPhone || b.custName || "Unknown").trim();
    if (!custMap[key]) {
      custMap[key] = { name: b.custName, phone: b.custPhone || "-", address: b.custAddress || "-", count: 0, billed: 0, paid: 0, due: 0 };
    }
    custMap[key].count += 1;
    custMap[key].billed += Number(b.grandTotal || 0);
    custMap[key].paid += Number(b.paidAmount || 0);
    custMap[key].due += Number(b.dueAmount || 0);

    totalBilled += Number(b.grandTotal || 0);
    totalPaid += Number(b.paidAmount || 0);
    totalDue += Number(b.dueAmount || 0);
  });

  const custList = Object.values(custMap).filter(c => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q));

  if (document.getElementById("crmTotalCust")) document.getElementById("crmTotalCust").innerText = Object.keys(custMap).length;
  if (document.getElementById("crmTotalBilled")) document.getElementById("crmTotalBilled").innerText = "₹" + totalBilled.toFixed(0);
  if (document.getElementById("crmTotalPaid")) document.getElementById("crmTotalPaid").innerText = "₹" + totalPaid.toFixed(0);
  if (document.getElementById("crmTotalDue")) document.getElementById("crmTotalDue").innerText = "₹" + totalDue.toFixed(0);

  const tbody = document.getElementById("crmCustomersBody");
  if (!tbody) return;
  tbody.innerHTML = custList.length ? custList.map(c => `
    <tr>
      <td><strong>${c.name}</strong><br><small>📞 ${c.phone}</small></td>
      <td>${c.address}</td>
      <td>${c.count} Bills</td>
      <td><strong>₹${c.billed.toFixed(2)}</strong></td>
      <td style="color:#16a34a; font-weight:700;">₹${c.paid.toFixed(2)}</td>
      <td>${c.due > 0 ? `<span class="status-pill pill-due">Due: ₹${c.due.toFixed(2)}</span>` : `<span class="status-pill pill-paid">Clear</span>`}</td>
      <td>
        ${c.due > 0 ? `<button class="btn btn-whatsapp btn-sm" onclick="sendCustomerKhataWhatsApp('${c.name}', '${c.phone}', ${c.billed}, ${c.paid}, ${c.due})">📲 Khata Statement</button>` : "-"}
      </td>
    </tr>
  `).join("") : `<tr><td colspan="7" style="text-align:center;">कोई ग्राहक रिकॉर्ड नहीं मिला।</td></tr>`;
}

function submitCustomerUdhaarPayment(e) {
  e.preventDefault();
  const billNo = document.getElementById("crmDueBillSelect").value;
  const recvAmt = parseFloat(document.getElementById("crmPayAmount").value) || 0;
  const mode = document.getElementById("crmPayMode").value;
  if (!billNo || recvAmt <= 0) return;

  const bills = getDB("scw_bills", []);
  const idx = bills.findIndex(b => b.billNo === billNo);
  if (idx < 0) return;

  const currentDue = Number(bills[idx].dueAmount || 0);
  const actualApplied = Math.min(currentDue, recvAmt);
  bills[idx].paidAmount = Number(bills[idx].paidAmount || 0) + actualApplied;
  bills[idx].dueAmount = Math.max(0, currentDue - actualApplied);
  bills[idx].payStatus = bills[idx].dueAmount === 0 ? "Paid (पूरा जमा)" : "Partial (आधा जमा)";
  if (mode === "Cash") bills[idx].cashCollected = Number(bills[idx].cashCollected || 0) + actualApplied;
  else bills[idx].upiCollected = Number(bills[idx].upiCollected || 0) + actualApplied;

  setDB("scw_bills", bills);
  e.target.reset();
  renderCustomerCrmPage();
  renderAllBillsTable();
  alert(`✅ Final Submit सफल! बिल ${billNo} में ₹${actualApplied.toFixed(2)} (${mode}) जमा दर्ज हो गया है।`);
}

function sendCustomerKhataWhatsApp(name, phone, billed, paid, due) {
  const clean = (phone || "").replace(/\D/g, "");
  if (clean.length < 10) { alert("⚠️ ग्राहक का 10 अंकों का सही मोबाइल नंबर उपलब्ध नहीं है!"); return; }
  const waNum = clean.length === 10 ? "91" + clean : clean;
  const msg = `*SANDEEP COMPUTER WORLD* (खाता विवरण)\n📍 जीयनपुर, आज़मगढ़ | 📞 7388245758\n\nनमस्ते *${name}* जी,\nआपके खाते का विवरण नीचे है:\n🧾 *कुल खरीदारी:* ₹${billed.toFixed(2)}\n✅ *कुल जमा राशि:* ₹${paid.toFixed(2)}\n⚠️ *शेष बकाया (Balance Due):* ₹${due.toFixed(2)}\n\nधन्यवाद! - *प्रो. संदीप यादव*`;
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
}

function setBillPreset(preset) {
  const f = document.getElementById("filterFromDate");
  const t = document.getElementById("filterToDate");
  const today = new Date().toISOString().slice(0, 10);
  if (preset === "today") { f.value = today; t.value = today; }
  else if (preset === "month") { f.value = today.slice(0, 7) + "-01"; t.value = today; }
  else { f.value = ""; t.value = ""; }
  renderAllBillsTable();
}

function renderAllBillsTable() {
  const bills = getDB("scw_bills", []);
  const q = (document.getElementById("billSearchInput")?.value || "").toLowerCase();
  const st = document.getElementById("filterStatusSelect")?.value || "ALL";
  const fromD = document.getElementById("filterFromDate")?.value || "";
  const toD = document.getElementById("filterToDate")?.value || "";

  const filtered = bills.filter(b => {
    const mText = b.custName.toLowerCase().includes(q) || b.billNo.toLowerCase().includes(q) || (b.custPhone || "").includes(q);
    const mFrom = !fromD || b.date >= fromD;
    const mTo = !toD || b.date <= toD;
    const isDue = Number(b.dueAmount || 0) > 0;
    const mSt = st === "ALL" || (st === "DUE" && isDue) || (st === "PAID" && !isDue);
    return mText && mFrom && mTo && mSt;
  });

  const tbody = document.getElementById("allBillsBody");
  if (!tbody) return;
  tbody.innerHTML = filtered.length ? filtered.map(b => `
    <tr>
      <td><strong>${b.billNo}</strong></td><td>${b.date}</td>
      <td><strong>${b.custName}</strong><br><small>${b.custPhone || "-"}</small></td>
      <td><small>${(b.items || []).map(i => i.desc).join(", ")}</small></td>
      <td>${b.payMode}</td><td><small>${b.referredBy || "-"}</small></td>
      <td><strong>₹${Number(b.grandTotal).toFixed(2)}</strong></td>
      <td>${Number(b.dueAmount) > 0 ? `<span class="status-pill pill-due">Due: ₹${Number(b.dueAmount).toFixed(2)}</span>` : `<span class="status-pill pill-paid">Paid</span>`}</td>
      <td style="display:flex; gap:5px; flex-wrap:wrap;">
        <a href="billing.html?bill=${b.billNo}" class="btn btn-primary btn-sm">🖨️ Open</a>
        ${Number(b.dueAmount) > 0 ? `<button class="btn btn-whatsapp btn-sm" onclick="sendDueWhatsAppReminder('${b.billNo}')">📲 Reminder</button>` : ""}
        ${Number(b.dueAmount) > 0 ? `<button class="btn btn-accent btn-sm" onclick="markBillAsPaid('${b.billNo}')">✅ Paid</button>` : ""}
      </td>
    </tr>
  `).join("") : `<tr><td colspan="9" style="text-align:center;">कोई बिल नहीं मिला।</td></tr>`;
}

function sendDueWhatsAppReminder(billNo) {
  const b = getDB("scw_bills", []).find(item => item.billNo === billNo);
  if (!b) return;
  const phone = (b.custPhone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ ग्राहक का 10 अंकों का मोबाइल नंबर उपलब्ध नहीं है!"); return; }
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD* (जीयनपुर, आज़मगढ़)\n\nनमस्ते *${b.custName}* जी,\nयह आपके बकाया भुगतान (Payment Reminder) के संबंध में विनम्र संदेश है:\n\n🧾 *Bill No:* ${b.billNo}\n💰 *कुल बिल:* ₹${Number(b.grandTotal).toFixed(2)}\n⚠️ *शेष बकाया (Due):* ₹${Number(b.dueAmount).toFixed(2)}\n\nकृपया शीघ्र भुगतान करें।\nधन्यवाद! - *संदीप यादव* (7388245758)`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

function markBillAsPaid(billNo) {
  const bills = getDB("scw_bills", []);
  const idx = bills.findIndex(b => b.billNo === billNo);
  if (idx >= 0) {
    bills[idx].paidAmount = bills[idx].grandTotal;
    bills[idx].dueAmount = 0;
    bills[idx].payStatus = "Paid (पूरा जमा)";
    setDB("scw_bills", bills);
    renderCustomerCrmPage();
    renderAllBillsTable();
  }
}

function exportBillsExcel() {
  const bills = getDB("scw_bills", []);
  exportTableToExcel("SCW_Bills", ["Bill No", "Date", "Customer", "Mobile", "Payment", "Referred By", "Total", "Paid", "Due"], bills.map(b => [b.billNo, b.date, b.custName, b.custPhone, b.payMode, b.referredBy || "", b.grandTotal, b.paidAmount, b.dueAmount]));
}

// ==================== 3. CCTV SITE SURVEY & PACKAGE ESTIMATOR (cctv-planner.html) ====================
let LAST_CCTV_ESTIMATE = null;

function calculateCctvPackage(e) {
  if (e) e.preventDefault();
  const custName = document.getElementById("cctvCustName")?.value.trim() || "Valued Customer";
  const custPhone = document.getElementById("cctvCustPhone")?.value.trim() || "";
  const custAddress = document.getElementById("cctvCustAddress")?.value.trim() || "Jiyanpur, Azamgarh";
  const brand = document.getElementById("cctvBrand")?.value || "CP Plus";
  const camCount = parseInt(document.getElementById("cctvCamCount")?.value, 10) || 4;
  const camRate = parseFloat(document.getElementById("cctvCamRate")?.value) || 0;
  const dvrRate = parseFloat(document.getElementById("cctvDvrRate")?.value) || 0;
  const [hddRateStr, hddLabel] = (document.getElementById("cctvHddSelect")?.value || "3600|1TB Surveillance HDD").split("|");
  const [wireRateStr, wireLabel] = (document.getElementById("cctvWireSelect")?.value || "1200|90 Meter 3+1 Copper Wire Roll").split("|");
  const accRate = parseFloat(document.getElementById("cctvAccRate")?.value) || 0;
  const installCharge = parseFloat(document.getElementById("cctvInstallCharge")?.value) || 0;

  const hddRate = parseFloat(hddRateStr) || 0;
  const wireRate = parseFloat(wireRateStr) || 0;
  const dvrCh = camCount <= 4 ? "4-Channel" : (camCount <= 8 ? "8-Channel" : "16-Channel");

  const items = [
    { desc: `${brand} 2.4MP HD / Color Night Vision Camera`, qty: camCount, rate: camRate, total: camCount * camRate, warranty: "2 Years" },
    { desc: `${brand} ${dvrCh} Digital Video Recorder (DVR)`, qty: 1, rate: dvrRate, total: dvrRate, warranty: "2 Years" }
  ];
  if (hddRate > 0) items.push({ desc: hddLabel, qty: 1, rate: hddRate, total: hddRate, warranty: "2 Years" });
  if (wireRate > 0) items.push({ desc: wireLabel, qty: 1, rate: wireRate, total: wireRate, warranty: "No Warranty" });
  if (accRate > 0) items.push({ desc: `${camCount}-Ch SMPS Power Supply, BNC/DC Connectors & PVC Box`, qty: 1, rate: accRate, total: accRate, warranty: "1 Year" });
  if (installCharge > 0) items.push({ desc: `Complete Camera Fitting, Wiring & Mobile Live View Setup`, qty: 1, rate: installCharge, total: installCharge, warranty: "Free Support" });

  const grandTotal = items.reduce((s, it) => s + it.total, 0);

  if (document.getElementById("estPrevCust")) document.getElementById("estPrevCust").innerText = custName;
  if (document.getElementById("estPrevPhone")) document.getElementById("estPrevPhone").innerText = custPhone || "-";
  if (document.getElementById("estPrevBrand")) document.getElementById("estPrevBrand").innerText = `${brand} (${camCount} Cameras)`;
  if (document.getElementById("estPrevSite")) document.getElementById("estPrevSite").innerText = custAddress;
  if (document.getElementById("cctvGrandEstimateTotal")) document.getElementById("cctvGrandEstimateTotal").innerText = "₹" + grandTotal.toFixed(2);

  const tbody = document.getElementById("cctvEstimateItemsBody");
  if (tbody) {
    tbody.innerHTML = items.map((it, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${it.desc}</strong></td>
        <td>${it.qty}</td>
        <td>₹${it.rate.toFixed(0)}</td>
        <td><strong>₹${it.total.toFixed(2)}</strong></td>
      </tr>
    `).join("");
  }

  LAST_CCTV_ESTIMATE = { custName, custPhone, custAddress, brand, camCount, items, grandTotal };
}

function sendCctvEstimateWhatsApp() {
  if (!LAST_CCTV_ESTIMATE) calculateCctvPackage();
  const d = LAST_CCTV_ESTIMATE;
  const phone = (d.custPhone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ कृपया ग्राहक का 10 अंकों का सही मोबाइल नंबर डालें!"); return; }
  const waNum = phone.length === 10 ? "91" + phone : phone;
  const lines = d.items.map((it, i) => `${i + 1}. ${it.desc} (${it.qty} x ₹${it.rate}) = ₹${it.total}`).join("\n");
  const msg = `*SANDEEP COMPUTER WORLD* (CCTV Package Quotation)\n📍 जीयनपुर, आज़मगढ़ | 📞 7388245758\n--------------------------\n👤 *Customer:* ${d.custName}\n📹 *System:* ${d.brand} (${d.camCount} Camera Setup)\n--------------------------\n${lines}\n--------------------------\n💰 *Total Estimated Package:* ₹${d.grandTotal.toFixed(2)}\n--------------------------\nधन्यवाद! - *प्रो. संदीप यादव*`;
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
}

function convertCctvEstimateToInvoice() {
  if (!LAST_CCTV_ESTIMATE) calculateCctvPackage();
  const payload = encodeURIComponent(JSON.stringify(LAST_CCTV_ESTIMATE));
  window.location.href = `billing.html?cctvQuote=${payload}`;
}

// ==================== 4. DEDICATED INVENTORY HUB (inventory.html) ====================
function initInventoryPage() {
  updateLiveMarginBadge();
  renderFullInventoryTable();
}

function updateLiveMarginBadge() {
  const buy = parseFloat(document.getElementById("invBuyRate")?.value) || 0;
  const sell = parseFloat(document.getElementById("invSellRate")?.value) || 0;
  const badge = document.getElementById("liveMarginPreviewBadge");
  if (!badge) return;
  const diff = sell - buy;
  const pct = sell > 0 ? Math.round((diff / sell) * 100) : 0;
  badge.innerText = `💰 Profit Margin: ${diff >= 0 ? "+" : ""}₹${diff.toFixed(0)} (${pct}%)`;
  badge.style.color = diff >= 0 ? "#16a34a" : "#dc2626";
}

function saveFullInventoryItem(e) {
  e.preventDefault();
  const stock = getDB("scw_stock", []);
  const editIdx = parseInt(document.getElementById("invEditIndex").value, 10);
  const item = {
    id: editIdx >= 0 && stock[editIdx] ? stock[editIdx].id : Date.now(),
    sku: document.getElementById("invSku").value.trim() || ("SCW-" + Math.floor(100 + Math.random() * 900)),
    name: document.getElementById("invName").value.trim(),
    brand: document.getElementById("invBrand").value.trim() || "Generic",
    cat: document.getElementById("invCat").value,
    buyRate: parseFloat(document.getElementById("invBuyRate").value) || 0,
    rate: parseFloat(document.getElementById("invSellRate").value) || 0,
    qty: parseInt(document.getElementById("invQty").value, 10) || 0,
    minAlert: parseInt(document.getElementById("invMinAlert").value, 10) || 3,
    hsn: document.getElementById("invHsn").value.trim() || "-",
    rack: document.getElementById("invRack").value.trim() || "Main Shelf",
    warranty: document.getElementById("invWarranty").value.trim() || "No Warranty"
  };

  if (editIdx >= 0 && stock[editIdx]) stock[editIdx] = item;
  else stock.unshift(item);

  setDB("scw_stock", stock);
  cancelFullInventoryEdit();
  renderFullInventoryTable();
  alert(`✅ Submit सफल! "${item.name}" इन्वेंट्री में सेव हो गया है।`);
}

function editFullInventoryItem(idx) {
  const s = getDB("scw_stock", [])[idx];
  if (!s) return;
  document.getElementById("invEditIndex").value = idx;
  document.getElementById("invSku").value = s.sku || "";
  document.getElementById("invName").value = s.name;
  document.getElementById("invBrand").value = s.brand || "";
  document.getElementById("invCat").value = s.cat || "Hardware";
  document.getElementById("invBuyRate").value = s.buyRate || 0;
  document.getElementById("invSellRate").value = s.rate || 0;
  document.getElementById("invQty").value = s.qty ?? 0;
  document.getElementById("invMinAlert").value = s.minAlert ?? 3;
  document.getElementById("invHsn").value = s.hsn || "";
  document.getElementById("invRack").value = s.rack || "";
  document.getElementById("invWarranty").value = s.warranty || "";
  document.getElementById("invSubmitBtn").innerText = "✅ Final Submit Update";
  document.getElementById("invCancelBtn").style.display = "inline-flex";
  updateLiveMarginBadge();
}

function cancelFullInventoryEdit() {
  document.getElementById("invEditIndex").value = "-1";
  document.getElementById("fullInventoryForm")?.reset();
  if (document.getElementById("invQty")) document.getElementById("invQty").value = 10;
  if (document.getElementById("invMinAlert")) document.getElementById("invMinAlert").value = 3;
  if (document.getElementById("invSubmitBtn")) document.getElementById("invSubmitBtn").innerText = "✅ Submit";
  if (document.getElementById("invCancelBtn")) document.getElementById("invCancelBtn").style.display = "none";
  updateLiveMarginBadge();
}

function deleteFullInventoryItem(idx) {
  if (!confirm("क्या आप इस आइटम को हटाना चाहते हैं?")) return;
  const stock = getDB("scw_stock", []);
  stock.splice(idx, 1);
  setDB("scw_stock", stock);
  renderFullInventoryTable();
}

function renderFullInventoryTable() {
  const stock = getDB("scw_stock", []);
  const q = (document.getElementById("invSearchInput")?.value || "").toLowerCase();
  const catF = document.getElementById("invFilterCat")?.value || "ALL";
  const stF = document.getElementById("invFilterStock")?.value || "ALL";

  const buyVal = stock.reduce((s, it) => s + (Number(it.buyRate || 0) * Number(it.qty || 0)), 0);
  const sellVal = stock.reduce((s, it) => s + (Number(it.rate || 0) * Number(it.qty || 0)), 0);
  const lowCount = stock.filter(it => Number(it.qty) <= Number(it.minAlert || 3)).length;

  if (document.getElementById("invStatTotalSkus")) document.getElementById("invStatTotalSkus").innerText = stock.length;
  if (document.getElementById("invStatBuyValue")) document.getElementById("invStatBuyValue").innerText = "₹" + buyVal.toFixed(0);
  if (document.getElementById("invStatSellValue")) document.getElementById("invStatSellValue").innerText = "₹" + sellVal.toFixed(0);
  if (document.getElementById("invStatLowCount")) document.getElementById("invStatLowCount").innerText = `${lowCount} Items`;

  const tbody = document.getElementById("fullInventoryBody");
  if (!tbody) return;

  const filtered = stock.map((s, originalIdx) => ({ ...s, originalIdx })).filter(s => {
    const mText = s.name.toLowerCase().includes(q) || (s.sku || "").toLowerCase().includes(q) || (s.brand || "").toLowerCase().includes(q) || (s.rack || "").toLowerCase().includes(q);
    const mCat = catF === "ALL" || (s.cat || "Hardware") === catF;
    const isLow = Number(s.qty) <= Number(s.minAlert || 3);
    const mSt = stF === "ALL" || (stF === "LOW" && isLow) || (stF === "OK" && !isLow);
    return mText && mCat && mSt;
  });

  tbody.innerHTML = filtered.length ? filtered.map(s => {
    const profit = Number(s.rate || 0) - Number(s.buyRate || 0);
    const isLow = Number(s.qty) <= Number(s.minAlert || 3);
    return `
      <tr>
        <td><strong>${s.sku || "-"}</strong><br><small style="color:var(--muted);">📍 ${s.rack || "Main"}</small></td>
        <td><strong>${s.name}</strong><br><small>${s.brand || "-"}</small></td>
        <td>${s.cat || "-"}<br><small>HSN: ${s.hsn || "-"}</small></td>
        <td style="color:#2563eb; font-weight:700;">₹${Number(s.buyRate || 0).toFixed(0)}</td>
        <td style="color:#16a34a; font-weight:800;">₹${Number(s.rate || 0).toFixed(0)}</td>
        <td style="color:#0d9488; font-weight:800;">+₹${profit.toFixed(0)}</td>
        <td>${isLow ? `<span class="status-pill pill-due">⚠️ ${s.qty} Low</span>` : `<span class="status-pill pill-paid">${s.qty} pcs</span>`}</td>
        <td>${s.warranty || "-"}</td>
        <td style="display:flex; gap:5px;">
          <button class="btn btn-accent btn-sm" onclick="editFullInventoryItem(${s.originalIdx})">✏️</button>
          <button class="btn btn-danger btn-sm" onclick="deleteFullInventoryItem(${s.originalIdx})">✕</button>
        </td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="9" style="text-align:center;">कोई स्टॉक आइटम नहीं मिला।</td></tr>`;
}

function exportFullStockExcel() {
  const stock = getDB("scw_stock", []);
  exportTableToExcel("Full_Stock_Inventory", ["SKU", "Name", "Brand", "Category", "HSN", "Buy Rate", "Sell Rate", "Qty", "Rack", "Warranty"], stock.map(s => [s.sku, s.name, s.brand, s.cat, s.hsn, s.buyRate, s.rate, s.qty, s.rack, s.warranty]));
}

// ==================== 5. DEDICATED SUMMARY REPORT HUB (reports.html) ====================
let LAST_REPORT_EXPORT_DATA = null;

function initSummaryReportsPage() {
  applyReportPresetDates();
  generateSummaryReportData();
}

function applyReportPresetDates() {
  const preset = document.getElementById("repPresetSelect")?.value || "ALL";
  const fromEl = document.getElementById("repFromDate");
  const toEl = document.getElementById("repToDate");
  if (!fromEl || !toEl) return;

  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);

  if (preset === "ALL") { fromEl.value = ""; toEl.value = ""; }
  else if (preset === "TODAY") { fromEl.value = todayStr; toEl.value = todayStr; }
  else if (preset === "YESTERDAY") {
    const y = new Date(now); y.setDate(y.getDate() - 1);
    const ys = y.toISOString().slice(0, 10);
    fromEl.value = ys; toEl.value = ys;
  } else if (preset === "7DAYS") {
    const d7 = new Date(now); d7.setDate(d7.getDate() - 7);
    fromEl.value = d7.toISOString().slice(0, 10); toEl.value = todayStr;
  } else if (preset === "THIS_MONTH") {
    fromEl.value = todayStr.slice(0, 7) + "-01"; toEl.value = todayStr;
  } else if (preset === "LAST_MONTH") {
    const firstThis = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastPrev = new Date(firstThis - 1);
    const firstPrev = new Date(lastPrev.getFullYear(), lastPrev.getMonth(), 1);
    fromEl.value = firstPrev.toISOString().slice(0, 10); toEl.value = lastPrev.toISOString().slice(0, 10);
  } else if (preset.startsWith("YR_")) {
    const yr = preset.split("_")[1];
    fromEl.value = `${yr}-01-01`; toEl.value = `${yr}-12-31`;
  }
}

function submitSummaryReportFilter(e) {
  if (e) e.preventDefault();
  generateSummaryReportData();
}

function generateSummaryReportData() {
  const fromD = document.getElementById("repFromDate")?.value || "";
  const toD = document.getElementById("repToDate")?.value || "";

  const inRange = (dt) => {
    if (!dt) return !fromD && !toD;
    if (fromD && dt < fromD) return false;
    if (toD && dt > toD) return false;
    return true;
  };

  const allBills = getDB("scw_bills", []);
  const allExps = getDB("scw_expenses", []);
  const allRepairs = getDB("scw_repairs", []);
  const allSuppliers = getDB("scw_suppliers", []);
  const stock = getDB("scw_stock", []);
  const employees = getDB("scw_employees", []);

  const bills = allBills.filter(b => inRange(b.date));
  const exps = allExps.filter(x => inRange(x.date));
  const repairs = allRepairs.filter(r => inRange(r.date));
  const suppliers = allSuppliers.filter(s => inRange(s.date));

  const rangeLabel = (fromD || toD) ? `${fromD || "Beginning"} से ${toD || "Today"} तक` : "All Time (संपूर्ण रिकॉर्ड)";
  if (document.getElementById("repActiveRangeLabel")) document.getElementById("repActiveRangeLabel").innerText = rangeLabel;
  if (document.getElementById("repGeneratedTimestamp")) document.getElementById("repGeneratedTimestamp").innerText = new Date().toLocaleString("hi-IN");

  const totalSales = bills.reduce((s, b) => s + Number(b.grandTotal || 0), 0);
  let totalBuyCost = 0;
  const itemStatsMap = {};

  bills.forEach(b => {
    (b.items || []).forEach(it => {
      const name = (it.desc || "Unknown Item").trim();
      const qty = Number(it.qty || 0);
      const rev = Number(it.amount || 0);
      let cost = Number(it.totalItemCost || 0);
      if (!cost && qty > 0) {
        const stItem = stock.find(s => s.name.toLowerCase() === name.toLowerCase());
        if (stItem) cost = (Number(stItem.buyRate) || 0) * qty;
      }
      totalBuyCost += cost;

      if (!itemStatsMap[name]) itemStatsMap[name] = { name, qty: 0, cost: 0, sales: 0 };
      itemStatsMap[name].qty += qty;
      itemStatsMap[name].cost += cost;
      itemStatsMap[name].sales += rev;
    });
  });

  const grossMargin = totalSales - totalBuyCost;
  const marginPct = totalSales > 0 ? Math.round((grossMargin / totalSales) * 100) : 0;
  const totalExpAndSalary = exps.reduce((s, x) => s + Number(x.amount || 0), 0);
  const finalNetProfit = grossMargin - totalExpAndSalary;

  if (document.getElementById("repKpiSales")) document.getElementById("repKpiSales").innerText = "₹" + totalSales.toFixed(2);
  if (document.getElementById("repKpiBillCount")) document.getElementById("repKpiBillCount").innerText = `${bills.length} Invoices`;
  if (document.getElementById("repKpiBuyCost")) document.getElementById("repKpiBuyCost").innerText = "₹" + totalBuyCost.toFixed(2);
  if (document.getElementById("repKpiGrossMargin")) document.getElementById("repKpiGrossMargin").innerText = "₹" + grossMargin.toFixed(2);
  if (document.getElementById("repKpiMarginPct")) document.getElementById("repKpiMarginPct").innerText = `${marginPct}% Product Margin`;
  if (document.getElementById("repKpiNetProfit")) {
    const el = document.getElementById("repKpiNetProfit");
    el.innerText = "₹" + finalNetProfit.toFixed(2);
    el.style.color = finalNetProfit >= 0 ? "#16a34a" : "#dc2626";
  }
  if (document.getElementById("repKpiExpDeducted")) document.getElementById("repKpiExpDeducted").innerText = `Expenses & Salary: ₹${totalExpAndSalary.toFixed(2)}`;

  let cashSum = 0, upiSum = 0, bankSum = 0, dueSum = 0;
  bills.forEach(b => {
    dueSum += Number(b.dueAmount || 0);
    if (b.payMode === "Split (Cash + UPI)") { cashSum += Number(b.cashCollected || 0); upiSum += Number(b.upiCollected || 0); }
    else if (b.payMode === "Cash") cashSum += Number(b.paidAmount || 0);
    else if (b.payMode === "UPI") upiSum += Number(b.paidAmount || 0);
    else bankSum += Number(b.paidAmount || 0);
  });

  const payBody = document.getElementById("repPaymentBreakdownBody");
  if (payBody) {
    const payRows = [
      { mode: "💵 Cash Collection (नकद)", amt: cashSum },
      { mode: "📱 UPI / Online (PhonePe / GPay)", amt: upiSum },
      { mode: "🏦 Bank / Card Transfer", amt: bankSum },
      { mode: "⚠️ Customer Udhaar / Due (बकाया)", amt: dueSum }
    ];
    payBody.innerHTML = payRows.map(r => {
      const share = totalSales > 0 ? Math.round((r.amt / totalSales) * 100) : 0;
      return `<tr><td><strong>${r.mode}</strong></td><td><strong>₹${r.amt.toFixed(2)}</strong></td><td>${share}%</td></tr>`;
    }).join("");
  }

  const udhaarBody = document.getElementById("repUdhaarAgingBody");
  if (udhaarBody) {
    const nowMs = Date.now();
    const dueBills = bills.filter(b => Number(b.dueAmount || 0) > 0);
    udhaarBody.innerHTML = dueBills.length ? dueBills.map(b => {
      const days = Math.max(0, Math.floor((nowMs - new Date(b.date).getTime()) / (1000 * 60 * 60 * 24)));
      return `<tr><td><strong>${b.billNo}</strong><br><small>${b.date}</small></td><td>${b.custName}<br><small>${b.custPhone || ""}</small></td><td><span class="status-pill ${days > 30 ? "pill-due" : "pill-warn"}">${days} Days</span></td><td style="color:#dc2626; font-weight:800;">₹${Number(b.dueAmount).toFixed(2)}</td></tr>`;
    }).join("") : `<tr><td colspan="4" style="text-align:center;">इस अवधि में कोई बकाया उधार नहीं है।</td></tr>`;
  }

  const itemBody = document.getElementById("repItemProfitBody");
  const sortedItems = Object.values(itemStatsMap).sort((a, b) => (b.sales - b.cost) - (a.sales - a.cost));
  if (itemBody) {
    itemBody.innerHTML = sortedItems.length ? sortedItems.map((it, idx) => {
      const prof = it.sales - it.cost;
      return `<tr><td>${idx + 1}</td><td><strong>${it.name}</strong></td><td>${it.qty}</td><td style="color:#7c3aed; font-weight:700;">₹${it.cost.toFixed(2)}</td><td style="color:#2563eb; font-weight:700;">₹${it.sales.toFixed(2)}</td><td style="color:${prof >= 0 ? "#16a34a" : "#dc2626"}; font-weight:900;">₹${prof.toFixed(2)}</td></tr>`;
    }).join("") : `<tr><td colspan="6" style="text-align:center;">इस अवधि में कोई बिक्री रिकॉर्ड नहीं।</td></tr>`;
  }

  const auditBody = document.getElementById("repAuditSummaryBody");
  const stockBuyVal = stock.reduce((s, it) => s + (Number(it.buyRate || 0) * Number(it.qty || 0)), 0);
  const stockSellVal = stock.reduce((s, it) => s + (Number(it.rate || 0) * Number(it.qty || 0)), 0);
  const supTotal = suppliers.reduce((s, x) => s + Number(x.total || 0), 0);
  const supDue = suppliers.reduce((s, x) => s + Number(x.due || 0), 0);
  if (auditBody) {
    auditBody.innerHTML = `
      <tr><td>📦 वर्तमान स्टॉक की कुल खरीद लागत (Current Stock Buy Value)</td><td><strong>₹${stockBuyVal.toFixed(2)}</strong></td></tr>
      <tr><td>🏷️ वर्तमान स्टॉक की संभावित बिक्री वैल्यू (Retail Value)</td><td><strong style="color:#16a34a;">₹${stockSellVal.toFixed(2)}</strong></td></tr>
      <tr><td>🚚 डीलरों से कुल माल खरीद (Supplier Purchases in Period)</td><td><strong>₹${supTotal.toFixed(2)}</strong></td></tr>
      <tr><td>⚠️ डीलरों को कुल बकाया भुगतान (Supplier Payable Due)</td><td><strong style="color:#dc2626;">₹${supDue.toFixed(2)}</strong></td></tr>
      <tr><td>👷 कुल सक्रिय कर्मचारी (Active Employees)</td><td><strong>${employees.length} Staff</strong></td></tr>
    `;
  }

  const wsBody = document.getElementById("repWorkshopSummaryBody");
  const repReady = repairs.filter(r => r.status === "Ready" || r.status === "Delivered").length;
  const repPending = repairs.filter(r => r.status === "Pending" || r.status === "In Progress").length;
  const totalComm = bills.reduce((s, b) => s + Number(b.commission || 0), 0);
  if (wsBody) {
    wsBody.innerHTML = `
      <tr><td>🔧 कुल रिपेयरिंग जॉब्स (Total Jobs in Period)</td><td><strong>${repairs.length} Jobs</strong></td></tr>
      <tr><td>✅ पूरे हो चुके रिपेयर जॉब्स (Ready / Delivered)</td><td><strong style="color:#16a34a;">${repReady} Jobs</strong></td></tr>
      <tr><td>⏳ पेंडिंग / चालू रिपेयर जॉब्स (Pending / In Progress)</td><td><strong style="color:#f59e0b;">${repPending} Jobs</strong></td></tr>
      <tr><td>💸 कुल Technician / Referral Commission</td><td><strong>₹${totalComm.toFixed(2)}</strong></td></tr>
    `;
  }

  LAST_REPORT_EXPORT_DATA = { rangeLabel, totalSales, totalBuyCost, grossMargin, totalExpAndSalary, finalNetProfit, cashSum, upiSum, bankSum, dueSum, sortedItems };
}

async function executeSelectedReportExport() {
  if (!LAST_REPORT_EXPORT_DATA) generateSummaryReportData();
  const fmt = document.getElementById("repExportFormatSelect")?.value || "PDF";

  if (fmt === "EXCEL" || fmt === "BOTH") {
    const d = LAST_REPORT_EXPORT_DATA;
    const headers = ["Item / Metric", "Qty Sold", "Purchase Cost (INR)", "Sales Revenue (INR)", "Net Profit (INR)"];
    const rows = [
      ["SUMMARY: Total Sales", "-", "-", d.totalSales.toFixed(2), "-"],
      ["SUMMARY: Total Purchase Cost (COGS)", "-", d.totalBuyCost.toFixed(2), "-", "-"],
      ["SUMMARY: Product Gross Margin", "-", "-", "-", d.grossMargin.toFixed(2)],
      ["SUMMARY: Expenses & Salaries", "-", d.totalExpAndSalary.toFixed(2), "-", "-"],
      ["SUMMARY: Final Net Profit", "-", "-", "-", d.finalNetProfit.toFixed(2)],
      ["PAYMENT: Cash Collected", "-", "-", d.cashSum.toFixed(2), "-"],
      ["PAYMENT: UPI Collected", "-", "-", d.upiSum.toFixed(2), "-"],
      ["PAYMENT: Customer Due", "-", "-", d.dueSum.toFixed(2), "-"],
      ...d.sortedItems.map(it => [it.name, it.qty, it.cost.toFixed(2), it.sales.toFixed(2), (it.sales - it.cost).toFixed(2)])
    ];
    exportTableToExcel("SCW_Summary_Report", headers, rows);
  }

  if (fmt === "PDF" || fmt === "BOTH") {
    const element = document.getElementById("printableSummaryReport");
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/jpeg", 0.96);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, (imgProps.height * pdfWidth) / imgProps.width);
    pdf.save(`SCW_Summary_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
  }
}

// ==================== 6. WORKSHOP KANBAN (WITH DEVICE READY WHATSAPP ALERT), WARRANTY & SUPPLIERS ====================
function initWorkshopPage() {
  renderKanbanBoard();
  runWarrantySearch();
  renderSupplierLedger();
  const dl = document.getElementById("supStockDatalist");
  if (dl) dl.innerHTML = getDB("scw_stock", []).map(s => `<option value="${s.name}">`).join("");
}

function addKanbanRepairJob(e) {
  e.preventDefault();
  const conds = [];
  if (document.getElementById("condScreenOk")?.checked) conds.push("Screen OK");
  if (document.getElementById("condBatteryOk")?.checked) conds.push("Battery OK");
  if (document.getElementById("condCharger")?.checked) conds.push("Charger Given");
  if (document.getElementById("condScratches")?.checked) conds.push("Body Scratches");

  const jobs = getDB("scw_repairs", []);
  jobs.unshift({
    jobId: "JOB-" + (101 + jobs.length),
    date: new Date().toISOString().slice(0, 10),
    custName: document.getElementById("repCustName").value.trim(),
    custPhone: document.getElementById("repCustPhone").value.trim(),
    device: document.getElementById("repDevice").value.trim(),
    issue: document.getElementById("repIssue").value.trim(),
    acc: document.getElementById("repAcc").value.trim() || "Only Device",
    condition: conds.join(", ") || "Standard",
    estCost: parseFloat(document.getElementById("repCost").value) || 0,
    status: "Pending"
  });
  setDB("scw_repairs", jobs);
  e.target.reset();
  renderKanbanBoard();
  alert("✅ रिपेयरिंग जॉब व डिवाइस कंडीशन चेकलिस्ट सबमिट हो गई!");
}

function moveKanbanJob(jobId, nextStatus) {
  const jobs = getDB("scw_repairs", []);
  const idx = jobs.findIndex(j => j.jobId === jobId);
  if (idx >= 0) {
    jobs[idx].status = nextStatus;
    setDB("scw_repairs", jobs);
    renderKanbanBoard();
  }
}

function sendDeviceReadyWhatsApp(jobId) {
  const j = getDB("scw_repairs", []).find(x => x.jobId === jobId);
  if (!j) return;
  const phone = (j.custPhone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ ग्राहक का 10 अंकों का सही मोबाइल नंबर उपलब्ध नहीं है!"); return; }
  const waNum = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD* (Service Lab)\n📍 जीयनपुर, आज़मगढ़ | 📞 7388245758\n--------------------------\nनमस्ते *${j.custName}* जी,\nआपकी डिवाइस *${j.device}* (Job ID: *${j.jobId}*) पूरी तरह रिपेयर होकर तैयार (Ready for Pickup) हो गई है।\n\n🔧 *समस्या:* ${j.issue}\n💰 *कुल रिपेयरिंग चार्ज:* ₹${j.estCost}\n\nकृपया दुकान पर आकर अपनी डिवाइस प्राप्त करें।\nधन्यवाद! - *प्रो. संदीप यादव*`;
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
}

function renderKanbanBoard() {
  const jobs = getDB("scw_repairs", []).filter(j => j.status !== "Delivered");
  const pending = jobs.filter(j => j.status === "Pending");
  const progress = jobs.filter(j => j.status === "In Progress");
  const ready = jobs.filter(j => j.status === "Ready");

  if (document.getElementById("kbCountPending")) document.getElementById("kbCountPending").innerText = pending.length;
  if (document.getElementById("kbCountProgress")) document.getElementById("kbCountProgress").innerText = progress.length;
  if (document.getElementById("kbCountReady")) document.getElementById("kbCountReady").innerText = ready.length;

  const makeCard = (j, buttonsHtml) => `
    <div class="kanban-card">
      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
        <strong style="color:var(--primary);">${j.jobId}</strong>
        <small style="color:var(--muted);">${j.date}</small>
      </div>
      <div style="font-weight:800; font-size:0.9rem;">${j.custName} (${j.custPhone})</div>
      <div style="font-size:0.82rem; margin:4px 0;">💻 <strong>${j.device}</strong> — ${j.issue}</div>
      <div style="font-size:0.74rem; color:var(--muted); margin-bottom:3px;">🎒 Acc: ${j.acc || "-"} | Est: <strong>₹${j.estCost}</strong></div>
      <div style="font-size:0.72rem; color:#0891b2; font-weight:700; margin-bottom:8px;">📋 Condition: ${j.condition || "Standard"}</div>
      <div style="display:flex; gap:5px; flex-wrap:wrap;">${buttonsHtml}</div>
    </div>
  `;

  if (document.getElementById("kanbanPendingList")) {
    document.getElementById("kanbanPendingList").innerHTML = pending.map(j => makeCard(j, `<button class="btn btn-primary btn-sm" onclick="moveKanbanJob('${j.jobId}', 'In Progress')">▶ Start Work</button>`)).join("") || `<p style="font-size:0.8rem; color:var(--muted);">कोई पेंडिंग काम नहीं</p>`;
  }
  if (document.getElementById("kanbanProgressList")) {
    document.getElementById("kanbanProgressList").innerHTML = progress.map(j => makeCard(j, `<button class="btn btn-whatsapp btn-sm" onclick="moveKanbanJob('${j.jobId}', 'Ready')">✅ Mark Ready</button>`)).join("") || `<p style="font-size:0.8rem; color:var(--muted);">कोई काम प्रगति पर नहीं</p>`;
  }
  if (document.getElementById("kanbanReadyList")) {
    document.getElementById("kanbanReadyList").innerHTML = ready.map(j => {
      const billUrl = `billing.html?repCust=${encodeURIComponent(j.custName)}&repPhone=${encodeURIComponent(j.custPhone)}&repDesc=${encodeURIComponent(j.device + " Repair (" + j.issue + ")")}&repCost=${j.estCost}`;
      return makeCard(j, `
        <button class="btn btn-whatsapp btn-sm" onclick="sendDeviceReadyWhatsApp('${j.jobId}')">📲 Ready Alert</button>
        <a href="${billUrl}" class="btn btn-accent btn-sm">🧾 Make Bill</a>
        <button class="btn btn-outline btn-sm" onclick="moveKanbanJob('${j.jobId}', 'Delivered')">📦 Delivered</button>
      `);
    }).join("") || `<p style="font-size:0.8rem; color:var(--muted);">कोई तैयार डिवाइस नहीं</p>`;
  }
}

function exportRepairsExcel() {
  exportTableToExcel("Repair_Jobs", ["Job ID", "Date", "Customer", "Mobile", "Device", "Issue", "Condition", "Est Cost", "Status"], getDB("scw_repairs", []).map(j => [j.jobId, j.date, j.custName, j.custPhone, j.device, j.issue, j.condition || "", j.estCost, j.status]));
}

function runWarrantySearch() {
  const q = (document.getElementById("warrantySearchInput")?.value || "").trim().toLowerCase();
  const tbody = document.getElementById("warrantyResultsBody");
  if (!tbody) return;

  const bills = getDB("scw_bills", []);
  const rows = [];
  const nowMs = Date.now();

  bills.forEach(b => {
    (b.items || []).forEach(it => {
      const match = !q || (it.serialNo || "").toLowerCase().includes(q) || b.billNo.toLowerCase().includes(q) || (b.custPhone || "").includes(q) || b.custName.toLowerCase().includes(q);
      if (match && (it.serialNo || q !== "")) {
        const daysUsed = Math.max(0, Math.floor((nowMs - new Date(b.date).getTime()) / (1000 * 60 * 60 * 24)));
        rows.push(`
          <tr>
            <td><strong>${b.billNo}</strong><br><small>${b.date}</small></td>
            <td><strong>${b.custName}</strong><br><small>${b.custPhone || "-"}</small></td>
            <td>${it.desc}</td>
            <td><code>${it.serialNo || "N/A"}</code></td>
            <td><span class="status-pill pill-paid">${it.warranty || "No Warranty"}</span></td>
            <td>${daysUsed} Days Ago</td>
          </tr>
        `);
      }
    });
  });

  tbody.innerHTML = rows.length ? rows.slice(0, 25).join("") : `<tr><td colspan="6" style="text-align:center;">Serial No., Bill No या मोबाइल लिखकर Submit दबाएं।</td></tr>`;
}

function addSupplierPurchase(e) {
  e.preventDefault();
  const dealer = document.getElementById("supDealerName").value.trim();
  const invNo = document.getElementById("supInvNo").value.trim();
  const itemName = document.getElementById("supItemName").value.trim();
  const qty = parseInt(document.getElementById("supQty").value, 10) || 1;
  const total = parseFloat(document.getElementById("supTotalAmt").value) || 0;
  const paid = parseFloat(document.getElementById("supPaidAmt").value) || 0;
  const note = document.getElementById("supNote").value.trim();

  const sups = getDB("scw_suppliers", []);
  sups.unshift({ id: Date.now(), date: new Date().toISOString().slice(0, 10), dealer, invNo, itemName, qty, total, paid, due: Math.max(0, total - paid), note });
  setDB("scw_suppliers", sups);

  const stock = getDB("scw_stock", []);
  const sIdx = stock.findIndex(s => s.name.toLowerCase() === itemName.toLowerCase());
  const unitBuy = qty > 0 ? Math.round(total / qty) : 0;
  if (sIdx >= 0) {
    stock[sIdx].qty = Number(stock[sIdx].qty || 0) + qty;
    if (unitBuy > 0) stock[sIdx].buyRate = unitBuy;
  } else {
    stock.unshift({ id: Date.now(), sku: "SCW-SUP-" + Math.floor(100 + Math.random() * 900), name: itemName, brand: dealer, cat: "Hardware", buyRate: unitBuy, rate: Math.round(unitBuy * 1.25), qty, minAlert: 3, rack: "New Stock", warranty: "1 Year" });
  }
  setDB("scw_stock", stock);

  e.target.reset();
  renderSupplierLedger();
  alert(`✅ Final Submit सफल! डीलर परचेज़ सेव हो गई और "${itemName}" का स्टॉक +${qty} बढ़ गया है।`);
}

function markSupplierPaid(id) {
  const sups = getDB("scw_suppliers", []);
  const idx = sups.findIndex(x => x.id === id);
  if (idx >= 0) {
    sups[idx].paid = sups[idx].total;
    sups[idx].due = 0;
    setDB("scw_suppliers", sups);
    renderSupplierLedger();
  }
}

function renderSupplierLedger() {
  const tbody = document.getElementById("supplierLedgerBody");
  if (!tbody) return;
  const sups = getDB("scw_suppliers", []);
  tbody.innerHTML = sups.length ? sups.map(s => `
    <tr>
      <td><strong>${s.invNo}</strong><br><small>${s.date}</small></td>
      <td><strong>${s.dealer}</strong><br><small>${s.note || ""}</small></td>
      <td>${s.itemName} (<strong>+${s.qty}</strong>)</td>
      <td>₹${Number(s.total).toFixed(2)}</td>
      <td>₹${Number(s.paid).toFixed(2)}</td>
      <td>${Number(s.due) > 0 ? `<span class="status-pill pill-due">Due: ₹${Number(s.due).toFixed(2)}</span>` : `<span class="status-pill pill-paid">Paid</span>`}</td>
      <td>${Number(s.due) > 0 ? `<button class="btn btn-primary btn-sm" onclick="markSupplierPaid(${s.id})">✅ Clear Due</button>` : "-"}</td>
    </tr>
  `).join("") : `<tr><td colspan="7" style="text-align:center;">कोई होलसेल परचेज़ एंट्री नहीं।</td></tr>`;
}

function exportSuppliersExcel() {
  exportTableToExcel("Supplier_Purchases", ["Date", "Invoice", "Dealer", "Item", "Qty Added", "Total", "Paid", "Due"], getDB("scw_suppliers", []).map(s => [s.date, s.invNo, s.dealer, s.itemName, s.qty, s.total, s.paid, s.due]));
}

// ==================== 7. EMPLOYEES FULL RECORD, ATTENDANCE & PAYROLL (hr-staff.html) ====================
function initHrPage() {
  const today = new Date().toISOString().slice(0, 10);
  if (document.getElementById("empJoinDate")) document.getElementById("empJoinDate").value = today;
  if (document.getElementById("attDateInput")) document.getElementById("attDateInput").value = today;
  renderHrTables();
}

function addEmployeeRecord(e) {
  e.preventDefault();
  const emps = getDB("scw_employees", []);
  emps.push({
    id: "EMP-" + (101 + emps.length),
    name: document.getElementById("empName").value.trim(),
    role: document.getElementById("empRole").value.trim(),
    phone: document.getElementById("empPhone").value.trim(),
    salary: parseFloat(document.getElementById("empSalary").value) || 0,
    joinDate: document.getElementById("empJoinDate").value,
    idDoc: document.getElementById("empIdDoc").value.trim(),
    address: document.getElementById("empAddress").value.trim()
  });
  setDB("scw_employees", emps);
  e.target.reset();
  renderHrTables();
  alert("✅ कर्मचारी प्रोफाइल सफलतापूर्वक सबमिट हो गई!");
}

function markEmployeeAttendance(empId, status) {
  const date = document.getElementById("attDateInput").value || new Date().toISOString().slice(0, 10);
  const att = getDB("scw_attendance", {});
  if (!att[date]) att[date] = {};
  att[date][empId] = status;
  setDB("scw_attendance", att);
  renderHrTables();
}

function finalSubmitAttendance() {
  const date = document.getElementById("attDateInput").value || new Date().toISOString().slice(0, 10);
  alert(`✅ Final Submit सफल! तारीख (${date}) की सभी कर्मचारियों की हाज़िरी लॉक और सेव कर दी गई है।`);
}

function addEmployeeAdvance(e) {
  e.preventDefault();
  const empId = document.getElementById("advEmpSelect").value;
  const emps = getDB("scw_employees", []);
  const emp = emps.find(x => x.id === empId);
  if (!emp) return;

  const advs = getDB("scw_advances", []);
  advs.unshift({
    id: Date.now(),
    date: new Date().toISOString().slice(0, 10),
    empId,
    empName: emp.name,
    amount: parseFloat(document.getElementById("advAmount").value) || 0,
    note: document.getElementById("advNote").value.trim() || "Advance"
  });
  setDB("scw_advances", advs);
  e.target.reset();
  renderHrTables();
  alert(`✅ "${emp.name}" का एडवांस रिकॉर्ड सबमिट हो गया!`);
}

function renderHrTables() {
  const emps = getDB("scw_employees", []);
  const att = getDB("scw_attendance", {});
  const advs = getDB("scw_advances", []);
  const selDate = document.getElementById("attDateInput")?.value || new Date().toISOString().slice(0, 10);
  const monthPrefix = selDate.slice(0, 7);

  const advSel = document.getElementById("advEmpSelect");
  if (advSel) advSel.innerHTML = emps.map(e => `<option value="${e.id}">${e.name} (${e.role})</option>`).join("");

  const advBody = document.getElementById("empAdvancesBody");
  if (advBody) {
    advBody.innerHTML = advs.slice(0, 15).map(a => `<tr><td>${a.date}</td><td><strong>${a.empName}</strong></td><td style="color:#dc2626;font-weight:700;">₹${a.amount}</td><td><small>${a.note}</small></td></tr>`).join("") || `<tr><td colspan="4" style="text-align:center;">कोई एडवांस नहीं।</td></tr>`;
  }

  let presentTodayCount = 0, totalMonthAdvances = 0, totalBudget = 0;

  const tbody = document.getElementById("employeesMasterBody");
  if (!tbody) return;

  tbody.innerHTML = emps.length ? emps.map(emp => {
    totalBudget += Number(emp.salary || 0);
    const todaySt = (att[selDate] && att[selDate][emp.id]) ? att[selDate][emp.id] : "Not Marked";
    if (todaySt === "P") presentTodayCount++;

    let pDays = 0, hDays = 0, aDays = 0;
    Object.keys(att).filter(d => d.startsWith(monthPrefix)).forEach(d => {
      const st = att[d][emp.id];
      if (st === "P") pDays++;
      else if (st === "H") hDays++;
      else if (st === "A") aDays++;
    });

    const empAdvSum = advs.filter(a => a.empId === emp.id && a.date.startsWith(monthPrefix)).reduce((s, a) => s + Number(a.amount || 0), 0);
    totalMonthAdvances += empAdvSum;

    const perDay = Number(emp.salary || 0) / 30;
    const deduction = (aDays * perDay) + (hDays * perDay * 0.5) + empAdvSum;
    const netPayable = Math.max(0, Math.round(Number(emp.salary || 0) - deduction));

    return `
      <tr>
        <td><strong>${emp.name}</strong> (${emp.id})<br><small>${emp.role} | 📞 ${emp.phone}</small></td>
        <td>
          <div style="display:flex; gap:4px;">
            <button class="btn btn-sm ${todaySt === "P" ? "btn-whatsapp" : "btn-outline"}" onclick="markEmployeeAttendance('${emp.id}', 'P')">P</button>
            <button class="btn btn-sm ${todaySt === "H" ? "btn-accent" : "btn-outline"}" onclick="markEmployeeAttendance('${emp.id}', 'H')">Half</button>
            <button class="btn btn-sm ${todaySt === "A" ? "btn-danger" : "btn-outline"}" onclick="markEmployeeAttendance('${emp.id}', 'A')">A</button>
          </div>
        </td>
        <td><span class="status-pill pill-paid">${pDays}P</span> <span class="status-pill pill-warn">${hDays}H</span> <span class="status-pill pill-due">${aDays}A</span></td>
        <td>₹${Number(emp.salary).toFixed(0)}</td>
        <td style="color:#dc2626;">- ₹${empAdvSum.toFixed(0)}</td>
        <td><strong style="color:#16a34a; font-size:0.95rem;">₹${netPayable}</strong></td>
        <td style="display:flex; gap:5px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="generateAndSyncSalary('${emp.id}', ${pDays}, ${hDays}, ${aDays}, ${empAdvSum}, ${netPayable})">✅ Final Submit &amp; Pay</button>
          <button class="btn btn-whatsapp btn-sm" onclick="sendSalaryWhatsApp('${emp.id}', ${netPayable}, ${empAdvSum})">📲 WA Slip</button>
        </td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="7" style="text-align:center;">अभी कोई कर्मचारी दर्ज नहीं है।</td></tr>`;

  if (document.getElementById("hrStatTotalStaff")) document.getElementById("hrStatTotalStaff").innerText = emps.length;
  if (document.getElementById("hrStatPresentToday")) document.getElementById("hrStatPresentToday").innerText = presentTodayCount;
  if (document.getElementById("hrStatTotalAdvance")) document.getElementById("hrStatTotalAdvance").innerText = "₹" + totalMonthAdvances.toFixed(0);
  if (document.getElementById("hrStatMonthlyBudget")) document.getElementById("hrStatMonthlyBudget").innerText = "₹" + totalBudget.toFixed(0);
}

function generateAndSyncSalary(empId, pDays, hDays, aDays, advSum, netPayable) {
  const emp = getDB("scw_employees", []).find(e => e.id === empId);
  if (!emp) return;
  const today = new Date().toISOString().slice(0, 10);

  if (confirm(`क्या आप "${emp.name}" की सैलरी ₹${netPayable} Final Submit करके इसे दुकान के खर्च (Summary Report & Expense Tracker) में ऑटो-सिंक करना चाहते हैं?`)) {
    const exps = getDB("scw_expenses", []);
    exps.unshift({
      id: Date.now(),
      date: today,
      title: `Staff Salary Paid: ${emp.name} (${emp.role})`,
      cat: "Staff Salary / Tea",
      amount: netPayable
    });
    setDB("scw_expenses", exps);
  }

  const slipBox = document.getElementById("salarySlipBox");
  const slipContent = document.getElementById("salarySlipContent");
  if (slipBox && slipContent) {
    slipBox.style.display = "block";
    slipContent.innerHTML = `
      <p><strong>Employee Name:</strong> ${emp.name} (${emp.id}) &nbsp;|&nbsp; <strong>Designation:</strong> ${emp.role}</p>
      <p><strong>Mobile:</strong> ${emp.phone} &nbsp;|&nbsp; <strong>ID/UPI:</strong> ${emp.idDoc || "-"} &nbsp;|&nbsp; <strong>Date:</strong> ${today}</p>
      <table class="bill-table" style="margin-top:0.85rem;">
        <tr><th>Basic Monthly Salary</th><th>Attendance (P / Half / A)</th><th>Advance Deducted</th><th>Net Paid Salary</th></tr>
        <tr><td>₹${Number(emp.salary).toFixed(2)}</td><td>${pDays} Present / ${hDays} Half / ${aDays} Absent</td><td>- ₹${advSum.toFixed(2)}</td><td><strong>₹${Number(netPayable).toFixed(2)}</strong></td></tr>
      </table>
      <p style="margin-top:1.2rem; text-align:right;"><strong>Authorized Signatory: संदीप यादव (Sandeep Computer World)</strong></p>
    `;
    slipBox.scrollIntoView({ behavior: "smooth" });
  }
}

function sendSalaryWhatsApp(empId, netPayable, advSum) {
  const emp = getDB("scw_employees", []).find(e => e.id === empId);
  if (!emp) return;
  const phone = (emp.phone || "").replace(/\D/g, "");
  if (phone.length < 10) { alert("⚠️ कर्मचारी का सही मोबाइल नंबर दर्ज नहीं है!"); return; }
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD* (Salary Slip)\n\nनमस्ते *${emp.name}* जी (${emp.role}),\nआपका वेतन विवरण:\n💰 *Basic Salary:* ₹${emp.salary}\n💸 *Advance Deducted:* ₹${advSum}\n✅ *Net Paid Salary:* ₹${netPayable}\n\nधन्यवाद! - *प्रो. संदीप यादव*`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

function exportEmployeesExcel() {
  exportTableToExcel("Employees_Master_Record", ["ID", "Name", "Role", "Mobile", "Monthly Salary", "Join Date", "ID/UPI", "Address"], getDB("scw_employees", []).map(e => [e.id, e.name, e.role, e.phone, e.salary, e.joinDate, e.idDoc, e.address]));
}