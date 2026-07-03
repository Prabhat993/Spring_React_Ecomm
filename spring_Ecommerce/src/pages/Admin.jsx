import { useState, useEffect, useRef } from "react";
import { Plus, Pencil, Trash, Package, X, Check, Upload } from "@phosphor-icons/react";
import { productApi } from "../services/api";

const EMPTY_FORM = { id: null, name: "", description: "", brand: "", price: "", category: "", stockQuantity: "", productAvaiilabel: true, releaseDate: "" };
const CATEGORIES = ["Electronics", "Clothing", "Books", "Home & Garden", "Sports", "Beauty", "Other"];

function Modal({ onClose, onSave, initial }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const fileRef = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image && !form.id) { setError("Please select a product image."); return; }
    setSaving(true);
    setError(null);
    try {
      const fd = new FormData();
      const productData = {
        ...form,
        price: parseFloat(form.price),
        stockQuantity: parseInt(form.stockQuantity),
        productAvaiilabel: Boolean(form.productAvaiilabel),
      };
      fd.append("product", new Blob([JSON.stringify(productData)], { type: "application/json" }));
      if (image) fd.append("image", image);
      if (form.id) {
        await productApi.update(form.id, fd);
      } else {
        await productApi.add(fd);
      }
      onSave();
    } catch (err) {
      setError(err?.response?.data || "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div className="glass-card" style={{ width: "100%", maxWidth: "600px", maxHeight: "90vh", overflow: "auto", padding: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontWeight: "800", fontSize: "1.25rem" }}>{form.id ? "Edit Product" : "Add New Product"}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label className="form-label">Product Image {!form.id && <span style={{ color: "var(--error)" }}>*</span>}</label>
            <div
              onClick={() => fileRef.current.click()}
              style={{ border: "2px dashed var(--border)", borderRadius: "var(--radius)", height: "160px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", overflow: "hidden", transition: "border-color 0.2s", position: "relative" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
            >
              {preview ? (
                <img src={preview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : form.id ? (
                <img src={productApi.getImageUrl(form.id)} alt="current" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
              ) : (
                <div style={{ textAlign: "center", color: "var(--text-muted)" }}>
                  <Upload size={28} style={{ marginBottom: "0.5rem" }} />
                  <p style={{ fontSize: "0.875rem" }}>Click to upload image</p>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} style={{ display: "none" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label className="form-label">Product Name *</label>
              <input className="input-field" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="e.g. iPhone 15" />
            </div>
            <div>
              <label className="form-label">Brand *</label>
              <input className="input-field" value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} required placeholder="e.g. Apple" />
            </div>
            <div>
              <label className="form-label">Category *</label>
              <select className="input-field" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} required style={{ cursor: "pointer" }}>
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Price (₹) *</label>
              <input className="input-field" type="number" min="0" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required placeholder="999.00" />
            </div>
            <div>
              <label className="form-label">Stock Quantity *</label>
              <input className="input-field" type="number" min="0" value={form.stockQuantity} onChange={e => setForm(f => ({ ...f, stockQuantity: e.target.value }))} required placeholder="100" />
            </div>
            <div>
              <label className="form-label">Release Date</label>
              <input className="input-field" type="date" value={form.releaseDate} onChange={e => setForm(f => ({ ...f, releaseDate: e.target.value }))} />
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label className="form-label">Description</label>
            <textarea className="input-field" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} placeholder="Product description..." style={{ resize: "vertical" }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <input type="checkbox" id="available" checked={form.productAvaiilabel} onChange={e => setForm(f => ({ ...f, productAvaiilabel: e.target.checked }))} style={{ width: "16px", height: "16px", accentColor: "var(--accent)", cursor: "pointer" }} />
            <label htmlFor="available" style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--text-secondary)", cursor: "pointer" }}>Product Available</label>
          </div>

          {error && (
            <div style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "0.75rem 1rem", fontSize: "0.85rem", color: "var(--error)", marginBottom: "1rem" }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving..." : <><Check size={15} weight="bold" /> {form.id ? "Update" : "Add Product"}</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    setLoading(true);
    productApi.getAll()
      .then(res => setProducts(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    setDeleting(id);
    try { await productApi.delete(id); load(); } finally { setDeleting(null); }
  };

  return (
    <div className="page-wrapper" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 className="section-heading">Admin Panel</h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>{products.length} products total</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditProduct(null); setShowModal(true); }} style={{ padding: "0.7rem 1.5rem" }}>
          <Plus size={16} weight="bold" /> Add Product
        </button>
      </div>

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {[1,2,3,4,5].map(i => <div key={i} className="skeleton" style={{ height: "72px" }} />)}
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <Package size={56} color="var(--text-muted)" weight="thin" />
          <h3 style={{ fontWeight: "700", color: "var(--text-secondary)" }}>No products yet</h3>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} weight="bold" /> Add First Product
          </button>
        </div>
      ) : (
        <div className="glass-card" style={{ overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  {["#", "Image", "Name", "Brand", "Category", "Price", "Stock", "Available", "Actions"].map(h => (
                    <th key={h} style={{ padding: "0.9rem 1rem", textAlign: "left", fontWeight: "700", color: "var(--text-muted)", fontSize: "0.75rem", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: "1px solid var(--border)", transition: "background 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card-hover)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "0.9rem 1rem", color: "var(--text-muted)", fontWeight: "600" }} className="mono">#{p.id}</td>
                    <td style={{ padding: "0.9rem 1rem" }}>
                      <div style={{ width: "44px", height: "44px", background: "var(--bg-secondary)", borderRadius: "8px", overflow: "hidden" }}>
                        <img src={productApi.getImageUrl(p.id)} alt="" onError={e => e.target.style.display = "none"} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    </td>
                    <td style={{ padding: "0.9rem 1rem", fontWeight: "600", maxWidth: "200px" }}>
                      <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                    </td>
                    <td style={{ padding: "0.9rem 1rem", color: "var(--text-secondary)" }}>{p.brand}</td>
                    <td style={{ padding: "0.9rem 1rem" }}><span className="badge badge-accent">{p.category}</span></td>
                    <td style={{ padding: "0.9rem 1rem" }} className="mono">₹{Number(p.price).toLocaleString("en-IN")}</td>
                    <td style={{ padding: "0.9rem 1rem", fontWeight: "600" }}>{p.stockQuantity}</td>
                    <td style={{ padding: "0.9rem 1rem" }}>
                      <span className={`badge ${p.productAvaiilabel ? "badge-success" : "badge-error"}`}>
                        {p.productAvaiilabel ? "Yes" : "No"}
                      </span>
                    </td>
                    <td style={{ padding: "0.9rem 1rem" }}>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button className="btn-secondary" style={{ padding: "0.35rem 0.7rem", fontSize: "0.8rem" }}
                          onClick={() => { setEditProduct(p); setShowModal(true); }}>
                          <Pencil size={13} weight="fill" /> Edit
                        </button>
                        <button className="btn-danger" style={{ padding: "0.35rem 0.7rem" }}
                          disabled={deleting === p.id}
                          onClick={() => handleDelete(p.id)}>
                          <Trash size={13} weight="fill" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <Modal
          initial={editProduct}
          onClose={() => { setShowModal(false); setEditProduct(null); }}
          onSave={() => { setShowModal(false); setEditProduct(null); load(); }}
        />
      )}
    </div>
  );
}
