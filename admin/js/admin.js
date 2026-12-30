/* Admin dashboard logic — reads orders/enquiries saved by the website. */
const KEY = "spice_orders";
const get = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch (e) {
    return [];
  }
};
function render() {
  const a = get();
  document.getElementById("k1").textContent = a.length;
  document.getElementById("k2").textContent = a.filter(
    (o) => o.status === "New",
  ).length;
  document.getElementById("k3").textContent =
    "₹" + a.reduce((s, o) => s + (o.total || 0), 0).toLocaleString("en-IN");
  document.getElementById("list").innerHTML = a.length
    ? `<table><thead><tr><th>ID</th><th>Date</th><th>Details</th><th>Amount</th><th>Status</th></tr></thead><tbody>${a
        .map(
          (
            o,
            i,
          ) => `<tr><td><strong>${o.id}</strong><br><small>${o.type || ""}</small></td><td>${o.date}</td><td>${o.items}</td><td>${o.total ? "₹" + o.total.toLocaleString("en-IN") : "—"}</td>
<td><select onchange="setS(${i},this.value)">${["New", "Preparing", "Done"].map((s) => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></td></tr>`,
        )
        .join("")}</tbody></table>`
    : "<p class='muted'>Abhi kuch nahi hai. Website se order ya table booking karke dekho — yahan dikhega.</p>";
}
function setS(i, s) {
  const a = get();
  a[i].status = s;
  localStorage.setItem(KEY, JSON.stringify(a));
  render();
}
render();
