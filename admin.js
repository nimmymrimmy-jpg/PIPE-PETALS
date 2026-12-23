(() => {
  const message = document.getElementById("adminMessage");
  const card = document.getElementById("ordersCard");
  const list = document.getElementById("ordersList");
  if (!window.firebase || !window.PIPE_PETALS_FIREBASE_CONFIG?.apiKey) {
    message.textContent = "Firebase is not configured yet. Complete FIREBASE_SETUP.md first.";
    return;
  }
  const db = firebase.firestore();
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  async function loadOrders() {
    const snap = await db.collection("orders").get();
    const orders = snap.docs.map(doc => ({id:doc.id,...doc.data()}))
      .sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));
    if (!orders.length) { list.textContent = "No customer orders have been saved yet."; return; }
    list.innerHTML = '<table class="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
      orders.map(o => '<tr><td>'+escapeHtml(o.id)+'</td><td>'+escapeHtml(o.customerEmail||o.customerPhone||"Customer")+'</td><td>'+(o.items||[]).map(i=>escapeHtml(i.name)+" × "+escapeHtml(i.quantity)).join("<br>")+'</td><td>₹'+escapeHtml(o.subtotal)+'</td><td><select data-order-status="'+escapeHtml(o.id)+'">'+["Pending","Confirmed","Preparing","Shipped","Delivered","Cancelled"].map(v=>'<option '+(o.status===v?'selected':'')+'>'+v+'</option>').join("")+'</select></td></tr>').join("") +
      '</tbody></table>';
    list.querySelectorAll("[data-order-status]").forEach(sel => sel.addEventListener("change", async () => {
      try {
        await db.collection("orders").doc(sel.dataset.orderStatus).update({status:sel.value,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
        message.textContent = "Order status updated.";
      } catch(e) { message.textContent = "Could not update order status: "+e.message; }
    }));
  }
  firebase.auth().onAuthStateChanged(async user => {
    if (!user) { message.textContent = "Please sign in through the Admin tab on the storefront first."; return; }
    try {
      const profile = await db.collection("users").doc(user.uid).get();
      if (!profile.exists || profile.data().role !== "admin") {
        message.textContent = "Access denied. This account is not an authorized administrator.";
        return;
      }
      message.textContent = "Signed in as an authorized administrator.";
      card.hidden = false;
      await loadOrders();
    } catch(e) { message.textContent = "Unable to verify admin access: "+e.message; }
  });
  document.getElementById("adminSignOut").addEventListener("click", async () => {
    await firebase.auth().signOut();
    location.href = "index.html";
  });
})();