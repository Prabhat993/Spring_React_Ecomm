import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { MagnifyingGlass, FunnelSimple, Package, X } from "@phosphor-icons/react";
import { productApi } from "../services/api";
import ProductCard from "../components/ProductCard";

const CATEGORIES = ["All", "Electronics", "Clothing", "Books", "Home & Garden", "Sports", "Beauty"];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const loadProducts = useCallback(async (keyword) => {
    setLoading(true);
    try {
      const res = keyword
        ? await productApi.search(keyword)
        : await productApi.getAll();
      setProducts(res.data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const q = searchParams.get("q") || "";
    setQuery(q);
    loadProducts(q);
  }, [searchParams, loadProducts]);

  useEffect(() => {
    let result = [...products];
    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    setFiltered(result);
  }, [products, activeCategory, sortBy]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) setSearchParams({ q: query.trim() });
    else setSearchParams({});
  };

  const clearSearch = () => {
    setQuery("");
    setSearchParams({});
  };

  return (
    <div className="page-wrapper" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 className="section-heading" style={{ marginBottom: "0.5rem" }}>
          {searchParams.get("q") ? `Search: "${searchParams.get("q")}"` : "All Products"}
        </h1>
        <p style={{ color: "var(--text-muted)" }}>{filtered.length} products found</p>
      </div>

      {/* Search + Filters */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem", alignItems: "flex-end" }}>
        <form onSubmit={handleSearch} style={{ flex: "1", minWidth: "240px" }}>
          <div style={{ position: "relative" }}>
            <MagnifyingGlass size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              className="input-field"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search products, brands, categories..."
              style={{ paddingLeft: "2.5rem", paddingRight: query ? "2.5rem" : "1rem" }}
            />
            {query && (
              <button type="button" onClick={clearSearch} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                <X size={14} />
              </button>
            )}
          </div>
        </form>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <FunnelSimple size={16} color="var(--text-muted)" />
          <select
            className="input-field"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            style={{ width: "auto", cursor: "pointer" }}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>

      {/* Category pills */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "0.4rem 1rem", borderRadius: "999px", fontSize: "0.85rem", fontWeight: "600",
              cursor: "pointer", border: "1px solid",
              background: activeCategory === cat ? "var(--accent)" : "transparent",
              borderColor: activeCategory === cat ? "var(--accent)" : "var(--border)",
              color: activeCategory === cat ? "white" : "var(--text-secondary)",
              transition: "all 0.2s ease",
              fontFamily: "inherit",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="product-grid">
          {Array.from({length: 8}).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: "360px" }} />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty-state">
          <Package size={56} color="var(--text-muted)" weight="thin" />
          <h3 style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--text-secondary)" }}>No products found</h3>
          <p style={{ fontSize: "0.9rem" }}>Try a different search or category</p>
          <button className="btn-secondary" onClick={clearSearch}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
