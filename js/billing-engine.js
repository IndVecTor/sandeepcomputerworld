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

function getSelectedTick(name) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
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

  // Apply Super Admin Controlled Optional Features (UPI QR Code, Digital Round Stamp & Commission Ledger)
  const flags = typeof getFeatureFlags === "function" ? getFeatureFlags() : {};
  const stampBox = document.getElementById("invDigitalStampBox");
  const sigSpacer = document.getElementById("invSigSpacer");
  if (stampBox) {
    stampBox.style.display = flags.enableInvStamp ? "block" : "none";
    if (sigSpacer) sigSpacer.style.marginBottom = flags.enableInvStamp ? "4px" : "22px";
  }

  const commCard = document.getElementById("commissionLedgerCard");
  if (commCard && flags.modCommissions === false) {
    commCard.style.display = "none";
  }
}

function updateNextDocNo() {
  const mode = getSelectedTick("docMode") || "INVOICE";
  const branding = getInvoiceBranding();
  const startNo = Number(branding.startBillNo) || 1001;
  if (mode === "QUOTATION") {
    const quotes = getDB("scw_quotations", []);
    document.getElementById("prevBillNo").innerText = "QTN-" + (101 + quotes.length);
  } else {
    const bills = getDB("scw_bills", []);
    document.getElementById("prevBillNo").innerText = "SCW-" + (startNo + bills.length);
  }
}

function toggleDocMode() {
  const mode = getSelectedTick("docMode") || "INVOICE";
  const heading = document.getElementById("billingPageHeading");
  const convBtn = document.getElementById("convertQuoteBtn");
  if (mode === "QUOTATION") {
    if (heading) heading.innerText = "📋 नया Quotation / Estimate बनाएं (No Stock Deduction)";
    if (convBtn) convBtn.style.display = "inline-flex";
  } else {
    if (heading) heading.innerText = "🧾 Focused Billing & A4 Invoice Studio";
    if (convBtn) convBtn.style.display = "none";
  }
  updateNextDocNo();
  updateBillPreview();
}

function toggleSplitBox() {
  const payMode = getSelectedTick("payMode");
  const box = document.getElementById("splitPaymentBox");
  if (box) box.style.display = payMode === "Split (Cash + UPI)" ? "block" : "none";
}

function populateStockDatalist() {
  const stock = getDB("scw_stock", []);
  const dl = document.getElementById("stockSuggestionsDatalist");
  if (!dl) return;
  // Strictly show ONLY Selling Rate (rate), NEVER buyRate
  dl.innerHTML = stock.map(item => `<option value="${item.name}">Sell Rate: ₹${item.rate} | Stock: ${item.qty}</option>`).join("");
}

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
  const idx = customers.findIndex(c => (cleanPhone && (c.phone || "").replace(/\D/g, "") === cleanPhone) || c.name.toLowerCase() === name.toLowerCase());
  const rec = { name, phone: phone || "", address: address || "", lastVisit: new Date().toISOString().slice(0, 10) };
  if (idx >= 0) customers[idx] = { ...customers[idx], ...rec };
  else customers.push(rec);
  setDB("scw_customers", customers);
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

function addItemRow(desc = "", serialNo = "", warranty = "No Warranty", qty = 1, rate = 0, disPct = 0) {
  const container = document.getElementById("itemsContainer");
  if (!container) return;
  const row = document.createElement("div");
  row.className = "item-row";
  row.style.cssText = "display: grid; grid-template-columns: 2fr 1fr 0.85fr 0.55fr 0.85fr 0.6fr auto; gap: 6px; margin-bottom: 7px;";
  row.innerHTML = `
    <input type="text" list="stockSuggestionsDatalist" class="form-control item-desc" placeholder="सामान / सर्विस का नाम..." value="${desc}" oninput="handleItemNameInput(this)" />
    <input type="text" class="form-control item-serial" placeholder="Serial No." value="${serialNo}" oninput="updateBillPreview()" />
    <input type="text" class="form-control item-warranty" placeholder="Warranty" value="${warranty}" oninput="updateBillPreview()" />
    <input type="number" class="form-control item-qty" value="${qty}" min="1" oninput="updateBillPreview()" />
    <input type="number" class="form-control item-rate" value="${rate}" min="0" oninput="updateBillPreview()" />
    <input type="number" class="form-control item-dispct" value="${disPct}" min="0" max="100" oninput="updateBillPreview()" />
    <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove(); updateBillPreview();">✕</button>
  `;
  container.appendChild(row);
  updateBillPreview();
}

