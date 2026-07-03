import { Link } from "react-router-dom";
import { Package, GithubLogo, InstagramLogo, TwitterLogo, Heart } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--text-primary)", color: "white", marginTop: "0", padding: "3.5rem 0 2rem" }}>
      <div className="page-wrapper">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "2rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <div style={{ width: "32px", height: "32px", background: "linear-gradient(135deg,#6366f1,#a78bfa)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Package size={16} color="white" weight="fill" />
              </div>
              <span style={{ fontSize: "1.05rem", fontWeight: "900" }}>Shop<span style={{ color: "#a5b4fc" }}>Hub</span></span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", lineHeight: "1.7", maxWidth: "220px" }}>
              Your premium destination for quality products, delivered with care and excellence.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.25rem" }}>
              {[GithubLogo, TwitterLogo, InstagramLogo].map((Icon, i) => (
                <div key={i} style={{ width: "34px", height: "34px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(99,102,241,0.3)"; e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                >
                  <Icon size={15} color="rgba(255,255,255,0.6)" weight="fill" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Shop</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {[["All Products", "/products"], ["Cart", "/cart"], ["Order History", "/orders"]].map(([label, to]) => (
                <Link key={to} to={to} style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "white"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.55)"}
                >{label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Manage</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {[["Admin Panel", "/admin"]].map(([label, to]) => (
                <Link key={to} to={to} style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "white"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.55)"}
                >{label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Categories</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {["Electronics", "Clothing", "Books", "Sports", "Beauty"].map(cat => (
                <Link key={cat} to={`/products?q=${cat}`} style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "white"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.55)"}
                >{cat}</Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem" }}>© 2025 ShopHub. Built with Spring Boot + React.</p>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
            Made with <Heart size={12} color="#ef4444" weight="fill" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
