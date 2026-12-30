/* Main features & logic. Data is in the separate data file (products.js / menu.js). */
let cart = {};
document.getElementById("menuGrid").innerHTML = MENU.map(
  (
    m,
    i,
  ) => `<div class="card"><img src="images/${m[3]}" alt="${m[0]}" onerror="this.style.display='none'">
<div class="in"><h3>${m[0]}</h3><p class="muted" style="margin:0">${m[1]}</p><div class="row"><span class="price">₹${m[2]}</span><button class="add" onclick="add(${i})">Add +</button></div></div></div>`,
).join("");
function add(i) {
  cart[i] = (cart[i] || 0) + 1;
  render();
}
function render() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0),
    t = Object.keys(cart).reduce((s, i) => s + MENU[i][2] * cart[i], 0);
  const bar = document.getElementById("cartbar");
  bar.style.display = n ? "flex" : "none";
  document.getElementById("cartInfo").textContent =
    `🛒 ${n} items · ₹${t.toLocaleString("en-IN")}`;
}
function order() {
  const ids = Object.keys(cart);
  if (!ids.length) return;
  const o = {
    id: "SR" + Date.now().toString().slice(-6),
    date: new Date().toLocaleString("en-IN"),
    type: "Food Order",
    items: ids.map((i) => MENU[i][0] + " ×" + cart[i]).join(", "),
    total: ids.reduce((s, i) => s + MENU[i][2] * cart[i], 0),
    status: "New",
  };
  save(o);
  alert(
    "🎉 Order " +
      o.id +
      " placed! Restaurant admin dashboard me order dikh jayega.",
  );
  cart = {};
  render();
}
function book(e) {
  e.preventDefault();
  const o = {
    id: "SR" + Date.now().toString().slice(-6),
    date: new Date().toLocaleString("en-IN"),
    type: "Table Booking",
    items: `${bName.value} · ${bPhone.value} · ${bDate.value} ${bTime.value} · ${bGuests.value}`,
    total: 0,
    status: "New",
  };
  save(o);
  alert("✅ Table reserved! Booking " + o.id + " admin dashboard me dikhegi.");
  e.target.reset();
}
function save(o) {
  try {
    const a = JSON.parse(localStorage.getItem("spice_orders") || "[]");
    a.unshift(o);
    localStorage.setItem("spice_orders", JSON.stringify(a));
  } catch (e) {}
}
