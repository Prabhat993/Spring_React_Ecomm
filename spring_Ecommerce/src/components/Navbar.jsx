import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, MagnifyingGlass, House, Package, ClipboardText, Gear } from "@phosphor-icons/react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const [searchVal, setSearchVal] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal("");
    }
  };

  const navLinks = [
    { to: "/", label: "Home", icon: House },
    { to: "/products", label: "Products", icon: Package },
    { to: "/orders", label: "Orders", icon: ClipboardText },
    { to: "/admin", label: "Admin", icon: Gear },
  ];

  return (
    <nav className="navbar">
      <div className="page-wrapper" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px", gap: "1.5rem" }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(79,70,229,0.3)" }}>
            <Package size={19} color="white" weight="fill" />
          </div>
          <span style={{ fontSize: "1.15rem", fontWeight: "900", color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
            Shop<span style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Hub</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"}
              style={({ isActive }) => ({
                display: "flex", alignItems: "center", gap: "0.4rem",
                padding: "0.45rem 0.9rem", borderRadius: "8px", textDecoration: "none",
                fontSize: "0.875rem", fontWeight: "700",
                color: isActive ? "var(--accent)" : "var(--text-secondary)",
                background: isActive ? "var(--accent-bg)" : "transparent",
                border: isActive ? "1px solid var(--border-accent)" : "1px solid transparent",
                transition: "all 0.18s ease",
              })}
              onMouseEnter={e => { if (!e.currentTarget.style.background.includes("accent-bg")) { e.currentTarget.style.background = "var(--bg-secondary)"; }}}
              onMouseLeave={e => { if (!e.currentTarget.classList.contains("active")) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon size={15} weight="fill" />
              {label}
            </NavLink>
          ))}
        </div>

        {/* Search + Cart */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <form onSubmit={handleSearch}>
            <div style={{ position: "relative" }}>
              <MagnifyingGlass size={15} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                placeholder="Search products..."
                style={{
                  background: "var(--bg-secondary)", border: "1.5px solid var(--border)",
                  borderRadius: "8px", color: "var(--text-primary)", outline: "none",
                  padding: "0.45rem 1rem 0.45rem 2.2rem", width: "210px", fontSize: "0.85rem",
                  fontFamily: "inherit", transition: "all 0.2s ease",
                }}
                onFocus={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.background = "white"; e.target.style.boxShadow = "0 0 0 3px rgba(79,70,229,0.1)"; }}
                onBlur={e => { e.target.style.borderColor = "var(--border)"; e.target.style.background = "var(--bg-secondary)"; e.target.style.boxShadow = "none"; }}
              />
            </div>
          </form>

          <Link to="/cart" style={{ textDecoration: "none" }}>
            <div style={{
              background: totalItems > 0 ? "linear-gradient(135deg,#4f46e5,#7c3aed)" : "var(--bg-card)",
              border: totalItems > 0 ? "none" : "1.5px solid var(--border)",
              borderRadius: "8px", padding: "0.45rem 0.9rem",
              display: "flex", alignItems: "center", gap: "0.5rem",
              color: totalItems > 0 ? "white" : "var(--text-secondary)",
              transition: "all 0.2s ease", cursor: "pointer",
              fontSize: "0.875rem", fontWeight: "700",
              boxShadow: totalItems > 0 ? "0 4px 12px rgba(79,70,229,0.3)" : "none",
            }}>
              <ShoppingCart size={17} weight="fill" />
              {totalItems > 0 ? (
                <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: "999px", padding: "0 0.45rem", fontSize: "0.78rem", fontWeight: "800" }}>{totalItems}</span>
              ) : "Cart"}
            </div>
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          nav .page-wrapper > div:nth-child(2) { display: none !important; }
          nav .page-wrapper > div:last-child > form { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