function updateBillPreview() {
  const docMode = getSelectedTick("docMode") || "INVOICE";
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
  document.getElementById("prevPayStatus").innerText = docMode === "QUOTATION" ? "Estimate Only" : payStatus;
  document.getElementById("partialPaidBox").style.display = payStatus === "Partial (आधा जमा)" ? "block" : "none";

  const splitCash = parseFloat(document.getElementById("splitCashInput")?.value) || 0;
  const splitUpi = parseFloat(document.getElementById("splitUpiInput")?.value) || 0;
  const splitLine = document.getElementById("prevSplitLine");
  if (payMode === "Split (Cash + UPI)") {
    splitLine.style.display = "block";
    splitLine.innerText = `Cash: ₹${splitCash.toFixed(0)} + UPI: ₹${splitUpi.toFixed(0)}`;
  } else {
    splitLine.style.display = "none";
  }

  const refBy = (document.getElementById("referredByInput")?.value || "").trim();
  const commAmt = parseFloat(document.getElementById("commissionAmountInput")?.value) || 0;
  const refLine = document.getElementById("prevRefLine");
  if (refBy) {
    refLine.style.display = "block";
    document.getElementById("prevRefName").innerText = refBy;
  } else {
    refLine.style.display = "none";
  }

  const stock = getDB("scw_stock", []);
  const rows = document.querySelectorAll(".item-row");
  const tbody = document.getElementById("prevItemsBody");
  tbody.innerHTML = "";
  let subTotal = 0;
  let totalCostOfGoods = 0;
  const itemsList = [];

  rows.forEach((row, index) => {
    const desc = row.querySelector(".item-desc").value || "Item " + (index + 1);
    const serialNo = row.querySelector(".item-serial").value.trim();
    const warranty = row.querySelector(".item-warranty").value || "-";
    const qty = parseFloat(row.querySelector(".item-qty").value) || 0;
    const rate = parseFloat(row.querySelector(".item-rate").value) || 0;
    const disPct = parseFloat(row.querySelector(".item-dispct").value) || 0;
    const gross = qty * rate;
    const amount = Math.max(0, gross - (gross * disPct) / 100);
    subTotal += amount;

    const matchedStock = stock.find(s => s.name.toLowerCase() === desc.trim().toLowerCase());
    const unitBuyCost = matchedStock ? (Number(matchedStock.buyRate) || 0) : 0;
    const totalItemCost = unitBuyCost * qty;
    totalCostOfGoods += totalItemCost;

    itemsList.push({ desc, serialNo, warranty, qty, rate, disPct, amount, unitBuyCost, totalItemCost });

    const descHtml = serialNo ? `${desc}<br><small style="color:#475569;"><strong>S/N:</strong> ${serialNo}</small>` : desc;
    tbody.innerHTML += `<tr><td>${index + 1}</td><td>${descHtml}</td><td>${warranty}</td><td>${qty}</td><td>₹${rate.toFixed(2)}</td><td>${disPct}%</td><td>₹${amount.toFixed(2)}</td></tr>`;
  });

  const discount = parseFloat(document.getElementById("billDiscount").value) || 0;
  const taxableAmount = Math.max(0, subTotal - discount);

  document.getElementById("prevSubTotal").innerText = subTotal.toFixed(2);
  document.getElementById("prevDiscountRow").style.display = discount > 0 ? "table-row" : "none";
  document.getElementById("prevDiscount").innerText = discount.toFixed(2);

  const isGstApplied = document.getElementById("gstToggle").checked;
  const gstPercent = parseFloat(document.getElementById("gstPercent").value) || 0;
  let gstAmount = 0;

  if (docMode === "QUOTATION") {
    document.getElementById("invoiceTypeTitle").innerText = "QUOTATION / ESTIMATE";
    document.getElementById("prevDocLabel").innerText = "Quote No:";
  } else {
    document.getElementById("invoiceTypeTitle").innerText = isGstApplied ? "TAX INVOICE (GST)" : "CASH MEMO / INVOICE";
    document.getElementById("prevDocLabel").innerText = "Bill No:";
  }

  if (isGstApplied) {
    document.getElementById("gstNumberBox").style.display = "block";
    document.getElementById("prevGstRow").style.display = "table-row";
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
  }

  const grandTotal = taxableAmount + gstAmount;
  document.getElementById("prevGrandTotal").innerText = grandTotal.toFixed(2);

  // Super Admin Controlled UPI QR Code on Invoice
  const flags = typeof getFeatureFlags === "function" ? getFeatureFlags() : {};
  const qrBox = document.getElementById("invQrCodeBox");
  if (qrBox) {
    if (flags.enableInvQr && flags.invUpiId) {
      qrBox.style.display = "block";
      const upiStr = `upi://pay?pa=${encodeURIComponent(flags.invUpiId)}&pn=${encodeURIComponent("Sandeep Computer World")}&am=${grandTotal.toFixed(2)}&cu=INR`;
      const qrImg = document.getElementById("invQrImage");
      if (qrImg) qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(upiStr)}`;
      const qrTxt = document.getElementById("invQrUpiText");
      if (qrTxt) qrTxt.innerText = flags.invUpiId;
    } else {
      qrBox.style.display = "none";
    }
  }

  let paidAmount = grandTotal;
  let dueAmount = 0;
  let cashCollected = 0;
  let upiCollected = 0;

  if (docMode === "QUOTATION") {
    paidAmount = 0;
    dueAmount = 0;
  } else {
    if (payStatus === "Unpaid (उधार)") {
      paidAmount = 0;
      dueAmount = grandTotal;
    } else if (payStatus === "Partial (आधा जमा)") {
      paidAmount = payMode === "Split (Cash + UPI)" ? (splitCash + splitUpi) : (parseFloat(document.getElementById("paidAmountInput").value) || 0);
      dueAmount = Math.max(0, grandTotal - paidAmount);
    } else {
      paidAmount = grandTotal;
      dueAmount = 0;
    }

    if (payMode === "Cash") cashCollected = paidAmount;
    else if (payMode === "UPI") upiCollected = paidAmount;
    else if (payMode === "Split (Cash + UPI)") {
      cashCollected = splitCash;
      upiCollected = splitUpi;
    }
  }

  document.getElementById("prevPaidRow").style.display = (docMode === "INVOICE" && dueAmount > 0) ? "table-row" : "none";
  document.getElementById("prevDueRow").style.display = (docMode === "INVOICE" && dueAmount > 0) ? "table-row" : "none";
  document.getElementById("prevPaidAmount").innerText = paidAmount.toFixed(2);
  document.getElementById("prevDueAmount").innerText = dueAmount.toFixed(2);

  return {
    docMode,
    billNo: document.getElementById("prevBillNo").innerText,
    date: rawDate,
    custName: document.getElementById("custName").value.trim(),
    custPhone: document.getElementById("custPhone").value.trim(),
    custAddress: document.getElementById("custAddress").value.trim(),
    referredBy: refBy,
    commission: commAmt,
    payMode,
    payStatus,
    cashCollected,
    upiCollected,
    isGstApplied,
    gstPercent,
    gstin: document.getElementById("shopGstin").value.trim(),
    items: itemsList,
    subTotal,
    totalCostOfGoods,
    discount,
    gstAmount,
    grandTotal,
    paidAmount,
    dueAmount
  };
}

function deductStockForInvoice(itemsList) {
  const stock = getDB("scw_stock", []);
  let updated = false;
  itemsList.forEach(it => {
    const cleanName = (it.desc || "").trim().toLowerCase();
    const idx = stock.findIndex(s => s.name.toLowerCase() === cleanName);
    if (idx >= 0 && typeof stock[idx].qty === "number") {
      stock[idx].qty = Math.max(0, stock[idx].qty - (Number(it.qty) || 1));
      updated = true;
    }
  });
  if (updated) {
    setDB("scw_stock", stock);
    populateStockDatalist();
  }
}

function persistCurrentDocument() {
  const data = updateBillPreview();
  if (!data.custName) {
    alert("⚠️ कृपया ग्राहक का नाम जरूर लिखें!");
    return null;
  }
  saveCustomerPermanently(data.custName, data.custPhone, data.custAddress);

  if (data.docMode === "QUOTATION") {
    const quotes = getDB("scw_quotations", []);
    const idx = quotes.findIndex(q => q.billNo === data.billNo);
    if (idx >= 0) quotes[idx] = data;
    else quotes.unshift(data);
    setDB("scw_quotations", quotes);
    renderSavedQuotations();
    return data;
  } else {
    const bills = getDB("scw_bills", []);
    const idx = bills.findIndex(b => b.billNo === data.billNo);
    if (idx < 0) {
      deductStockForInvoice(data.items);
      bills.unshift(data);
    } else {
      bills[idx] = data;
    }
    setDB("scw_bills", bills);
    renderCommissionLedger();
    return data;
  }
}

function finalSubmitBillOnly() {
  const saved = persistCurrentDocument();
  if (!saved) return;
  alert(`✅ Final Submit सफल! ${saved.docMode === "QUOTATION" ? "Quotation" : "Invoice"} (${saved.billNo}) पक्का सेव हो गया है और स्टॉक अपडेट हो गया है।`);
  updateNextDocNo();
}

function convertQuotationToInvoice() {
  document.querySelector(`input[name="docMode"][value="INVOICE"]`).checked = true;
  toggleDocMode();
  alert("✅ अब यह Quotation पक्के A4 Invoice में बदल गया है! अब Final Submit दबाकर सेव करें।");
}

function saveAndPrintInvoice() {
  const saved = persistCurrentDocument();
  if (!saved) return;
  window.print();
  updateNextDocNo();
}

async function createNonBlankPdfBlob() {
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
  const data = persistCurrentDocument();
  if (!data) return;
  const pdfBlob = await createNonBlankPdfBlob();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(pdfBlob);
  link.download = `${data.billNo}_${data.custName.replace(/\s+/g, "_")}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  updateNextDocNo();
}

async function sendPdfOnWhatsApp() {
  const data = persistCurrentDocument();
  if (!data) return;
  const phone = data.custPhone.replace(/\D/g, "");
  if (phone.length < 10) { alert("कृपया ग्राहक का 10 अंकों का सही मोबाइल नंबर डालें!"); return; }

  const pdfBlob = await createNonBlankPdfBlob();
  const filename = `${data.billNo}_${data.custName.replace(/\s+/g, "_")}.pdf`;
  const pdfFile = new File([pdfBlob], filename, { type: "application/pdf" });

  if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
    await navigator.share({ files: [pdfFile], title: data.billNo, text: `Sandeep Computer World - ${data.billNo}` });
    updateNextDocNo();
    return;
  }

  const dlLink = document.createElement("a");
  dlLink.href = URL.createObjectURL(pdfBlob);
  dlLink.download = filename;
  document.body.appendChild(dlLink);
  dlLink.click();
  document.body.removeChild(dlLink);

  const waNumber = phone.length === 10 ? "91" + phone : phone;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(`नमस्ते *${data.custName}* जी, SANDEEP COMPUTER WORLD से आपका A4 PDF (${data.billNo}) नीचे संलग्न किया जा रहा है।`)}`, "_blank");
  updateNextDocNo();
}

function sendTextDetailsOnWhatsApp() {
  const data = persistCurrentDocument();
  if (!data) return;
  const phone = data.custPhone.replace(/\D/g, "");
  if (phone.length < 10) { alert("कृपया ग्राहक का 10 अंकों का सही मोबाइल नंबर डालें!"); return; }

  const itemsText = data.items.map((it, i) => `${i + 1}. ${it.desc}${it.serialNo ? ` [S/N: ${it.serialNo}]` : ""} (${it.qty} x ₹${it.rate}) = ₹${it.amount.toFixed(2)}`).join("\n");
  const waNumber = phone.length === 10 ? "91" + phone : phone;
  const msg = `*SANDEEP COMPUTER WORLD*\n📍 जीयनपुर, आज़मगढ़ | 📞 7388245758\n--------------------------\n🧾 *${data.docMode === "QUOTATION" ? "Quotation" : "Bill No"}:* ${data.billNo}\n📅 *Date:* ${data.date}\n👤 *Customer:* ${data.custName}\n--------------------------\n*विवरण:*\n${itemsText}\n--------------------------\n💰 *Grand Total:* ₹${data.grandTotal.toFixed(2)}\n--------------------------\nधन्यवाद! प्रो. संदीप यादव`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  updateNextDocNo();
}

function renderSavedQuotations() {
  const tbody = document.getElementById("savedQuotationsBody");
  if (!tbody) return;
  const quotes = getDB("scw_quotations", []);
  tbody.innerHTML = quotes.length ? quotes.map(q => `
    <tr>
      <td><strong>${q.billNo}</strong><br><small>${q.date}</small></td>
      <td>${q.custName}<br><small>${q.custPhone || ""}</small></td>
      <td><strong>₹${Number(q.grandTotal).toFixed(2)}</strong></td>
      <td><button type="button" class="btn btn-primary btn-sm" onclick="loadDocInEditor('${q.billNo}', 'QUOTATION')">Open</button></td>
    </tr>
  `).join("") : `<tr><td colspan="4" style="text-align:center;">कोई Quotation सेव नहीं है।</td></tr>`;
}

function renderCommissionLedger() {
  const tbody = document.getElementById("commissionLedgerBody");
  if (!tbody) return;
  const bills = getDB("scw_bills", []).filter(b => b.referredBy && Number(b.commission) > 0);
  tbody.innerHTML = bills.length ? bills.map(b => `
    <tr>
      <td><strong>${b.billNo}</strong><br><small>${b.date}</small></td>
      <td><strong>${b.referredBy}</strong></td>
      <td>₹${Number(b.grandTotal).toFixed(0)}</td>
      <td style="color:#16a34a; font-weight:800;">₹${Number(b.commission).toFixed(2)}</td>
    </tr>
  `).join("") : `<tr><td colspan="4" style="text-align:center;">कोई कमीशन रिकॉर्ड नहीं।</td></tr>`;
}

function loadDocInEditor(docNo, mode = "INVOICE") {
  const list = mode === "QUOTATION" ? getDB("scw_quotations", []) : getDB("scw_bills", []);
  const b = list.find(x => x.billNo === docNo);
  if (!b) return;

  document.querySelector(`input[name="docMode"][value="${mode}"]`).checked = true;
  toggleDocMode();
  document.getElementById("prevBillNo").innerText = b.billNo;
  document.getElementById("billDateInput").value = b.date;
  document.getElementById("custName").value = b.custName;
  document.getElementById("custPhone").value = b.custPhone || "";
  document.getElementById("custAddress").value = b.custAddress || "";
  if (document.getElementById("referredByInput")) document.getElementById("referredByInput").value = b.referredBy || "";
  if (document.getElementById("commissionAmountInput")) document.getElementById("commissionAmountInput").value = b.commission || 0;
  document.getElementById("billDiscount").value = b.discount || 0;
  document.getElementById("gstToggle").checked = !!b.isGstApplied;
  document.getElementById("gstPercent").value = b.gstPercent || 18;
  document.getElementById("shopGstin").value = b.gstin || "";

  document.querySelectorAll(`input[name="payMode"]`).forEach(r => { r.checked = (r.value === b.payMode); });
  toggleSplitBox();
  if (document.getElementById("splitCashInput")) document.getElementById("splitCashInput").value = b.cashCollected || 0;
  if (document.getElementById("splitUpiInput")) document.getElementById("splitUpiInput").value = b.upiCollected || 0;

  document.querySelectorAll(`input[name="payStatus"]`).forEach(r => { r.checked = (r.value === b.payStatus); });
  document.getElementById("paidAmountInput").value = b.paidAmount || 0;

  const container = document.getElementById("itemsContainer");
  container.innerHTML = "";
  (b.items || []).forEach(it => addItemRow(it.desc, it.serialNo || "", it.warranty || "No Warranty", it.qty, it.rate, it.disPct || 0));
  updateBillPreview();
}

function initBillingPage() {
  applyInvoiceBrandingToPreview();
  populateStockDatalist();
  document.getElementById("billDateInput").value = new Date().toISOString().slice(0, 10);
  updateNextDocNo();
  renderSavedQuotations();
  renderCommissionLedger();

  const params = new URLSearchParams(window.location.search);
  const billParam = params.get("bill");
  const repairCust = params.get("repCust");
  const cctvPrefill = params.get("cctvQuote");

  if (billParam) {
    loadDocInEditor(billParam, "INVOICE");
  } else if (repairCust) {
    document.getElementById("custName").value = repairCust;
    document.getElementById("custPhone").value = params.get("repPhone") || "";
    addItemRow(params.get("repDesc") || "Laptop Repair", "", "No Warranty", 1, Number(params.get("repCost")) || 0, 0);
  } else if (cctvPrefill) {
    const parsed = JSON.parse(decodeURIComponent(cctvPrefill));
    document.getElementById("custName").value = parsed.custName || "";
    document.getElementById("custPhone").value = parsed.custPhone || "";
    document.getElementById("custAddress").value = parsed.custAddress || "";
    (parsed.items || []).forEach(it => addItemRow(it.desc, "", it.warranty || "2 Years", it.qty, it.rate, 0));
  } else {
    addItemRow("Laptop / Computer Service", "", "No Warranty", 1, 500, 0);
  }
}