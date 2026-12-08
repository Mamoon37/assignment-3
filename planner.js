// R = last digit of roll number 265
const R = 5;
const DISCOUNT_RATE = 5 + R;          // 10 %
const SERVICE_CHARGE = 100 + 20 * R;  // PKR 200
let plan = [];                        // selected items: {id, name, category, price, qty}
let lastTotal = 0;

const $ = id => document.getElementById(id);

function getMaxQty(item) {
  return Math.min(item.capacity, 2 + R);
}

function filterCatalogue(text, category) {
  const q = text.trim().toLowerCase();
  return catalogue.filter(item =>
    item.name.toLowerCase().includes(q) &&
    (category === "all" || item.category === category));
}

function showMessage(text, cls) {
  const m = $("message");
  m.textContent = text;
  m.className = cls;
}

function renderCatalogue(list) {
  const body = document.querySelector("#catalogueTable tbody");
  body.textContent = "";
  $("noResults").hidden = list.length > 0;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const tr = document.createElement("tr");
    [item.name, item.category, item.price.toFixed(2), String(getMaxQty(item)), item.description]
      .forEach(text => {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      });
    const qty = document.createElement("input");
    qty.type = "number"; qty.min = "1"; qty.value = "1"; qty.className = "qty";
    qty.setAttribute("aria-label", "Quantity for " + item.name);
    const btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "Add";
    btn.addEventListener("click", () => handleAdd(item, qty.value));
    const td = document.createElement("td");
    td.append(qty, btn);
    tr.appendChild(td);
    body.appendChild(tr);
  }
}

function applyFilters() {
  renderCatalogue(filterCatalogue($("search").value, $("categoryFilter").value));
}

// while loop: search the plan for an existing ID
function findPlanIndex(id) {
  let i = 0;
  while (i < plan.length && plan[i].id !== id) {
    i++;
  }
  return i < plan.length ? i : -1;
}

function hasTour() {
  return plan.some(p => p.category !== "Add-ons");
}

// Returns {ok, msg}
function addToPlan(item, qty) {
  const max = getMaxQty(item);
  const idx = findPlanIndex(item.id);
  const current = idx === -1 ? 0 : plan[idx].qty;
  // Additional rule: add-ons need at least one tour in the plan
  if (item.category === "Add-ons" && !hasTour()) {
    return { ok: false, msg: "Add a tour before adding add-ons." };
  }
  if (current + qty > max) {
    return { ok: false, msg: item.name + ": maximum is " + max + " (you already have " + current + ")." };
  }
  if (idx === -1) {
    plan.push({ id: item.id, name: item.name, category: item.category, price: item.price, qty: qty });
  } else {
    plan[idx].qty += qty;
  }
  return { ok: true, msg: item.name + " added (quantity now " + (current + qty) + ")." };
}

function handleAdd(item, rawQty) {
  const qty = Number(rawQty);              // convert string input to number
  if (rawQty.trim() === "" || !Number.isInteger(qty) || qty < 1) {
    showMessage("Enter a whole quantity of 1 or more.", "error");
    return;
  }
  const result = addToPlan(item, qty);
  showMessage(result.msg, result.ok ? "ok" : "error");
  updateAll();
}

function removeFromPlan(id) {
  const idx = findPlanIndex(id);
  if (idx === -1) return;
  plan.splice(idx, 1);
  if (!hasTour() && plan.length > 0) {      // add-ons cannot stand alone
    plan = [];
    showMessage("Last tour removed, so add-ons were removed too.", "warn");
  } else {
    showMessage("Item removed.", "ok");
  }
  updateAll();
}

function changeQty(id, rawQty, input) {
  const idx = findPlanIndex(id);
  const item = catalogue.find(c => c.id === id);
  const qty = Number(rawQty);
  if (rawQty.trim() === "" || !Number.isInteger(qty) || qty < 1 || qty > getMaxQty(item)) {
    showMessage("Quantity must be a whole number from 1 to " + getMaxQty(item) + ".", "error");
    input.value = plan[idx].qty;
    return;
  }
  plan[idx].qty = qty;
  showMessage("Quantity updated.", "ok");
  updateAll();
}

