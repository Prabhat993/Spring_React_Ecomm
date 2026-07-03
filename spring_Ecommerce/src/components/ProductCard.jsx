import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Tag, Star } from "@phosphor-icons/react";
import { useCart } from "../context/CartContext";
import { productApi } from "../services/api";

// Unsplash category image map - always shows a real product-like photo
const CATEGORY_IMAGES = {
  "Electronics":   "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80",
  "Clothing":      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80",
  "Books":         "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
  "Home & Garden": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
  "Sports":        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80",
  "Beauty":        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
  "Other":         "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
};

const CATEGORY_PALETTE = {
  "Electronics":   { color: "#4f46e5", bg: "#eef2ff", border: "#c7d2fe" },
  "Clothing":      { color: "#db2777", bg: "#fdf2f8", border: "#fbcfe8" },
  "Books":         { color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
  "Home & Garden": { color: "#059669", bg: "#ecfdf5", border: "#a7f3d0" },
  "Sports":        { color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe" },
  "Beauty":        { color: "#9333ea", bg: "#faf5ff", border: "#e9d5ff" },
  "Other":         { color: "#6b7280", bg: "#f9fafb", border: "#e5e7eb" },
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [imgSrc, setImgSrc] = useState(productApi.getImageUrl(product.id));
  const [usedFallback, setUsedFallback] = useState(false);

  const palette = CATEGORY_PALETTE[product.category] || CATEGORY_PALETTE["Other"];
  const fallbackImg = CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES["Other"];
  const inStock = product.productAvaiilabel && product.stockQuantity > 0;

  const handleImgError = () => {
    if (!usedFallback) {
      setUsedFallback(true);
      setImgSrc(fallbackImg);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inStock) addToCart(product);
  };

  return (
    <Link to={`/products/${product.id}`} style={{ textDecoration: "none" }}>
      <div className="card" style={{ overflow: "hidden", cursor: "pointer", height: "100%", display: "flex", flexDirection: "column" }}>

        {/* Image */}
        <div style={{ position: "relative", height: "210px", overflow: "hidden", background: palette.bg }}>
          <img
            src={imgSrc}
            alt={product.name}
            onError={handleImgError}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)" }}
            onMouseEnter={e => e.target.style.transform = "scale(1.07)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
          />

          {/* Gradient overlay at bottom */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "70px", background: "linear-gradient(to top, rgba(0,0,0,0.35), transparent)" }} />

          {/* Stock badge */}
          <div style={{ position: "absolute", top: "0.75rem", right: "0.75rem" }}>
            <span className={`badge ${inStock ? "badge-success" : "badge-error"}`}>
              {inStock ? "● In Stock" : "● Out of Stock"}
            </span>
          </div>

          {/* Category badge */}
          <div style={{ position: "absolute", bottom: "0.75rem", left: "0.75rem" }}>
            <span className="badge" style={{ background: palette.bg, color: palette.color, border: `1px solid ${palette.border}`, fontWeight: "700" }}>
              {product.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "1.1rem 1.15rem 1.15rem", display: "flex", flexDirection: "column", flex: 1 }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.72rem", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.3rem" }}>
            {product.brand}
          </p>
          <h3 style={{ color: "var(--text-primary)", fontWeight: "800", fontSize: "0.95rem", marginBottom: "0.4rem", lineHeight: "1.35", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {product.name}
          </h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", lineHeight: "1.55", marginBottom: "auto", paddingBottom: "0.75rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {product.description}
          </p>

          {/* Price + Cart */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" }}>
            <div>
              <div className="price-tag" style={{ fontSize: "1.3rem" }}>
                ₹{Number(product.price).toLocaleString("en-IN")}
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.7rem", marginTop: "0.1rem" }}>
                {product.stockQuantity} units left
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              className="btn-primary"
              style={{ padding: "0.5rem 0.9rem", fontSize: "0.8rem", borderRadius: "8px" }}
            >
              <ShoppingCart size={14} weight="fill" />
              Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
