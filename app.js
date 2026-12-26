const INITIAL_MENU = [
  // Non Veg Items (22)
  { id: 1, name: "Chicken Curry", category: "Non Veg Items", price: 200, type: "nonveg" },
  { id: 2, name: "Boneless Curry", category: "Non Veg Items", price: 240, type: "nonveg" },
  { id: 3, name: "Dhaba Spl Boneless", category: "Non Veg Items", price: 270, type: "nonveg" },
  { id: 4, name: "Chicken Mughlai (Bone)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 5, name: "Chicken Mughlai (Bls)", category: "Non Veg Items", price: 270, type: "nonveg" },
  { id: 6, name: "Kadai Chicken (Bone)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 7, name: "Kadai Chicken (Bls)", category: "Non Veg Items", price: 270, type: "nonveg" },
  { id: 8, name: "Punjab Chicken (Bone)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 9, name: "Punjab Chicken (Bls)", category: "Non Veg Items", price: 270, type: "nonveg" },
  { id: 10, name: "Rambha Chicken (Bone)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 11, name: "Rambha Chicken (Bls)", category: "Non Veg Items", price: 270, type: "nonveg" },
  { id: 12, name: "Afghani Chicken (Bone)", category: "Non Veg Items", price: 250, type: "nonveg" },
  { id: 13, name: "Afghani Chicken (Bls)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 14, name: "Butter Chicken (Bls)", category: "Non Veg Items", price: 250, type: "nonveg" },
  { id: 15, name: "Kaju Chicken (Bone)", category: "Non Veg Items", price: 280, type: "nonveg" },
  { id: 16, name: "Kaju Chicken (Bls)", category: "Non Veg Items", price: 290, type: "nonveg" },
  { id: 17, name: "Kashmir Chicken (Bls)", category: "Non Veg Items", price: 280, type: "nonveg" },
  { id: 18, name: "Hyderabadi Chicken (Bone)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 19, name: "Hyderabadi Chicken (Bls)", category: "Non Veg Items", price: 260, type: "nonveg" },
  { id: 20, name: "Nellore Chicken (Bone)", category: "Non Veg Items", price: 300, type: "nonveg" },
  { id: 21, name: "Nellore Chicken (Bls)", category: "Non Veg Items", price: 310, type: "nonveg" },
  { id: 22, name: "Maharani Chicken (Bls)", category: "Non Veg Items", price: 270, type: "nonveg" },
  // Chicken Snacks (11)
  { id: 23, name: "Chicken Fry", category: "Chicken Snacks", price: 220, type: "nonveg" },
  { id: 24, name: "Chicken Bls Fry", category: "Chicken Snacks", price: 250, type: "nonveg" },
  { id: 25, name: "Chilli Chicken", category: "Chicken Snacks", price: 280, type: "nonveg" },
  { id: 26, name: "Chicken 65", category: "Chicken Snacks", price: 280, type: "nonveg" },
  { id: 27, name: "Chicken Manchurian", category: "Chicken Snacks", price: 280, type: "nonveg" },
  { id: 28, name: "Chicken 85", category: "Chicken Snacks", price: 280, type: "nonveg" },
  { id: 29, name: "Kaju Chicken Fry", category: "Chicken Snacks", price: 290, type: "nonveg" },
  { id: 30, name: "Chicken 555", category: "Chicken Snacks", price: 290, type: "nonveg" },
  { id: 31, name: "Chicken Lollipop", category: "Chicken Snacks", price: 300, type: "nonveg" },
  { id: 32, name: "R.R Chicken", category: "Chicken Snacks", price: 270, type: "nonveg" },
  { id: 33, name: "Coke Chicken", category: "Chicken Snacks", price: 290, type: "nonveg" },
  // Veg Curry Items (15)
  { id: 34, name: "Dal Fry", category: "Veg Curry Items", price: 100, type: "veg" },
  { id: 35, name: "Dal Tadka", category: "Veg Curry Items", price: 120, type: "veg" },
  { id: 36, name: "Plain Pulao", category: "Veg Curry Items", price: 100, type: "veg" },
  { id: 37, name: "Tomato Curry", category: "Veg Curry Items", price: 100, type: "veg" },
  { id: 38, name: "Palak Paneer", category: "Veg Curry Items", price: 150, type: "veg" },
  { id: 39, name: "Kaju Tomato", category: "Veg Curry Items", price: 250, type: "veg" },
  { id: 40, name: "Kaju Curry", category: "Veg Curry Items", price: 250, type: "veg" },
  { id: 41, name: "Paneer Butter Masala", category: "Veg Curry Items", price: 260, type: "veg" },
  { id: 42, name: "Kaju Paneer", category: "Veg Curry Items", price: 260, type: "veg" },
  { id: 43, name: "Veg Mix", category: "Veg Curry Items", price: 220, type: "veg" },
  { id: 44, name: "Mushroom Curry", category: "Veg Curry Items", price: 230, type: "veg" },
  { id: 45, name: "Kaju Mushroom", category: "Veg Curry Items", price: 250, type: "veg" },
  { id: 46, name: "Methi Chaman Curry", category: "Veg Curry Items", price: 260, type: "veg" },
  { id: 47, name: "Veg Jaipuri", category: "Veg Curry Items", price: 260, type: "veg" },
  { id: 48, name: "Batani Curry", category: "Veg Curry Items", price: 120, type: "veg" },
  // Veg Snacks (9)
  { id: 49, name: "Mushroom Fry", category: "Veg Snacks", price: 250, type: "veg" },
  { id: 50, name: "Paneer Chilli", category: "Veg Snacks", price: 260, type: "veg" },
  { id: 51, name: "Paneer 65", category: "Veg Snacks", price: 260, type: "veg" },
  { id: 52, name: "Kaju Roast", category: "Veg Snacks", price: 280, type: "veg" },
  { id: 53, name: "Batani Roast", category: "Veg Snacks", price: 120, type: "veg" },
  { id: 54, name: "Batani Fry", category: "Veg Snacks", price: 120, type: "veg" },
  { id: 55, name: "Batani Google", category: "Veg Snacks", price: 130, type: "veg" },
  { id: 56, name: "Sweet Corn", category: "Veg Snacks", price: 180, type: "veg" },
  { id: 57, name: "Mushroom Chilli", category: "Veg Snacks", price: 250, type: "veg" },
  // Rice Items (8)
  { id: 58, name: "Zeera Rice", category: "Rice Items", price: 120, type: "veg" },
  { id: 59, name: "Tomato Rice", category: "Rice Items", price: 100, type: "veg" },
  { id: 60, name: "Veg Fried Rice", category: "Rice Items", price: 130, type: "veg" },
  { id: 61, name: "Egg Fried Rice", category: "Rice Items", price: 120, type: "egg" },
  { id: 62, name: "Chicken Fried Rice", category: "Rice Items", price: 150, type: "nonveg" },
  { id: 63, name: "Kaju Rice", category: "Rice Items", price: 160, type: "veg" },
  { id: 64, name: "Paneer Rice", category: "Rice Items", price: 150, type: "veg" },
  { id: 65, name: "Curd Rice", category: "Rice Items", price: 120, type: "veg" },
  // Egg Curry Items (6)
  { id: 66, name: "Egg Tomato Spl", category: "Egg Curry Items", price: 170, type: "egg" },
  { id: 67, name: "Egg Tomato", category: "Egg Curry Items", price: 150, type: "egg" },
  { id: 68, name: "Egg Curry", category: "Egg Curry Items", price: 100, type: "egg" },
  { id: 69, name: "Egg Bhurji", category: "Egg Curry Items", price: 110, type: "egg" },
  { id: 70, name: "Egg Kheema", category: "Egg Curry Items", price: 110, type: "egg" },
  { id: 71, name: "Egg Mughlai", category: "Egg Curry Items", price: 160, type: "egg" },
  // Egg Snacks (6)
  { id: 72, name: "Egg Fry", category: "Egg Snacks", price: 170, type: "egg" },
  { id: 73, name: "Egg Roast", category: "Egg Snacks", price: 150, type: "egg" },
  { id: 74, name: "Egg Chilli", category: "Egg Snacks", price: 150, type: "egg" },
  { id: 75, name: "Egg 65", category: "Egg Snacks", price: 150, type: "egg" },
  { id: 76, name: "Egg 85", category: "Egg Snacks", price: 150, type: "egg" },
  { id: 77, name: "Egg Manchurian", category: "Egg Snacks", price: 160, type: "egg" },
  // Others (3)
  { id: 78, name: "Lassi", category: "Others", price: 50, type: "veg" },
  { id: 79, name: "Butter Milk", category: "Others", price: 30, type: "veg" },
  { id: 80, name: "Phulka", category: "Others", price: 5, type: "veg" }
];

const STORAGE_MENU = "sannepally_pos_menu_v1";
const STORAGE_SALES = "sannepally_pos_sales_v1";

let menu = JSON.parse(localStorage.getItem(STORAGE_MENU) || "null") || INITIAL_MENU.map(x => ({ ...x }));
let cart = [];
let activeCategory = "All";
let activeDiet = "all";
let paymentMethod = "Cash";
let salesHistory = JSON.parse(localStorage.getItem(STORAGE_SALES) || "[]");

function saveMenu() {
  localStorage.setItem(STORAGE_MENU, JSON.stringify(menu));
}

function saveSales() {
  localStorage.setItem(STORAGE_SALES, JSON.stringify(salesHistory));
}

function formatINR(n) {
  return "&#8377;" + Number(n).toFixed(2);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateCounts() {
  document.getElementById("itemCount").textContent = menu.length;
  document.getElementById("vegCount").textContent = menu.filter(m => m.type === "veg").length;
  document.getElementById("nonVegCount").textContent = menu.filter(m => m.type === "nonveg").length;
  document.getElementById("eggCount").textContent = menu.filter(m => m.type === "egg").length;
}

function getCategories() {
  return ["All", ...new Set(menu.map(m => m.category))];
}

function renderTabs() {
  const container = document.getElementById("categoryTabs");
  const cats = getCategories();
  if (!cats.includes(activeCategory)) activeCategory = "All";
  container.innerHTML = cats
    .map(cat => `<button class="tab ${cat === activeCategory ? "active" : ""}" type="button" onclick="setCategory('${escapeHtml(cat)}')">${escapeHtml(cat)}</button>`)
    .join("");
}

function setCategory(cat) {
  activeCategory = cat;
  renderTabs();
  renderMenu();
}

function setDiet(diet) {
  activeDiet = diet;
  document.querySelectorAll(".diet-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.diet === diet);
  });
  renderMenu();
}

function renderMenu() {
  updateCounts();
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = menu.filter(item => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchDiet = activeDiet === "all" || item.type === activeDiet;
    const matchQ = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    return matchCat && matchDiet && matchQ;
  });

  const grid = document.getElementById("menuGrid");
  if (!filtered.length) {
    grid.innerHTML = '<div class="cart-empty" style="grid-column: 1 / -1;">No matching menu items found.</div>';
    return;
  }

  grid.innerHTML = filtered
    .map(item => `
      <div class="item-card" onclick="addToCart(${item.id})">
        <div>
          <div class="item-top">
            <div class="item-name">${escapeHtml(item.name)}</div>
            <span class="veg-icon ${item.type}"></span>
          </div>
          <div class="item-cat">${escapeHtml(item.category)}</div>
        </div>
        <div class="item-bottom">
          <span class="item-price">&#8377;${item.price}</span>
          <span class="add-badge">+ Add</span>
        </div>
      </div>
    `)
    .join("");
}

function addToCart(id) {
  const item = menu.find(m => m.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === item.id);
  if (existing) existing.qty += 1;
  else cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  renderCart();
}

function updateQty(i, delta) {
  cart[i].qty += delta;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function getTotals() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const gstOn = document.getElementById("gstToggle").checked;
  const cgst = gstOn ? +(subtotal * 0.025).toFixed(2) : 0;
  const sgst = gstOn ? +(subtotal * 0.025).toFixed(2) : 0;
  const grand = +(subtotal + cgst + sgst).toFixed(2);
  return { subtotal, gstOn, cgst, sgst, grand };
}

function renderCart() {
  const list = document.getElementById("cartList");
  if (!cart.length) {
    list.innerHTML = '<div class="cart-empty">Tap any menu item to add to bill</div>';
  } else {
    list.innerHTML = cart
      .map((c, i) => `
        <div class="cart-row">
          <div class="cart-info">
            <div class="cart-name">${escapeHtml(c.name)}</div>
            <div class="cart-sub">&#8377;${c.price} &times; ${c.qty} = &#8377;${(c.price * c.qty).toFixed(2)}</div>
          </div>
          <div class="qty-box">
            <button class="qty-btn" type="button" onclick="updateQty(${i}, -1)">-</button>
            <span>${c.qty}</span>
            <button class="qty-btn" type="button" onclick="updateQty(${i}, 1)">+</button>
          </div>
        </div>
      `)
      .join("");
  }

  const { subtotal, gstOn, cgst, sgst, grand } = getTotals();
  document.getElementById("subtotalVal").innerHTML = formatINR(subtotal);
  document.getElementById("cgstRow").style.display = gstOn ? "flex" : "none";
  document.getElementById("sgstRow").style.display = gstOn ? "flex" : "none";
  document.getElementById("cgstVal").innerHTML = formatINR(cgst);
  document.getElementById("sgstVal").innerHTML = formatINR(sgst);
  document.getElementById("grandTotalVal").innerHTML = formatINR(grand);
  renderPayExtra();
}

function setPayment(method) {
  paymentMethod = method;
  document.querySelectorAll(".pay-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.method === method);
  });
  renderPayExtra();
}

function renderPayExtra() {
  const box = document.getElementById("payExtra");
  const { grand } = getTotals();
  if (paymentMethod === "Cash") {
    box.innerHTML = `
      <label class="form-label" for="cashGiven">Cash Received (&#8377;)</label>
      <input id="cashGiven" type="number" min="0" placeholder="Enter amount received" oninput="updateChange()" />
      <div id="changeDue" style="color: var(--muted);">Change to return: &#8377;0.00</div>
    `;
  } else if (paymentMethod === "UPI") {
    box.innerHTML = `
      <div>Collect &#8377;${grand.toFixed(2)} via UPI (PhonePe / GPay / Paytm)</div>
      <input id="payRef" type="text" placeholder="Optional UTR / Ref ID" />
    `;
  } else {
    box.innerHTML = `
      <div>Swipe / Tap Card for &#8377;${grand.toFixed(2)}</div>
      <input id="payRef" type="text" placeholder="Optional Auth / Last 4 digits" />
    `;
  }
}

function updateChange() {
  const given = parseFloat(document.getElementById("cashGiven")?.value || "0");
  const { grand } = getTotals();
  const diff = given - grand;
  const el = document.getElementById("changeDue");
  if (!el) return;
  if (given > 0 && diff >= 0) {
    el.style.color = "var(--green)";
    el.innerHTML = `Change to return: &#8377;${diff.toFixed(2)}`;
  } else if (given > 0 && diff < 0) {
    el.style.color = "var(--red)";
    el.innerHTML = `Short by: &#8377;${Math.abs(diff).toFixed(2)}`;
  } else {
    el.style.color = "var(--muted)";
    el.innerHTML = "Change to return: &#8377;0.00";
  }
}

function setThermalWidth(w) {
  document.documentElement.style.setProperty("--thermal-width", w);
}

function completeBill() {
  if (!cart.length) return alert("Add at least one item to the bill.");
  const { subtotal, gstOn, cgst, sgst, grand } = getTotals();
  const orderType = document.getElementById("orderType").value;
  const tableRef = document.getElementById("tableRef").value.trim() || "Walk-In";
  const refEl = document.getElementById("payRef");
  const payRef = refEl ? refEl.value.trim() : "";
  const billNo = "SKD-" + Date.now().toString().slice(-6);
  const now = new Date().toLocaleString("en-IN");

  const record = {
    billNo,
    date: now,
    orderType,
    tableRef,
    items: cart.map(c => ({ ...c })),
    subtotal,
    gstOn,
    cgst,
    sgst,
    grand,
    paymentMethod,
    payRef
  };

  salesHistory.unshift(record);
  saveSales();

  const rows = record.items
    .map(c => `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td class="qty">${c.qty}</td>
        <td class="num">${c.price.toFixed(2)}</td>
        <td class="num">${(c.price * c.qty).toFixed(2)}</td>
      </tr>
    `)
    .join("");

  document.getElementById("receiptPrint").innerHTML = `
    <h3>Sannepally Kitchen's</h3>
    <p class="center">Odisha Family Dhaba</p>
    <p class="center">${now}<br>Bill: ${billNo} | ${orderType} (${escapeHtml(tableRef)})</p>
    <hr />
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th class="qty">Qty</th>
          <th class="num">Rate</th>
          <th class="num">Amt</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <hr />
    <table>
      <tr><td>Subtotal</td><td class="num">&#8377;${subtotal.toFixed(2)}</td></tr>
      ${gstOn ? `<tr><td>CGST (2.5%)</td><td class="num">&#8377;${cgst.toFixed(2)}</td></tr><tr><td>SGST (2.5%)</td><td class="num">&#8377;${sgst.toFixed(2)}</td></tr>` : ""}
      <tr class="grand-row"><td>Grand Total</td><td class="num">&#8377;${grand.toFixed(2)}</td></tr>
    </table>
    <hr />
    <p class="center">Paid via ${paymentMethod}${payRef ? " (" + escapeHtml(payRef) + ")" : ""}<br>Thank you! Visit Again.</p>
  `;

  openModal("receiptModal");
  clearCart();
}

// Menu Management: Add / Edit / Delete
function openAddItemModal() {
  document.getElementById("itemFormTitle").textContent = "Add New Menu Item";
  document.getElementById("editItemId").value = "";
  document.getElementById("formItemName").value = "";
  document.getElementById("formItemCat").value = "Veg Curry Items";
  document.getElementById("formItemPrice").value = "";
  document.getElementById("formItemType").value = "veg";
  openModal("itemFormModal");
}

function openEditItemModal(id) {
  const item = menu.find(m => m.id === id);
  if (!item) return;
  document.getElementById("itemFormTitle").textContent = "Edit Menu Item";
  document.getElementById("editItemId").value = String(item.id);
  document.getElementById("formItemName").value = item.name;
  document.getElementById("formItemCat").value = item.category;
  document.getElementById("formItemPrice").value = item.price;
  document.getElementById("formItemType").value = item.type;
  openModal("itemFormModal");
}

function saveItemForm() {
  const idStr = document.getElementById("editItemId").value;
  const name = document.getElementById("formItemName").value.trim();
  const category = document.getElementById("formItemCat").value;
  const price = parseFloat(document.getElementById("formItemPrice").value);
  const type = document.getElementById("formItemType").value;

  if (!name || isNaN(price) || price <= 0) return alert("Enter a valid item name and price.");

  if (idStr) {
    const id = Number(idStr);
    const item = menu.find(m => m.id === id);
    if (item) {
      item.name = name;
      item.category = category;
      item.price = price;
      item.type = type;
    }
  } else {
    const nextId = menu.reduce((max, m) => Math.max(max, m.id || 0), 0) + 1;
    menu.push({ id: nextId, name, category, price, type });
  }

  saveMenu();
  closeModal("itemFormModal");
  renderTabs();
  renderMenu();
  if (document.getElementById("manageModal").classList.contains("open")) renderManageList();
}

function deleteMenuItem(id) {
  const item = menu.find(m => m.id === id);
  if (!item) return;
  if (!confirm(`Delete "${item.name}" from the menu?`)) return;
  menu = menu.filter(m => m.id !== id);
  cart = cart.filter(c => c.id !== id);
  saveMenu();
  renderTabs();
  renderMenu();
  renderCart();
  renderManageList();
}

function resetDefaultMenu() {
  if (!confirm("Reset menu back to the 80 default extracted items? Custom edits will be lost.")) return;
  menu = INITIAL_MENU.map(x => ({ ...x }));
  saveMenu();
  renderTabs();
  renderMenu();
  renderManageList();
}

function renderManageList() {
  const q = (document.getElementById("manageSearch").value || "").trim().toLowerCase();
  const list = menu.filter(m => !q || m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q) || m.type.toLowerCase().includes(q));
  const box = document.getElementById("manageList");
  if (!list.length) {
    box.innerHTML = '<div class="cart-empty">No items match your search.</div>';
    return;
  }

  box.innerHTML = list
    .map(m => `
      <div class="manage-row">
        <div class="manage-info">
          <span class="dot ${m.type}"></span>
          <div>
            <div class="manage-title">${escapeHtml(m.name)}</div>
            <div class="manage-meta">${escapeHtml(m.category)} &bull; ${m.type === "nonveg" ? "Non-Veg" : m.type === "egg" ? "Egg" : "Veg"} &bull; &#8377;${m.price}</div>
          </div>
        </div>
        <div class="manage-actions">
          <button class="btn btn-sm" type="button" onclick="openEditItemModal(${m.id})">Edit</button>
          <button class="btn btn-danger btn-sm" type="button" onclick="deleteMenuItem(${m.id})">Delete</button>
        </div>
      </div>
    `)
    .join("");
}

function renderHistory() {
  const totalSales = salesHistory.reduce((s, r) => s + r.grand, 0);
  document.getElementById("historySummary").innerHTML = `Total Orders: ${salesHistory.length} &bull; Total Revenue: &#8377;${totalSales.toFixed(2)}`;
  const box = document.getElementById("historyList");
  if (!salesHistory.length) {
    box.innerHTML = '<div class="cart-empty">No bills completed yet.</div>';
    return;
  }

  box.innerHTML = salesHistory
    .slice(0, 30)
    .map(r => `
      <div class="manage-row">
        <div>
          <div class="manage-title">${r.billNo} &bull; ${r.paymentMethod}</div>
          <div class="manage-meta">${r.date} | ${r.orderType}</div>
        </div>
        <strong>&#8377;${r.grand.toFixed(2)}</strong>
      </div>
    `)
    .join("");
}

function clearHistory() {
  if (!confirm("Clear saved sales history?")) return;
  salesHistory = [];
  saveSales();
  renderHistory();
}

function openModal(id) {
  if (id === "historyModal") renderHistory();
  if (id === "manageModal") renderManageList();
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

renderTabs();
renderMenu();
renderCart();
