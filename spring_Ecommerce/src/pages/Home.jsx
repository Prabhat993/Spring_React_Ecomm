import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Package, ShoppingCart, Star, Lightning, Truck, ShieldCheck, CreditCard } from "@phosphor-icons/react";
import { productApi } from "../services/api";
import ProductCard from "../components/ProductCard";

const STATS = [
  { value: "500+", label: "Products", color: "#4f46e5" },
  { value: "50+", label: "Top Brands", color: "#db2777" },
  { value: "10k+", label: "Customers", color: "#059669" },
  { value: "4.9★", label: "Rating", color: "#d97706" },
];

const CATEGORIES = [
  { name: "Electronics", icon: "⚡", color: "#4f46e5", bg: "#eef2ff", border: "#c7d2fe", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&q=80" },
  { name: "Clothing",    icon: "👗", color: "#db2777", bg: "#fdf2f8", border: "#fbcfe8", img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300&q=80" },
  { name: "Books",       icon: "📚", color: "#d97706", bg: "#fffbeb", border: "#fde68a", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80" },
  { name: "Home & Garden",icon:"🏡", color: "#059669", bg: "#ecfdf5", border: "#a7f3d0", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80" },
  { name: "Sports",      icon: "⚽", color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&q=80" },
  { name: "Beauty",      icon: "✨", color: "#9333ea", bg: "#faf5ff", border: "#e9d5ff", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80" },
];

const PERKS = [
  { icon: Truck, label: "Free Delivery", sub: "On orders above ₹499", color: "#4f46e5" },
  { icon: ShieldCheck, label: "Secure Payments", sub: "100% protected", color: "#059669" },
  { icon: CreditCard, label: "Easy Returns", sub: "7-day hassle free", color: "#db2777" },
  { icon: Star, label: "Top Rated", sub: "4.9★ avg rating", color: "#d97706" },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getAll()
      .then(res => setFeatured(res.data.slice(0, 8)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="hero-gradient" style={{ padding: "5rem 0 4rem", position: "relative", overflow: "hidden" }}>
        {/* Decorative blobs */}
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(219,39,119,0.1) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

        <div className="page-wrapper">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            {/* Left */}
            <div className="fade-in">
              <div className="badge badge-accent" style={{ marginBottom: "1.5rem", fontSize: "0.8rem", padding: "0.35rem 0.9rem" }}>
                <Lightning size={12} weight="fill" />
                &nbsp;Premium E-Commerce Platform
              </div>

              <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", fontWeight: "900", lineHeight: "1.08", letterSpacing: "-0.035em", marginBottom: "1.25rem", color: "var(--text-primary)" }}>
                Discover<br />
                <span className="gradient-text">Amazing Products</span><br />
                You Will Love
              </h1>

              <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: "1.75", maxWidth: "460px", marginBottom: "2rem" }}>
                Thousands of curated products from top brands. Quality guaranteed, delivered straight to your door.
              </p>

              <div style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap", marginBottom: "3rem" }}>
                <Link to="/products" className="btn-primary" style={{ padding: "0.85rem 2rem", fontSize: "1rem" }}>
                  <ShoppingCart size={18} weight="fill" />
                  Shop Now
                </Link>
                <Link to="/products" className="btn-secondary" style={{ padding: "0.85rem 2rem", fontSize: "1rem" }}>
                  Explore All
                  <ArrowRight size={16} weight="bold" />
                </Link>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                {STATS.map(({ value, label, color }) => (
                  <div key={label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "1.6rem", fontWeight: "900", color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "600", marginTop: "0.2rem" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — visual collage */}
            <div className="fade-in-delay-2" style={{ display: "flex", justifyContent: "center", position: "relative" }}>
              <div style={{ position: "relative", width: "360px", height: "380px" }}>
                {/* Main image */}
                <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "240px", height: "260px", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-lg)", border: "3px solid white" }}>
                  <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=480&q=80" alt="shopping" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                {/* Sub image 1 */}
                <div style={{ position: "absolute", bottom: "20px", left: 0, width: "150px", height: "130px", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)", border: "3px solid white" }}>
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" alt="watch" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                {/* Sub image 2 */}
                <div style={{ position: "absolute", bottom: "20px", right: 0, width: "150px", height: "130px", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)", border: "3px solid white" }}>
                  <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80" alt="beauty" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                {/* Floating badge */}
                <div style={{ position: "absolute", top: "30px", right: "-10px", background: "white", border: "1px solid var(--border)", borderRadius: "12px", padding: "0.65rem 0.9rem", boxShadow: "var(--shadow-md)" }}>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "600" }}>New orders</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "#059669" }}>+248 today</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`@media(max-width:768px){section .page-wrapper > div{grid-template-columns:1fr !important;} section .page-wrapper > div > div:last-child{display:none !important;}}`}</style>
      </section>

      {/* ===== PERKS ===== */}
      <section style={{ background: "white", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "2rem 0" }}>
        <div className="page-wrapper">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {PERKS.map(({ icon: Icon, label, sub, color }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "44px", height: "44px", background: `${color}12`, border: `1px solid ${color}25`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={20} color={color} weight="fill" />
                </div>
                <div>
                  <div style={{ fontWeight: "800", fontSize: "0.9rem", color: "var(--text-primary)" }}>{label}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section style={{ padding: "4.5rem 0", background: "var(--bg-secondary)" }}>
        <div className="page-wrapper">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="badge badge-accent" style={{ marginBottom: "0.75rem" }}>Browse by Category</span>
            <h2 className="section-heading">Shop What You Love</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.6rem", fontSize: "1rem" }}>Discover products across every category</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "1rem" }}>
            {CATEGORIES.map(({ name, icon, color, bg, border, img }) => (
              <Link key={name} to={`/products?q=${encodeURIComponent(name)}`} style={{ textDecoration: "none" }}>
                <div style={{
                  background: bg, border: `1.5px solid ${border}`, borderRadius: "var(--radius-lg)",
                  overflow: "hidden", cursor: "pointer", transition: "all 0.25s ease",
                  boxShadow: "var(--shadow-sm)",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 30px ${color}20`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}
                >
                  <div style={{ height: "90px", overflow: "hidden" }}>
                    <img src={img} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
                  </div>
                  <div style={{ padding: "0.85rem 1rem" }}>
                    <div style={{ fontSize: "1.35rem", marginBottom: "0.25rem" }}>{icon}</div>
                    <div style={{ fontSize: "0.85rem", fontWeight: "800", color }}>{name}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section style={{ padding: "4.5rem 0 5rem", background: "white" }}>
        <div className="page-wrapper">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="badge badge-accent" style={{ marginBottom: "0.6rem" }}>
                <Star size={11} weight="fill" /> &nbsp;Handpicked for You
              </span>
              <h2 className="section-heading">Featured Products</h2>
            </div>
            <Link to="/products" className="btn-secondary">
              View All Products <ArrowRight size={14} weight="bold" />
            </Link>
          </div>

          {loading ? (
            <div className="product-grid">
              {Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton" style={{ height: "380px" }} />)}
            </div>
          ) : featured.length > 0 ? (
            <div className="product-grid">
              {featured.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <Package size={56} color="var(--text-muted)" weight="thin" />
              <p style={{ fontWeight: "600" }}>No products yet.</p>
              <Link to="/admin" className="btn-primary">Add Products in Admin</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
