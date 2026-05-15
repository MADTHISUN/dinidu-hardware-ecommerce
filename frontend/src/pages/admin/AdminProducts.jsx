import { useEffect, useState, useRef } from 'react';
import { toast } from 'react-toastify';
import { getAdminProducts } from '../../services/adminService';
import * as productService from '../../services/productService';
import * as categoryService from '../../services/categoryService';
import {
  FaBox, FaPlus, FaEdit, FaTrash, FaSearch, FaSync,
  FaTimes, FaSave, FaTag, FaLayerGroup, FaImage,
  FaDollarSign, FaWarehouse, FaStar, FaToggleOn,
  FaToggleOff, FaFilter, FaChevronDown, FaPercent
} from 'react-icons/fa';

const EMPTY = {
  name: '', brand: '', price: '', category: '', stock: '',
  description: '', image: '', isFeatured: false, isActive: true,
  discount: 0, sku: '', warranty: '', weight: '',
};

const CATEGORIES = [
  'Power Tools','Hand Tools','Electrical','Plumbing',
  'Paint & Supplies','Building Materials','Safety Equipment',
  'Garden & Outdoor','Hardware & Fasteners','Other',
];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [stockFilter, setStockFilter] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [selected, setSelected] = useState([]);
  const searchTimeout = useRef(null);

  useEffect(() => { fetchAll(); }, []);
  useEffect(() => {
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(fetchProducts, 350);
  }, [search, catFilter, stockFilter]);

  const fetchAll = async () => {
    try {
      const [prods, cats] = await Promise.all([
        getAdminProducts(),
        categoryService.getCategories(),
      ]);
      setProducts(Array.isArray(prods) ? prods : []);
      setCategories(Array.isArray(cats) ? cats : []);
    } catch (e) { toast.error('Failed to load products'); }
    finally { setLoading(false); }
  };

  const fetchProducts = async () => {
    try {
      const prods = await getAdminProducts({ search, category: catFilter, stock: stockFilter });
      setProducts(Array.isArray(prods) ? prods : []);
    } catch {}
  };

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name || '', brand: p.brand || '', price: p.price || '',
      category: p.category || '', stock: p.stock ?? '', description: p.description || '',
      image: p.images?.[0]?.url || '', isFeatured: p.isFeatured || false,
      isActive: p.isActive !== false, discount: p.discount || 0,
      sku: p.sku || '', warranty: p.warranty || '', weight: p.weight || '',
    });
    setModal(true);
  };

  const saveHandler = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        discount: Number(form.discount),
        weight: form.weight ? Number(form.weight) : undefined,
        images: form.image ? [{ url: form.image, alt: form.name }] : [],
      };
      if (editing) {
        await productService.updateProduct(editing._id, payload);
        toast.success('Product updated');
      } else {
        await productService.createProduct(payload);
        toast.success('Product created');
      }
      setModal(false);
      fetchAll();
    } catch (e) { toast.error(e.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const deleteOne = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted');
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch (e) { toast.error(e.response?.data?.message || 'Delete failed'); }
    finally { setDeleting(null); }
  };

  const toggleFeatured = async (p) => {
    try {
      await productService.updateProduct(p._id, { isFeatured: !p.isFeatured });
      toast.success(`${p.name} ${!p.isFeatured ? 'featured' : 'unfeatured'}`);
      fetchAll();
    } catch { toast.error('Failed to update'); }
  };

  const toggleActive = async (p) => {
    try {
      await productService.updateProduct(p._id, { isActive: !p.isActive });
      toast.success(`${p.name} ${!p.isActive ? 'activated' : 'deactivated'}`);
      fetchAll();
    } catch { toast.error('Failed to update'); }
  };

  const f = s => setForm(prev => ({ ...prev, ...s }));

  return (
    <div className="adm-body">
      {/* Toolbar */}
      <div className="adm-toolbar">
        <div className="adm-search-box">
          <FaSearch />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, brand, SKU…" className="adm-search-input" />
          {search && <button onClick={() => setSearch('')} className="adm-clear-btn"><FaTimes /></button>}
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="adm-select">
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={stockFilter} onChange={e => setStockFilter(e.target.value)} className="adm-select">
          <option value="">All Stock</option>
          <option value="out">Out of Stock</option>
          <option value="low">Low Stock (≤5)</option>
        </select>
        <button onClick={fetchAll} className="adm-icon-btn" title="Refresh"><FaSync /></button>
        <button onClick={openCreate} className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
          <FaPlus /> Add Product
        </button>
      </div>

      <p className="adm-count">{products.length} product{products.length !== 1 ? 's' : ''}</p>

      <div className="adm-card" style={{ padding: 0 }}>
        <div className="adm-table-wrap">
          {loading ? (
            <div className="adm-center"><div className="loading-spinner-lg" /></div>
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th>Featured</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr><td colSpan={8} className="adm-empty-cell">No products found</td></tr>
                ) : products.map(p => (
                  <tr key={p._id}>
                    <td>
                      <div className="adm-product-cell">
                        <img
                          src={p.images?.[0]?.url || '/placeholder.png'}
                          alt={p.name}
                          className="adm-product-img"
                          onError={e => e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" fill="%23f1f5f9"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%2394a3b8" font-size="20">📦</text></svg>'}
                        />
                        <div>
                          <strong>{p.name}</strong>
                          <small>{p.brand}</small>
                          {p.sku && <small style={{ color: 'var(--gray-400)' }}>SKU: {p.sku}</small>}
                        </div>
                      </div>
                    </td>
                    <td><span className="adm-badge info">{p.category}</span></td>
                    <td>
                      <strong>Rs. {p.price?.toLocaleString()}</strong>
                      {p.discount > 0 && <small style={{ color: 'var(--success)', display: 'block' }}>{p.discount}% off</small>}
                    </td>
                    <td>
                      <span className={`adm-badge ${p.stock === 0 ? 'danger' : p.stock <= 5 ? 'warning' : 'success'}`}>
                        {p.stock === 0 ? 'Out of stock' : `${p.stock} units`}
                      </span>
                    </td>
                    <td>⭐ {p.rating?.toFixed(1) || '—'} <small>({p.numReviews || 0})</small></td>
                    <td>
                      <button className={`adm-toggle-btn ${p.isFeatured ? 'on' : 'off'}`} onClick={() => toggleFeatured(p)} title={p.isFeatured ? 'Remove featured' : 'Mark featured'}>
                        {p.isFeatured ? <FaToggleOn /> : <FaToggleOff />}
                      </button>
                    </td>
                    <td>
                      <button className={`adm-toggle-btn ${p.isActive ? 'on' : 'off'}`} onClick={() => toggleActive(p)} title={p.isActive ? 'Deactivate' : 'Activate'}>
                        {p.isActive ? <FaToggleOn /> : <FaToggleOff />}
                        <span>{p.isActive ? 'Active' : 'Hidden'}</span>
                      </button>
                    </td>
                    <td>
                      <div className="adm-actions">
                        <button onClick={() => openEdit(p)} className="adm-btn edit" title="Edit"><FaEdit /></button>
                        <button onClick={() => deleteOne(p._id, p.name)} className="adm-btn del" title="Delete" disabled={deleting === p._id}>
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="adm-modal-overlay" onClick={() => setModal(false)}>
          <div className="adm-modal" onClick={e => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>{editing ? <><FaEdit /> Edit Product</> : <><FaPlus /> New Product</>}</h3>
              <button className="adm-modal-close" onClick={() => setModal(false)}><FaTimes /></button>
            </div>
            <form onSubmit={saveHandler} className="adm-modal-form">
              <div className="adm-form-grid">
                <div className="adm-field full">
                  <label><FaTag /> Product Name *</label>
                  <input className="adm-input" value={form.name} onChange={e => f({ name: e.target.value })} placeholder="e.g. Bosch Cordless Drill 18V" required />
                </div>
                <div className="adm-field">
                  <label>Brand *</label>
                  <input className="adm-input" value={form.brand} onChange={e => f({ brand: e.target.value })} placeholder="e.g. Bosch" required />
                </div>
                <div className="adm-field">
                  <label>SKU</label>
                  <input className="adm-input" value={form.sku} onChange={e => f({ sku: e.target.value })} placeholder="e.g. BOSCH-DRILL-18V" />
                </div>
                <div className="adm-field">
                  <label><FaLayerGroup /> Category *</label>
                  <select className="adm-input" value={form.category} onChange={e => f({ category: e.target.value })} required>
                    <option value="">Select category</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="adm-field">
                  <label><FaDollarSign /> Price (Rs.) *</label>
                  <input className="adm-input" type="number" min="0" value={form.price} onChange={e => f({ price: e.target.value })} placeholder="2500" required />
                </div>
                <div className="adm-field">
                  <label><FaWarehouse /> Stock *</label>
                  <input className="adm-input" type="number" min="0" value={form.stock} onChange={e => f({ stock: e.target.value })} placeholder="50" required />
                </div>
                <div className="adm-field">
                  <label><FaPercent /> Discount %</label>
                  <input className="adm-input" type="number" min="0" max="90" value={form.discount} onChange={e => f({ discount: e.target.value })} />
                </div>
                <div className="adm-field">
                  <label>Weight (kg)</label>
                  <input className="adm-input" type="number" min="0" step="0.1" value={form.weight} onChange={e => f({ weight: e.target.value })} placeholder="1.5" />
                </div>
                <div className="adm-field full">
                  <label>Warranty</label>
                  <input className="adm-input" value={form.warranty} onChange={e => f({ warranty: e.target.value })} placeholder="e.g. 1 year manufacturer warranty" />
                </div>
                <div className="adm-field full">
                  <label><FaImage /> Image URL</label>
                  <input className="adm-input" value={form.image} onChange={e => f({ image: e.target.value })} placeholder="https://…" />
                  {form.image && <img src={form.image} alt="preview" className="adm-img-preview" onError={e => e.target.style.display='none'} />}
                </div>
                <div className="adm-field full">
                  <label>Description *</label>
                  <textarea className="adm-input adm-textarea" rows={4} value={form.description} onChange={e => f({ description: e.target.value })} placeholder="Describe the product…" required />
                </div>
                <div className="adm-field adm-check-field">
                  <label className="adm-checkbox-label">
                    <input type="checkbox" checked={form.isFeatured} onChange={e => f({ isFeatured: e.target.checked })} />
                    <FaStar style={{ color: 'var(--accent)' }} /> Mark as Featured
                  </label>
                </div>
                <div className="adm-field adm-check-field">
                  <label className="adm-checkbox-label">
                    <input type="checkbox" checked={form.isActive} onChange={e => f({ isActive: e.target.checked })} />
                    Active (visible on site)
                  </label>
                </div>
              </div>
              <div className="adm-modal-foot">
                <button type="button" className="adm-btn-ghost" onClick={() => setModal(false)}><FaTimes /> Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? <><span className="btn-spinner" /> Saving…</> : <><FaSave /> {editing ? 'Update' : 'Create'} Product</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