function renderPlan() {
  const body = document.querySelector("#planTable tbody");
  body.textContent = "";
  if (plan.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4; td.textContent = "Your plan is empty.";
    tr.appendChild(td); body.appendChild(tr);
    return;
  }
  plan.forEach(p => {
    const tr = document.createElement("tr");
    const name = document.createElement("td"); name.textContent = p.name;
    const qtyTd = document.createElement("td");
    const qty = document.createElement("input");
    qty.type = "number"; qty.className = "qty"; qty.value = p.qty;
    qty.setAttribute("aria-label", "Quantity for " + p.name);
    qty.addEventListener("change", () => changeQty(p.id, qty.value, qty));
    qtyTd.appendChild(qty);
    const cost = document.createElement("td"); cost.textContent = (p.price * p.qty).toFixed(2);
    const rm = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "danger"; btn.textContent = "Remove";
    btn.addEventListener("click", () => removeFromPlan(p.id));
    rm.appendChild(btn);
    [name, qtyTd, cost, rm].forEach(td => tr.appendChild(td));
    body.appendChild(tr);
  });
}

// Subtotal -> discount (>= 3 distinct items) -> service charge -> total
function calculateQuotation(items) {
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    const price = items[i].price, qty = items[i].qty;
    if (typeof price !== "number" || isNaN(price) || price < 0 || !Number.isInteger(qty) || qty < 1) {
      throw new Error("Invalid price or quantity for " + items[i].name);
    }
    subtotal += price * qty;
  }
  const distinct = items.length;
  const discount = distinct >= 3 ? Math.round(subtotal * DISCOUNT_RATE) / 100 : 0;
  const service = distinct > 0 ? SERVICE_CHARGE : 0;
  return { subtotal, discount, service, distinct, total: subtotal - discount + service };
}

function updateQuotation() {
  try {
    const q = calculateQuotation(plan);
    lastTotal = q.total;
    $("distinct").textContent = q.distinct;
    $("subtotal").textContent = q.subtotal.toFixed(2);
    $("discount").textContent = q.discount.toFixed(2);
    $("service").textContent = q.service.toFixed(2);
    $("total").textContent = q.total.toFixed(2);
    $("total").style.color = q.total > 0 ? "#1b4f72" : "#555";   // direct style change
    console.log("Quotation:", q);
  } catch (err) {
    showMessage("Calculation error: " + err.message, "error");
  }
}

// Returns {cls, msg}; blank / negative / non-numeric are invalid, 0 is valid
function checkBudget(raw, total) {
  const text = raw.trim();
  if (text === "") return { cls: "error", msg: "Enter a budget (0 or more)." };
  const budget = Number(text);
  if (isNaN(budget) || budget < 0) return { cls: "error", msg: "Budget must be a number, 0 or greater." };
  const diff = Math.round((budget - total) * 100) / 100;
  if (diff > 0) return { cls: "ok", msg: "Within budget. Remaining: PKR " + diff.toFixed(2) };
  if (diff === 0) return { cls: "warn", msg: "Exactly on budget." };
  return { cls: "error", msg: "Over budget by PKR " + Math.abs(diff).toFixed(2) };
}

function showBudget() {
  const r = checkBudget($("budget").value, lastTotal);
  $("budgetResult").textContent = r.msg;
  $("budgetResult").className = r.cls;
}

function updateAll() {
  renderPlan();
  updateQuotation();
  if ($("budget").value.trim() !== "") showBudget();
}

// ---- events ----
$("search").addEventListener("input", applyFilters);
$("categoryFilter").addEventListener("change", applyFilters);
$("resetFilters").addEventListener("click", () => {
  $("search").value = "";
  $("categoryFilter").value = "all";
  applyFilters();
});
$("checkBudget").addEventListener("click", showBudget);
$("budget").addEventListener("input", showBudget);
$("clearPlan").addEventListener("click", () => {
  if (plan.length === 0) { showMessage("The plan is already empty.", "warn"); return; }
  if (confirm("Clear the whole plan?")) {
    plan = [];
    showMessage("Plan cleared.", "ok");
    updateAll();
  }
});

applyFilters();
updateAll();
