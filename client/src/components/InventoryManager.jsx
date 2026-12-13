import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { DEPARTMENTS, CURATED_COLLECTIONS } from '../config/taxonomy';

export function InventoryManager({ onProductUpdated }) {
  const [products, setProducts] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [savedId, setSavedId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getProducts({ sort: 'featured' });
      const list = data.products || [];
      setProducts(list);
      setDrafts(
        Object.fromEntries(
          list.map(product => [
            product.id,
            {
              price: String(product.price),
              mrp: String(product.mrp),
              stock: String(product.stock)
            }
          ])
        )
      );
    } catch (err) {
      setError(err.message || 'Could not load catalogue inventory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const updateDraft = (id, field, value) => {
    setSavedId(null);
    setDrafts(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const saveQuickInventory = async (event, product) => {
    event.preventDefault();
    const draft = drafts[product.id];
    const price = Number(draft?.price);
    const mrp = Number(draft?.mrp);
    const stock = Number(draft?.stock);

    if (
      !Number.isSafeInteger(price) ||
      price < 1 ||
      !Number.isSafeInteger(mrp) ||
      mrp < price ||
      !Number.isSafeInteger(stock) ||
      stock < 0 ||
      stock > 1000000
    ) {
      setError('Enter whole-number prices, set MRP >= selling price, and use stock from 0 to 1,000,000.');
      return;
    }

    setSavingId(product.id);
    setError('');
    setSavedId(null);
    try {
      const updated = await api.updateProduct(product.id, { price, mrp, stock });
      setProducts(prev => prev.map(item => (item.id === product.id ? updated : item)));
      setDrafts(prev => ({
        ...prev,
        [product.id]: {
          price: String(updated.price),
          mrp: String(updated.mrp),
          stock: String(updated.stock)
        }
      }));
      setSavedId(product.id);
      onProductUpdated?.(updated);
    } catch (err) {
      setError(err.message || 'Could not save product changes.');
    } finally {
      setSavingId(null);
    }
  };

  const openFullEdit = (product) => {
    setEditingProduct(product);
    setEditForm({
      title: product.title || '',
      brand: product.brand || '',
      category: product.category || DEPARTMENTS[0].name,
      collections: Array.isArray(product.collections) && product.collections.length
        ? product.collections
        : [product.collection].filter(Boolean),
      price: String(product.price),
      mrp: String(product.mrp),
      stock: String(product.stock),
      image: product.image || '',
      variantsText: Array.isArray(product.variants) ? product.variants.join(', ') : 'Standard',
      shortDescription: product.shortDescription || '',
      highlightsText: Array.isArray(product.highlights) ? product.highlights.join('\n') : '',
      flashDeal: Boolean(product.flashDeal)
    });
  };

  const toggleEditCollection = (colName) => {
    setEditForm(prev => {
      const exists = prev.collections.includes(colName);
      const nextCols = exists
        ? prev.collections.filter(c => c !== colName)
        : [...prev.collections, colName];
      return { ...prev, collections: nextCols };
    });
  };

  const saveFullEdit = async (e) => {
    e.preventDefault();
    if (!editingProduct || !editForm) return;
    if (editForm.collections.length === 0) {
      setError('Select at least one curated collection.');
      return;
    }

    setSavingId(editingProduct.id);
    setError('');
    try {
      const updated = await api.updateProduct(editingProduct.id, {
        title: editForm.title.trim(),
        brand: editForm.brand.trim(),
        category: editForm.category,
        collections: editForm.collections,
        price: Number(editForm.price),
        mrp: Number(editForm.mrp),
        stock: Number(editForm.stock),
        image: editForm.image.trim(),
        variants: editForm.variantsText.split(',').map(s => s.trim()).filter(Boolean),
        shortDescription: editForm.shortDescription.trim(),
        highlights: editForm.highlightsText.split('\n').map(s => s.trim()).filter(Boolean),
        flashDeal: editForm.flashDeal
      });

      setProducts(prev => prev.map(item => (item.id === updated.id ? updated : item)));
      setDrafts(prev => ({
        ...prev,
        [updated.id]: {
          price: String(updated.price),
          mrp: String(updated.mrp),
          stock: String(updated.stock)
        }
      }));
      setEditingProduct(null);
      setEditForm(null);
      setSavedId(updated.id);
      onProductUpdated?.(updated);
    } catch (err) {
      setError(err.message || 'Could not update product details.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.title}" (${product.sku}) from the database?`)) return;
    setDeletingId(product.id);
    setError('');
    try {
      await api.deleteProduct(product.id);
      setProducts(prev => prev.filter(p => p.id !== product.id));
      onProductUpdated?.(product);
    } catch (err) {
      setError(err.message || 'Could not delete product.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProducts = products.filter(p => {
    if (deptFilter !== 'All' && p.category !== deptFilter) return false;
    const stock = Number(p.stock) || 0;
    if (stockFilter === 'in' && stock <= 0) return false;
    if (stockFilter === 'low' && (stock <= 0 || stock > 10)) return false;
    if (stockFilter === 'out' && stock > 0) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      return (
        (p.sku && p.sku.toLowerCase().includes(q)) ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const outCount = products.filter(p => Number(p.stock) <= 0).length;
  const lowCount = products.filter(p => Number(p.stock) > 0 && Number(p.stock) <= 10).length;

  if (loading) {
    return <div className="py-12 text-center text-sm text-slate-500" role="status">Loading catalogue inventory…</div>;
  }

  if (editingProduct && editForm) {
    return (
      <form onSubmit={saveFullEdit} className="space-y-3 text-xs">
        <div className="flex items-center justify-between border-b pb-2">
          <div>
            <h3 className="text-sm font-black text-slate-900">Edit Product: {editingProduct.sku}</h3>
            <p className="text-[11px] text-slate-500">Update details, department, collections, variants, and pricing.</p>
          </div>
          <button
            type="button"
            onClick={() => { setEditingProduct(null); setEditForm(null); }}
            className="rounded-lg border border-slate-200 px-3 py-1.5 font-bold text-slate-600 hover:bg-slate-50"
          >
            Back to List
          </button>
        </div>

        {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-rose-700">{error}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label className="font-bold text-slate-700 sm:col-span-2">Product Name
            <input
              type="text"
              required
              value={editForm.title}
              onChange={(e) => setEditForm(f => ({ ...f, title: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal"
            />
          </label>
          <label className="font-bold text-slate-700">Brand
            <input
              type="text"
              required
              value={editForm.brand}
              onChange={(e) => setEditForm(f => ({ ...f, brand: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal"
            />
          </label>
          <label className="font-bold text-slate-700">Department
            <select
              value={editForm.category}
              onChange={(e) => setEditForm(f => ({ ...f, category: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold"
            >
              {DEPARTMENTS.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </label>
          <label className="font-bold text-slate-700">Selling Price (₹)
            <input
              type="number"
              required
              min="1"
              value={editForm.price}
              onChange={(e) => setEditForm(f => ({ ...f, price: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>
          <label className="font-bold text-slate-700">Sample MRP (₹)
            <input
              type="number"
              required
              min="1"
              value={editForm.mrp}
              onChange={(e) => setEditForm(f => ({ ...f, mrp: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>
          <label className="font-bold text-slate-700">Stock Units
            <input
              type="number"
              required
              min="0"
              value={editForm.stock}
              onChange={(e) => setEditForm(f => ({ ...f, stock: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>
          <label className="font-bold text-slate-700">Variants (comma separated)
            <input
              type="text"
              value={editForm.variantsText}
              onChange={(e) => setEditForm(f => ({ ...f, variantsText: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal"
            />
          </label>
          <label className="font-bold text-slate-700 sm:col-span-2">Image URL
            <input
              type="url"
              value={editForm.image}
              onChange={(e) => setEditForm(f => ({ ...f, image: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal"
            />
          </label>
          <label className="font-bold text-slate-700 sm:col-span-2">Short Description
            <input
              type="text"
              value={editForm.shortDescription}
              onChange={(e) => setEditForm(f => ({ ...f, shortDescription: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal"
            />
          </label>
          <label className="font-bold text-slate-700 sm:col-span-2">Highlights (one per line)
            <textarea
              rows={3}
              value={editForm.highlightsText}
              onChange={(e) => setEditForm(f => ({ ...f, highlightsText: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 p-2.5 font-normal"
            />
          </label>
        </div>

        <div>
          <div className="font-bold text-slate-700 mb-1.5">Assigned Collections ({editForm.collections.length} selected):</div>
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 rounded-xl border border-slate-200 bg-slate-50">
            {CURATED_COLLECTIONS.map(col => {
              const selected = editForm.collections.includes(col.name);
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => toggleEditCollection(col.name)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                    selected
                      ? 'bg-cyan-600 text-white border-cyan-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-400'
                  }`}
                >
                  {selected ? '✓ ' : ''}{col.name}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center gap-2 font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={editForm.flashDeal}
            onChange={(e) => setEditForm(f => ({ ...f, flashDeal: e.target.checked }))}
            className="accent-cyan-600"
          />
          <span>Include in Special Sample Offers showcase</span>
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => { setEditingProduct(null); setEditForm(null); }}
            className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={savingId === editingProduct.id}
            className="btn-cyan rounded-xl px-5 py-2 font-bold disabled:opacity-50"
          >
            {savingId === editingProduct.id ? 'Saving...' : 'Save Full Update'}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      {/* Summary Header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl border border-cyan-100 bg-cyan-50/70 p-3">
        <div>
          <div className="text-[10px] font-bold uppercase text-slate-500">Total SKUs</div>
          <div className="text-lg font-black text-slate-900">{products.length}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase text-slate-500">Healthy Stock</div>
          <div className="text-lg font-black text-emerald-700">{products.length - outCount - lowCount}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase text-slate-500">Low Stock (&le;10)</div>
          <div className="text-lg font-black text-amber-700">{lowCount}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase text-slate-500">Out of Stock</div>
          <div className="text-lg font-black text-rose-700">{outCount}</div>
        </div>
      </div>

      {/* SKU Search & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by SKU (e.g. NX-MOB-001), name, or brand..."
          className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-cyan-500"
        />
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold outline-none"
        >
          <option value="All">All 11 Departments</option>
          {DEPARTMENTS.map(d => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold outline-none"
        >
          <option value="all">All Stock Levels</option>
          <option value="in">In Stock Only</option>
          <option value="low">Low Stock (&le;10)</option>
          <option value="out">Out of Stock (0)</option>
        </select>
      </div>

      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</div>}

      {filteredProducts.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">No products match the SKU or inventory filter.</div>
      ) : (
        <div className="max-h-[48vh] space-y-3 overflow-y-auto pr-1">
          {filteredProducts.map(product => {
            const draft = drafts[product.id] || { price: '', mrp: '', stock: '' };
            const stock = Number(draft.stock);
            return (
              <form
                key={product.id}
                onSubmit={(event) => saveQuickInventory(event, product)}
                className="rounded-xl border border-slate-200 p-3 sm:p-4 bg-white"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-50 p-1">
                    <img
                      src={product.image || '/nexora-placeholder.svg'}
                      alt=""
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = '/nexora-placeholder.svg';
                      }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-1 text-xs font-black text-slate-900">{product.title}</div>
                    <div className="mt-0.5 text-[10px] text-slate-500">
                      <span className="font-mono font-bold text-indigo-700">{product.sku}</span> · {product.brand} · {product.category}
                    </div>
                  </div>
                  <span
                    className={`${
                      stock <= 0
                        ? 'bg-rose-100 text-rose-700'
                        : stock <= 10
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-700'
                    } shrink-0 rounded-full px-2 py-1 text-[10px] font-bold`}
                  >
                    {stock <= 0 ? 'Out of stock' : stock <= 10 ? 'Low stock' : 'In stock'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label className="text-[10px] font-bold text-slate-500">
                    Price (₹)
                    <input
                      required
                      type="number"
                      min="1"
                      max="100000000"
                      step="1"
                      value={draft.price}
                      onChange={(event) => updateDraft(product.id, 'price', event.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-900 outline-none focus:border-cyan-500"
                    />
                  </label>
                  <label className="text-[10px] font-bold text-slate-500">
                    Sample MRP (₹)
                    <input
                      required
                      type="number"
                      min="1"
                      max="100000000"
                      step="1"
                      value={draft.mrp}
                      onChange={(event) => updateDraft(product.id, 'mrp', event.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-900 outline-none focus:border-cyan-500"
                    />
                  </label>
                  <label className="text-[10px] font-bold text-slate-500">
                    Stock units
                    <input
                      required
                      type="number"
                      min="0"
                      max="1000000"
                      step="1"
                      value={draft.stock}
                      onChange={(event) => updateDraft(product.id, 'stock', event.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-900 outline-none focus:border-cyan-500"
                    />
                  </label>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400">
                    ID: {product.id} · Collections: {(product.collections || []).length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openFullEdit(product)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === product.id}
                      onClick={() => handleDelete(product)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                    >
                      {deletingId === product.id ? 'Deleting...' : 'Delete'}
                    </button>
                    <button
                      type="submit"
                      disabled={savingId === product.id}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-slate-700 disabled:opacity-60"
                    >
                      {savingId === product.id ? 'Saving…' : savedId === product.id ? 'Saved ✓' : 'Save'}
                    </button>
                  </div>
                </div>
              </form>
            );
          })}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={loadProducts}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
        >
          Refresh Inventory
        </button>
      </div>
    </div>
  );
}
