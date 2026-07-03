import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ShoppingCart, ArrowLeft, Package, Tag, Calendar, Check } from "@phosphor-icons/react";
import { productApi } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    productApi.getById(id)
      .then(res => setProduct(res.data))
      .catch(() => navigate("/products"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return (
    <div className="page-wrapper" style={{ paddingTop: "3rem" }}>
      <div className="skeleton" style={{ height: "500px", borderRadius: "var(--radius-xl)" }} />
    </div>
  );

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const imageUrl = productApi.getImageUrl(product.id);
  const hasImage = product.imagename && !imgError;
  const inStock = product.productAvaiilabel && product.stockQuantity > 0;

  return (
    <div className="page-wrapper" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <Link to="/products" className="btn-secondary" style={{ marginBottom: "2rem", display: "inline-flex" }}>
        <ArrowLeft size={16} weight="bold" /> Back to Products
      </Link>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
        {/* Image */}
        <div style={{ position: "sticky", top: "90px" }}>
          <div className="glass-card" style={{ overflow: "hidden", aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {hasImage ? (
              <img src={imageUrl} alt={product.name} onError={() => setImgError(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", color: "var(--text-muted)" }}>
                <Package size={80} weight="thin" />
                <span style={{ fontSize: "0.9rem" }}>No image available</span>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="fade-in">
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
            <span className="badge badge-accent"><Tag size={10} style={{ marginRight: "0.3rem" }} />{product.category}</span>
            <span className={`badge ${inStock ? "badge-success" : "badge-error"}`}>
              {inStock ? <><Check size={10} weight="bold" style={{ marginRight: "0.3rem" }} />In Stock</> : "Out of Stock"}
            </span>
          </div>

          <h1 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: "800", lineHeight: "1.2", marginBottom: "0.5rem" }}>
            {product.name}
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", fontWeight: "600", marginBottom: "1.5rem" }}>by {product.brand}</p>

          <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "2rem", fontSize: "1rem" }}>
            {product.description}
          </p>

          {/* Price */}
          <div className="glass-card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--accent-light)", fontFamily: "'JetBrains Mono', monospace", marginBottom: "0.5rem" }}>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </div>
            <div style={{ display: "flex", gap: "2rem" }}>
              <div>
                <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Stock</span>
                <div style={{ fontWeight: "700", color: "var(--text-primary)" }}>{product.stockQuantity} units</div>
              </div>
              {product.releaseDate && (
                <div>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <Calendar size={11} /> Released
                  </span>
                  <div style={{ fontWeight: "700", color: "var(--text-primary)" }}>{product.releaseDate}</div>
                </div>
              )}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          {inStock && (
            <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "8px", overflow: "hidden" }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: "0.6rem 1rem", background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", fontSize: "1.1rem", fontWeight: "700" }}>-</button>
                <span style={{ padding: "0.6rem 1rem", fontWeight: "700", fontSize: "1rem", minWidth: "40px", textAlign: "center" }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stockQuantity, q + 1))} style={{ padding: "0.6rem 1rem", background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", fontSize: "1.1rem", fontWeight: "700" }}>+</button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary" style={{ flex: 1, padding: "0.7rem 1.5rem", fontSize: "1rem" }}>
                {added ? <><Check size={16} weight="bold" /> Added!</> : <><ShoppingCart size={16} weight="fill" /> Add to Cart</>}
              </button>
            </div>
          )}

          <Link to="/cart" className="btn-secondary" style={{ display: "flex", justifyContent: "center" }}>
            View Cart
          </Link>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
