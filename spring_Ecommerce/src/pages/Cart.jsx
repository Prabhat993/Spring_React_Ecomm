import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Trash, ArrowLeft, Package, CheckCircle } from "@phosphor-icons/react";
import { useCart } from "../context/CartContext";
import { orderApi } from "../services/api";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [form, setForm] = useState({ customerName: "", email: "" });
  const [placing, setPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [error, setError] = useState(null);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.email.trim()) return;
    setPlacing(true);
    setError(null);
    try {
      const orderRequest = {
        customerName: form.customerName,
        email: form.email,
        items: items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
      };
      const res = await orderApi.place(orderRequest);
      setOrderPlaced(res.data);
      clearCart();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (orderPlaced) return (
    <div className="page-wrapper" style={{ paddingTop: "4rem", paddingBottom: "4rem", textAlign: "center" }}>
      <div className="glass-card" style={{ maxWidth: "500px", margin: "0 auto", padding: "3rem 2rem" }}>
        <CheckCircle size={64} color="var(--success)" weight="fill" style={{ marginBottom: "1.5rem" }} />
        <h2 style={{ fontSize: "1.75rem", fontWeight: "800", marginBottom: "0.75rem" }}>Order Placed!</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
          Thank you, <strong style={{ color: "var(--text-primary)" }}>{orderPlaced.customerName}</strong>!
        </p>
        <div className="glass-card" style={{ padding: "1rem 1.5rem", marginBottom: "2rem", textAlign: "left" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Order ID</span>
            <span className="mono" style={{ color: "var(--accent-light)", fontSize: "0.85rem", fontWeight: "700" }}>{orderPlaced.orderId}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Status</span>
            <span className="badge badge-success">{orderPlaced.status}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
          <Link to="/orders" className="btn-secondary">View Orders</Link>
        </div>
      </div>
    </div>
  );

  if (items.length === 0) return (
    <div className="page-wrapper" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
      <div className="empty-state" style={{ minHeight: "60vh" }}>
        <ShoppingCart size={64} color="var(--text-muted)" weight="thin" />
        <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-secondary)" }}>Your cart is empty</h2>
        <p>Start adding products to your cart</p>
        <Link to="/products" className="btn-primary">
          <Package size={16} weight="fill" /> Browse Products
        </Link>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <Link to="/products" className="btn-secondary" style={{ marginBottom: "2rem", display: "inline-flex" }}>
        <ArrowLeft size={16} weight="bold" /> Continue Shopping
      </Link>
      <h1 className="section-heading" style={{ marginBottom: "2rem" }}>Your Cart</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "2rem", alignItems: "start" }}>
        {/* Cart Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="glass-card" style={{ padding: "1.25rem", display: "flex", gap: "1.25rem", alignItems: "center" }}>
              <div style={{ width: "80px", height: "80px", background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", overflow: "hidden", flexShrink: 0 }}>
                <img src={`http://localhost:8080/api/product/${product.id}/image`} alt={product.name}
                  onError={e => { e.target.style.display = "none"; }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "600" }}>{product.brand} &middot; {product.category}</p>
                <h3 style={{ fontWeight: "700", fontSize: "0.95rem", marginBottom: "0.25rem" }}>{product.name}</h3>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: "700", color: "var(--accent-light)" }}>
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ display: "flex", alignItems: "center", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "8px" }}>
                  <button onClick={() => updateQuantity(product.id, quantity - 1)} style={{ padding: "0.4rem 0.8rem", background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", fontSize: "1rem", fontWeight: "700" }}>-</button>
                  <span style={{ padding: "0.4rem 0.6rem", fontWeight: "700", minWidth: "32px", textAlign: "center" }}>{quantity}</span>
                  <button onClick={() => updateQuantity(product.id, quantity + 1)} style={{ padding: "0.4rem 0.8rem", background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", fontSize: "1rem", fontWeight: "700" }}>+</button>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: "700", minWidth: "80px", textAlign: "right" }}>
                  ₹{(Number(product.price) * quantity).toLocaleString("en-IN")}
                </span>
                <button onClick={() => removeFromCart(product.id)} className="btn-danger" style={{ padding: "0.4rem 0.6rem" }}>
                  <Trash size={14} weight="fill" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ position: "sticky", top: "90px" }}>
          <div className="glass-card" style={{ padding: "1.75rem" }}>
            <h2 style={{ fontWeight: "800", fontSize: "1.2rem", marginBottom: "1.5rem" }}>Order Summary</h2>

            <div className="divider" style={{ marginBottom: "1.25rem" }} />

            {items.map(({ product, quantity }) => (
              <div key={product.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", fontSize: "0.875rem" }}>
                <span style={{ color: "var(--text-secondary)" }}>{product.name} &times; {quantity}</span>
                <span style={{ fontWeight: "600" }}>₹{(Number(product.price) * quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}

            <div className="divider" style={{ margin: "1.25rem 0" }} />

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
              <span style={{ fontWeight: "700", fontSize: "1rem" }}>Total</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: "800", fontSize: "1.25rem", color: "var(--accent-light)" }}>
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <div style={{ marginBottom: "1rem" }}>
                <label className="form-label">Full Name</label>
                <input className="input-field" value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} placeholder="Your name" required />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <label className="form-label">Email Address</label>
                <input className="input-field" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" required />
              </div>

              {error && (
                <div style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "0.75rem 1rem", fontSize: "0.85rem", color: "var(--error)", marginBottom: "1rem" }}>
                  {error}
                </div>
              )}

              <button type="submit" className="btn-primary" disabled={placing} style={{ width: "100%", justifyContent: "center", padding: "0.85rem", fontSize: "1rem" }}>
                {placing ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          div[style*="grid-template-columns: 1fr 380px"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
