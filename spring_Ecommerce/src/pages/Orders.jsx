import { useState, useEffect } from "react";
import { ClipboardText, Package, CaretDown, CaretUp } from "@phosphor-icons/react";
import { orderApi } from "../services/api";

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  const total = order.items?.reduce((sum, i) => sum + Number(i.subTotal), 0) || 0;

  return (
    <div className="glass-card" style={{ overflow: "hidden" }}>
      <div
        style={{ padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
        onClick={() => setExpanded(e => !e)}
      >
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "600", marginBottom: "0.2rem" }}>ORDER ID</p>
            <p className="mono" style={{ fontWeight: "700", color: "var(--accent-light)", fontSize: "0.9rem" }}>{order.orderId}</p>
          </div>
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "600", marginBottom: "0.2rem" }}>CUSTOMER</p>
            <p style={{ fontWeight: "600", fontSize: "0.9rem" }}>{order.customerName}</p>
          </div>
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "600", marginBottom: "0.2rem" }}>DATE</p>
            <p style={{ fontWeight: "600", fontSize: "0.9rem" }}>{order.orderDate}</p>
          </div>
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "600", marginBottom: "0.2rem" }}>TOTAL</p>
            <p className="mono" style={{ fontWeight: "700", color: "var(--text-primary)", fontSize: "0.9rem" }}>₹{total.toLocaleString("en-IN")}</p>
          </div>
          <span className="badge badge-success">{order.status}</span>
        </div>
        <div style={{ color: "var(--text-muted)" }}>
          {expanded ? <CaretUp size={18} /> : <CaretDown size={18} />}
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid var(--border)", padding: "1.25rem 1.5rem" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "600", marginBottom: "0.5rem" }}>EMAIL: {order.email}</p>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
            <thead>
              <tr style={{ color: "var(--text-muted)", textAlign: "left" }}>
                <th style={{ padding: "0.5rem 0", fontWeight: "600" }}>Product</th>
                <th style={{ padding: "0.5rem 0", fontWeight: "600" }}>Qty</th>
                <th style={{ padding: "0.5rem 0", fontWeight: "600", textAlign: "right" }}>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item, i) => (
                <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "0.6rem 0" }}>{item.productname}</td>
                  <td style={{ padding: "0.6rem 0" }}>{item.quantity}</td>
                  <td className="mono" style={{ padding: "0.6rem 0", textAlign: "right", fontWeight: "600", color: "var(--accent-light)" }}>
                    ₹{Number(item.subTotal).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    orderApi.getAll()
      .then(res => setOrders(res.data))
      .catch(() => setError("Could not load orders."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-wrapper" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <ClipboardText size={32} color="var(--accent-light)" weight="fill" />
        <div>
          <h1 className="section-heading">Order History</h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>{orders.length} orders total</p>
        </div>
      </div>

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: "80px" }} />)}
        </div>
      ) : error ? (
        <div className="empty-state">
          <p style={{ color: "var(--error)" }}>{error}</p>
          <p style={{ fontSize: "0.85rem" }}>Make sure the backend is running at port 8080</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <Package size={56} color="var(--text-muted)" weight="thin" />
          <h3 style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--text-secondary)" }}>No orders yet</h3>
          <p>Place your first order from the cart</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {orders.map(o => <OrderCard key={o.orderId} order={o} />)}
        </div>
      )}
    </div>
  );
}
