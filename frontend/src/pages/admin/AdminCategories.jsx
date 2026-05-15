import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as categoryService from '../../services/categoryService';
import {
  FaLayerGroup, FaPlus, FaEdit, FaTrash, FaSearch,
  FaSync, FaTimes, FaSave, FaTag,
} from 'react-icons/fa';

const EMPTY = { name: '', description: '', icon: '' };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [modal, setModal]           = useState(false);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState(EMPTY);
  const [saving, setSaving]         = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await categoryService.getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch { toast.error('Failed to load categories'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit   = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name || '', description: cat.description || '', icon: cat.icon || '' });
    setModal(true);
  };

  const saveHandler = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await categoryService.updateCategory(editing._id, form);
        toast.success('Category updated');
      } else {
        await categoryService.createCategory(form);
        toast.success('Category created');
      }
      setModal(false);
      fetchCategories();
    } catch (e) { toast.error(e.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const deleteOne = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"? Products in this category will lose their category.`)) return;
    setDeletingId(id);
    try {
      await categoryService.deleteCategory(id);
      toast.success('Category deleted');
      setCategories(prev => prev.filter(c => c._id !== id));
    } catch (e) { toast.error(e.response?.data?.message || 'Delete failed'); }
    finally { setDeletingId(null); }
  };

  const f = s => setForm(prev => ({ ...prev, ...s }));

  const filtered = categories.filter(c => {
    const q = search.toLowerCase();
    return !q || c.name?.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q);
  });

  return (
    <div className="adm-body">
      {/* Toolbar */}
      <div className="adm-toolbar">
        <div className="adm-search-box">
          <FaSearch />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search categories…"
            className="adm-search-input"
          />
          {search && <button onClick={() => setSearch('')} className="adm-clear-btn"><FaTimes /></button>}
        </div>
        <button onClick={fetchCategories} className="adm-icon-btn" title="Refresh"><FaSync /></button>
        <button onClick={openCreate} className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
          <FaPlus /> Add Category
        </button>
      </div>

      <p className="adm-count">{filtered.length} categor{filtered.length !== 1 ? 'ies' : 'y'}</p>

      <div className="adm-cat-grid">
        {loading ? (
          <div className="adm-center" style={{ gridColumn: '1/-1' }}><div className="loading-spinner-lg" /></div>
        ) : filtered.length === 0 ? (
          <div className="adm-center" style={{ gridColumn: '1/-1', padding: '3rem', color: 'var(--gray-400)' }}>
            No categories found
          </div>
        ) : filtered.map(cat => (
          <div key={cat._id} className="adm-cat-card">
            <div className="adm-cat-icon">
              {cat.icon ? <span>{cat.icon}</span> : <FaLayerGroup />}
            </div>
            <div className="adm-cat-info">
              <strong>{cat.name}</strong>
              {cat.description && <p>{cat.description}</p>}
              {cat.productCount !== undefined && (
                <small>{cat.productCount} product{cat.productCount !== 1 ? 's' : ''}</small>
              )}
            </div>
            <div className="adm-cat-actions">
              <button onClick={() => openEdit(cat)} className="adm-btn edit" title="Edit"><FaEdit /></button>
              <button
                onClick={() => deleteOne(cat._id, cat.name)}
                className="adm-btn del"
                title="Delete"
                disabled={deletingId === cat._id}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div className="adm-modal-overlay" onClick={() => setModal(false)}>
          <div className="adm-modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>{editing ? <><FaEdit /> Edit Category</> : <><FaPlus /> New Category</>}</h3>
              <button className="adm-modal-close" onClick={() => setModal(false)}><FaTimes /></button>
            </div>
            <form onSubmit={saveHandler} className="adm-modal-form">
              <div className="adm-form-grid">
                <div className="adm-field full">
                  <label><FaTag /> Category Name *</label>
                  <input
                    className="adm-input"
                    value={form.name}
                    onChange={e => f({ name: e.target.value })}
                    placeholder="e.g. Power Tools"
                    required
                  />
                </div>
                <div className="adm-field full">
                  <label>Icon (emoji)</label>
                  <input
                    className="adm-input"
                    value={form.icon}
                    onChange={e => f({ icon: e.target.value })}
                    placeholder="e.g. 🔧"
                  />
                </div>
                <div className="adm-field full">
                  <label>Description</label>
                  <textarea
                    className="adm-input adm-textarea"
                    rows={3}
                    value={form.description}
                    onChange={e => f({ description: e.target.value })}
                    placeholder="Brief description of this category…"
                  />
                </div>
              </div>
              <div className="adm-modal-foot">
                <button type="button" className="adm-btn-ghost" onClick={() => setModal(false)}>
                  <FaTimes /> Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving
                    ? <><span className="btn-spinner" /> Saving…</>
                    : <><FaSave /> {editing ? 'Update' : 'Create'} Category</>
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
