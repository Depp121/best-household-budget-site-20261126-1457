// HomeBudget: dashboard, expenses, 50/30/20 calculator, goals.
// All state starts in data.js; adding or deleting an expense updates
// the category totals, the dashboard and the count line at once.
import { household, categories, transactions, goals, fiftyThirtyTwenty } from "./data.js";

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = (n) => "$" + Math.round(n).toLocaleString("en-US");

let txs = transactions.map((t) => ({ ...t }));
let nextId = Math.max(...txs.map((t) => t.id)) + 1;

const $ = (id) => document.getElementById(id);

function spentByCategory() {
  const spent = {};
  for (const c of categories) spent[c.id] = 0;
  for (const t of txs) {
    if (spent[t.category] !== undefined) spent[t.category] += t.amount;
  }
  // Rent and the savings transfer are fixed bills, not receipts: the
  // receipt list holds every other purchase, and its sums match the
  // category totals exactly.
  spent.housing = categories.find((c) => c.id === "housing").spent;
  spent.savings = categories.find((c) => c.id === "savings").spent;
  return spent;
}

function renderStats() {
  const spent = spentByCategory();
  const totalBudget = categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = categories.reduce((s, c) => s + spent[c.id], 0);
  const left = household.income - totalSpent;
  const rate = Math.round((spent.savings / household.income) * 100);
  $("stats").innerHTML = `
    <div class="stat"><div class="k">Take-home pay</div><div class="v">${money0(household.income)}</div><div class="s">${household.incomeNote}</div></div>
    <div class="stat"><div class="k">Budgeted</div><div class="v">${money0(totalBudget)}</div><div class="s">across ${categories.length} categories</div></div>
    <div class="stat"><div class="k">Spent so far</div><div class="v">${money0(totalSpent)}</div><div class="s">of ${money0(totalBudget)} budgeted</div></div>
    <div class="stat good"><div class="k">Left this month</div><div class="v">${money0(left)}</div><div class="s">savings rate ${rate}%</div></div>`;
}

function renderCats() {
  const spent = spentByCategory();
  $("cats").innerHTML = categories.map((c) => {
    const pct = Math.min(100, Math.round((spent[c.id] / c.budget) * 100));
    const cls = pct >= 90 ? "hot" : pct >= 70 ? "warm" : "";
    return `<div class="cat">
      <div class="row"><span class="name">${c.name}</span>
      <span class="nums">${money(spent[c.id])} of ${money0(c.budget)} &middot; ${pct}%</span></div>
      <div class="bar ${cls}"><i style="width:${pct}%"></i></div>
      <div class="note">${c.note}</div>
    </div>`;
  }).join("");
}

function renderTx() {
  const cat = $("filter-cat").value;
  const q = $("filter-q").value.trim().toLowerCase();
  const shown = txs.filter((t) =>
    (!cat || t.category === cat) &&
    (!q || t.store.toLowerCase().includes(q)));
  const catName = (id) => (categories.find((c) => c.id === id) || {}).name || id;
  $("tx-body").innerHTML = shown.map((t) => `<tr>
      <td>${t.date}</td><td>${t.store}</td><td>${catName(t.category)}</td>
      <td class="num">${money(t.amount)}</td>
      <td><button data-del="${t.id}">Delete</button></td>
    </tr>`).join("") || `<tr><td colspan="5">No expenses match that filter.</td></tr>`;
  const total = shown.reduce((s, t) => s + t.amount, 0);
  $("tx-count").textContent =
    `${shown.length} of ${txs.length} expenses shown · ${money(total)} in view`;
}

function renderCalc() {
  const income = Number($("calc-income").value) || 0;
  const split = fiftyThirtyTwenty(income);
  $("split").innerHTML = `
    <div class="stat"><div class="k">Needs &middot; 50%</div><div class="v">${money0(split.needs)}</div><div class="s">rent, food, bills, transport</div></div>
    <div class="stat"><div class="k">Wants &middot; 30%</div><div class="v">${money0(split.wants)}</div><div class="s">dining, streaming, fun</div></div>
    <div class="stat good"><div class="k">Savings &middot; 20%</div><div class="v">${money0(split.savings)}</div><div class="s">emergency fund first</div></div>`;
  const spent = spentByCategory();
  const needs = ["housing", "groceries", "transport", "utilities", "health"].reduce((s, id) => s + spent[id], 0);
  const wants = ["dining", "entertainment", "clothing", "misc"].reduce((s, id) => s + spent[id], 0);
  $("compare").innerHTML = `<h3>How the Riveras compare</h3>
    <table><tr><th></th><th class="num">50/30/20 says</th><th class="num">Riveras spend</th></tr>
    <tr><td>Needs</td><td class="num">${money0(split.needs)}</td><td class="num">${money0(needs)}</td></tr>
    <tr><td>Wants</td><td class="num">${money0(split.wants)}</td><td class="num">${money0(wants)}</td></tr>
    <tr><td>Savings</td><td class="num">${money0(split.savings)}</td><td class="num">${money0(spent.savings)}</td></tr></table>
    <p>The family is over on needs (rent is high), well under on wants, and short of the 20% savings target — the $800 transfer is fixed on payday, before anything else is spent.</p>`;
}

function renderGoals() {
  $("goals").innerHTML = goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="goal">
      <div class="row"><span class="name">${g.name}</span><span class="pct">${pct}%</span></div>
      <div class="row"><span>${money0(g.saved)} saved of ${money0(g.target)}</span><span>${money0(g.target - g.saved)} to go</span></div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="note">${g.note}</div>
    </div>`;
  }).join("");
}

function renderAll() {
  renderStats();
  renderCats();
  renderTx();
  renderCalc();
  renderGoals();
}

function route() {
  const page = (location.hash.replace("#/", "") || "dashboard").split("/")[0];
  const known = ["dashboard", "expenses", "calculator", "goals"];
  const view = known.includes(page) ? page : "dashboard";
  for (const v of known) $("view-" + v).hidden = v !== view;
  for (const a of document.querySelectorAll("[data-nav]")) {
    a.classList.toggle("active", a.dataset.nav === view);
  }
  window.scrollTo(0, 0);
}

function fillSelects() {
  const opts = categories.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
  $("filter-cat").insertAdjacentHTML("beforeend", opts);
  $("add-cat").innerHTML = opts;
}

fillSelects();
renderAll();
route();
window.addEventListener("hashchange", route);
$("filter-cat").addEventListener("change", renderTx);
$("filter-q").addEventListener("input", renderTx);
$("calc-income").addEventListener("input", renderCalc);
$("tx-body").addEventListener("click", (e) => {
  const id = e.target.dataset && e.target.dataset.del;
  if (!id) return;
  txs = txs.filter((t) => t.id !== Number(id));
  renderStats();
  renderCats();
  renderTx();
});
$("add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = Number($("add-amount").value);
  if (!amount || amount <= 0) return;
  txs.unshift({
    id: nextId++,
    date: $("add-date").value.trim() || "27 Nov",
    store: $("add-store").value.trim(),
    category: $("add-cat").value,
    amount,
  });
  e.target.reset();
  $("add-date").value = "27 Nov";
  renderStats();
  renderCats();
  renderTx();
  location.hash = "#/expenses";
});
