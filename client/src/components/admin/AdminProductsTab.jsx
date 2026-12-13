import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../../services/api';

const PRESET_IMAGES = [
  { label: 'Smartphone', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=80' },
  { label: 'Laptop', url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80' },
  { label: 'Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80' },
  { label: 'Sneakers', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80' },
  { label: 'Watch', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80' },
  { label: 'Kitchen', url: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=700&q=80' },
  { label: 'Gaming', url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80' },
  { label: 'Skincare', url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80' }
];

const EMPTY_FORM = {
  id: null,
  sku: '',
  title: '',
  brand: '',
  category: 'Mobiles & Tablets',
  price: '',
  mrp: '',
  stock: '25',
  image: PRESET_IMAGES[0].url,
  gallery: '',
  variants: 'Standard',
  shortDescription: '',
  detailedDescription: '',
  highlights: '',
  tags: '',
  collections: ['Everyday Carry'],
  flashDeal: false,
  isTrending: false,
  isNewArrival: true,
  isFeatured: false
};

export function AdminProductsTab({ departments, collections, onChanged }) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [skuSearch, setSkuSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [editingDrafts, setEditingDrafts] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  const loadProducts = useCallback(async (targetPage = page) => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getProducts({
        category: deptFilter,
        search: search.trim(),
        sku: skuSearch.trim(),
        page: targetPage,
        limit: 15,
        sort: 'newest'
      });
      const list = data.products || [];
      setProducts(list);
      setTotal(data.total || list.length);
      setTotalPages(data.totalPages || 1);
      const drafts = {};
      list.forEach(p => {
        drafts[p.id] = { price: String(p.price), mrp: String(p.mrp), stock: String(p.stock) };
      });
      setEditingDrafts(drafts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [deptFilter, search, skuSearch, page]);

  useEffect(() => {
    loadProducts(page);
  }, [loadProducts, page]);

  const openCreateModal = () => {
    setForm({
      ...EMPTY_FORM,
      category: departments[0]?.name || 'Mobiles & Tablets',
      collections: collections[0]?.name ? [collections[0].name] : ['Everyday Carry']
    });
    setModalOpen(true);
  };

  const openEditModal = (p) => {
    setForm({
      id: p.id,
      sku: p.sku || '',
      title: p.title || '',
      brand: p.brand || '',
      category: p.category || departments[0]?.name || 'Mobiles & Tablets',
      price: String(p.price),
      mrp: String(p.mrp),
      stock: String(p.stock),
      image: p.image || PRESET_IMAGES[0].url,
      gallery: (p.gallery || []).join(', '),
      variants: (p.variants || []).join(', '),
      shortDescription: p.shortDescription || '',
      detailedDescription: p.detailedDescription || '',
      highlights: (p.highlights || []).join('\n'),
      tags: (p.tags || []).join(', '),
      collections: Array.isArray(p.collections) && p.collections.length ? p.collections : [p.collection].filter(Boolean),
      flashDeal: Boolean(p.flashDeal),
      isTrending: Boolean(p.isTrending),
      isNewArrival: Boolean(p.isNewArrival),
      isFeatured: Boolean(p.isFeatured)
    });
    setModalOpen(true);
  };

  const toggleCollection = (colName) => {
    setForm(prev => {
      const exists = prev.collections.includes(colName);
      const next = exists ? prev.collections.filter(c => c !== colName) : [...prev.collections, colName];
      return { ...prev, collections: next };
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setNotice('');

    const payload = {
      sku: form.sku.trim() || undefined,
      title: form.title.trim(),
      brand: form.brand.trim() || 'NEXORA Studio',
      category: form.category,
      price: Number(form.price),
      mrp: Number(form.mrp || form.price),
      stock: Number(form.stock || 0),
      image: form.image.trim(),
      gallery: form.gallery.split(',').map(s => s.trim()).filter(Boolean),
      variants: form.variants.split(',').map(s => s.trim()).filter(Boolean),
      shortDescription: form.shortDescription.trim(),
      detailedDescription: form.detailedDescription.trim(),
      highlights: form.highlights.split('\n').map(s => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map(s => s.trim().toLowerCase()).filter(Boolean),
      collections: form.collections.length ? form.collections : ['Everyday Carry'],
      flashDeal: form.flashDeal,
      isTrending: form.isTrending,
      isNewArrival: form.isNewArrival,
      isFeatured: form.isFeatured
    };

    try {
      if (form.id) {
        await api.updateProduct(form.id, payload);
        setNotice(`Updated "${payload.title}" in database.`);
      } else {
        await api.createProduct(payload);
        setNotice(`Published "${payload.title}" to catalogue.`);
      }
      setModalOpen(false);
      await loadProducts(1);
      setPage(1);
      onChanged?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickSave = async (p) => {
    const draft = editingDrafts[p.id];
    if (!draft) return;
    setSavingId(p.id);
    setError('');
    setNotice('');
    try {
      await api.updateProduct(p.id, {
        price: Number(draft.price),
        mrp: Number(draft.mrp),
        stock: Number(draft.stock)
      });
      setNotice(`Saved quick edits for SKU ${p.sku}.`);
      await loadProducts(page);
      onChanged?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete SKU ${p.sku} (${p.title})? This removes it permanently from the database.`)) return;
    setError('');
    setNotice('');
    try {
      await api.deleteProduct(p.id);
      setNotice(`Deleted product SKU ${p.sku}.`);
      await loadProducts(page);
      onChanged?.();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Product Management</h2>
          <p className="text-xs text-slate-400">Create, edit, delete, filter by SKU, and assign multiple collections ({total} products)</p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:brightness-110 text-white text-xs font-black shadow-lg inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus" /> Add New Product
        </button>
      </div>

      {/* Filters */}
      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          value={skuSearch}
          onChange={e => { setSkuSearch(e.target.value); setPage(1); }}
          placeholder="Search by SKU (e.g. NX-MOB...)"
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500 font-mono"
        />
        <input
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search title, brand, or tag..."
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500"
        />
        <select
          value={deptFilter}
          onChange={e => { setDeptFilter(e.target.value); setPage(1); }}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-cyan-500"
        >
          <option value="All">All Departments</option>
          {departments.map(d => (
            <option key={d.id || d.name} value={d.name}>{d.name}</option>
          ))}
        </select>
        <button
          onClick={() => { setSkuSearch(''); setSearch(''); setDeptFilter('All'); setPage(1); }}
          className="bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-300"
        >
          Clear Filters
        </button>
      </div>

      {error && <div className="bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-4 py-3">{error}</div>}
      {notice && <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs rounded-xl px-4 py-3">{notice}</div>}

      {/* Product Table */}
      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-3">SKU</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3">Collections</th>
                <th className="py-3 px-3">Price (₹)</th>
                <th className="py-3 px-3">Sample MRP</th>
                <th className="py-3 px-3">Stock</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {loading && products.length === 0 ? (
                <tr><td colSpan={8} className="py-10 text-center text-slate-400">Loading products...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={8} className="py-10 text-center text-slate-400">No products match your search criteria.</td></tr>
              ) : products.map(p => {
                const draft = editingDrafts[p.id] || { price: p.price, mrp: p.mrp, stock: p.stock };
                return (
                  <tr key={p.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-3 px-4 min-w-[230px]">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.title} className="w-10 h-10 rounded-lg object-cover bg-white shrink-0" />
                        <div className="min-w-0">
                          <div className="font-bold text-slate-100 truncate max-w-[200px]" title={p.title}>{p.title}</div>
                          <div className="text-[11px] text-slate-400">{p.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono text-[11px] text-cyan-300 whitespace-nowrap">{p.sku}</td>
                    <td className="py-3 px-3 text-slate-300 whitespace-nowrap">{p.category}</td>
                    <td className="py-3 px-3 max-w-[180px]">
                      <div className="flex flex-wrap gap-1">
                        {(p.collections || []).slice(0, 2).map(c => (
                          <span key={c} className="bg-purple-500/15 text-purple-200 border border-purple-500/25 px-1.5 py-0.5 rounded text-[10px]">
                            {c}
                          </span>
                        ))}
                        {(p.collections || []).length > 2 && (
                          <span className="text-[10px] text-slate-400">+{p.collections.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        value={draft.price}
                        onChange={e => setEditingDrafts(prev => ({ ...prev, [p.id]: { ...draft, price: e.target.value } }))}
                        className="w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        value={draft.mrp}
                        onChange={e => setEditingDrafts(prev => ({ ...prev, [p.id]: { ...draft, mrp: e.target.value } }))}
                        className="w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-300"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        value={draft.stock}
                        onChange={e => setEditingDrafts(prev => ({ ...prev, [p.id]: { ...draft, stock: e.target.value } }))}
                        className={`w-16 bg-slate-950 border rounded-lg px-2 py-1 text-xs font-bold ${
                          Number(draft.stock) <= 0
                            ? 'border-rose-500/60 text-rose-300'
                            : Number(draft.stock) <= 10
                              ? 'border-amber-500/60 text-amber-300'
                              : 'border-slate-700 text-emerald-300'
                        }`}
                      />
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleQuickSave(p)}
                          disabled={savingId === p.id}
                          title="Save price & stock"
                          className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-200 font-bold"
                        >
                          {savingId === p.id ? '...' : 'Save'}
                        </button>
                        <button
                          onClick={() => openEditModal(p)}
                          title="Full edit"
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p)}
                          title="Delete product"
                          className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 font-bold"
                        >
                          <i className="fa-solid fa-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 disabled:opacity-40 text-white"
            >
              Prev
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 disabled:opacity-40 text-white"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Full Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1526] border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-lg font-black text-white">
                {form.id ? `Edit Product (SKU: ${form.sku})` : 'Publish New Catalogue Product'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white text-xl">&times;</button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-slate-400 font-bold mb-1">Product Name *</label>
                  <input
                    required
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Unique SKU (auto if blank)</label>
                  <input
                    value={form.sku}
                    onChange={e => setForm({ ...form, sku: e.target.value.toUpperCase() })}
                    placeholder="NX-ADM-001"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-cyan-300 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Brand</label>
                  <input
                    value={form.brand}
                    onChange={e => setForm({ ...form, brand: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Department *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    {departments.map(d => (
                      <option key={d.id || d.name} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Sample Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Sample MRP (₹)</label>
                  <input
                    type="number"
                    min={1}
                    value={form.mrp}
                    onChange={e => setForm({ ...form, mrp: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Stock Units *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.stock}
                    onChange={e => setForm({ ...form, stock: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Primary Image URL & Quick Presets</label>
                <div className="flex gap-2 items-center mb-2">
                  <input
                    value={form.image}
                    onChange={e => setForm({ ...form, image: e.target.value })}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                  <img src={form.image} alt="Preview" className="w-10 h-10 rounded-lg object-cover bg-white border border-slate-700 shrink-0" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_IMAGES.map(preset => (
                    <button
                      type="button"
                      key={preset.label}
                      onClick={() => setForm({ ...form, image: preset.url })}
                      className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-300"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Variants (comma-separated)</label>
                  <input
                    value={form.variants}
                    onChange={e => setForm({ ...form, variants: e.target.value })}
                    placeholder="Black, Silver"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Search Tags (comma-separated)</label>
                  <input
                    value={form.tags}
                    onChange={e => setForm({ ...form, tags: e.target.value })}
                    placeholder="audio, wireless, noise cancelling"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Short Description</label>
                <input
                  value={form.shortDescription}
                  onChange={e => setForm({ ...form, shortDescription: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Key Highlights (one per line)</label>
                <textarea
                  rows={2}
                  value={form.highlights}
                  onChange={e => setForm({ ...form, highlights: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1.5">Assign to Curated Collections ({form.collections.length} selected)</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto p-2.5 bg-slate-950 border border-slate-800 rounded-xl">
                  {collections.map(c => {
                    const checked = form.collections.includes(c.name);
                    return (
                      <label key={c.id || c.name} className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer ${checked ? 'bg-purple-500/20 text-purple-200' : 'text-slate-400 hover:text-slate-200'}`}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCollection(c.name)}
                          className="accent-cyan-400"
                        />
                        <span className="truncate">{c.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-slate-300 pt-1">
                <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.flashDeal} onChange={e => setForm({ ...form, flashDeal: e.target.checked })} /> Flash Offer</label>
                <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isTrending} onChange={e => setForm({ ...form, isTrending: e.target.checked })} /> Trending</label>
                <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isNewArrival} onChange={e => setForm({ ...form, isNewArrival: e.target.checked })} /> New Arrival</label>
                <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold">Cancel</button>
                <button type="submit" disabled={submitting} className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black">
                  {submitting ? 'Saving...' : (form.id ? 'Save Changes' : 'Create Product')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
