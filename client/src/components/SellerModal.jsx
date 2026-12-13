import React, { useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { InventoryManager } from './InventoryManager';
import { DEPARTMENTS, CURATED_COLLECTIONS } from '../config/taxonomy';

const PRESET_IMAGES = [
  { label: 'Tech / Smartphone', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=80' },
  { label: 'Laptop / Creator', url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80' },
  { label: 'Audio / Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80' },
  { label: 'Sneakers / Fashion', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80' },
  { label: 'Home / Kitchen', url: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=700&q=80' },
  { label: 'Gaming / Console', url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80' }
];

export function SellerModal({ isOpen, onClose, onProductPublished }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('publish');

  const [sku, setSku] = useState('');
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState(DEPARTMENTS[0].name);
  const [selectedCollections, setSelectedCollections] = useState(['Mobile Essentials']);
  const [price, setPrice] = useState('');
  const [mrp, setMrp] = useState('');
  const [stock, setStock] = useState('25');
  const [variantsText, setVariantsText] = useState('Standard');
  const [image, setImage] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [highlight, setHighlight] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const toggleCollection = (name) => {
    setSelectedCollections(prev =>
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || !price) return;
    if (selectedCollections.length === 0) {
      setError('Select at least one curated collection.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const created = await api.createProduct({
        sku: sku.trim() || undefined,
        title: title.trim(),
        brand: brand.trim() || 'NEXORA Studio',
        category,
        collections: selectedCollections,
        price: Number(price),
        mrp: mrp ? Number(mrp) : Number(price),
        stock: Number(stock || 25),
        variants: variantsText.split(',').map(s => s.trim()).filter(Boolean),
        image: image.trim(),
        shortDescription: shortDescription.trim(),
        highlights: highlight.trim() ? [highlight.trim()] : ['Sample product listing']
      });

      onProductPublished?.(created);
      setSku('');
      setTitle('');
      setBrand('');
      setPrice('');
      setMrp('');
      setStock('25');
      setVariantsText('Standard');
      setImage('');
      setShortDescription('');
      setHighlight('');
      setActiveTab('inventory');
    } catch (err) {
      setError(err.message || 'Publishing failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-5">
      <section role="dialog" aria-modal="true" aria-labelledby="sellerHeading" className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <i className="fa-solid fa-store text-base" aria-hidden="true"></i>
            </div>
            <div>
              <h2 id="sellerHeading" className="text-lg font-black text-slate-900">NEXORA Seller & Admin Studio</h2>
              <p className="text-[11px] text-slate-500">Role-authorized inventory, pricing, SKU & collection management</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close Seller Studio" className="rounded-lg px-3 py-2 text-xl text-slate-400 hover:bg-slate-100 hover:text-slate-800">×</button>
        </header>

        {!user || user.role !== 'admin' ? (
          <div className="p-8 text-center">
            <i className="fa-solid fa-lock mb-3 text-3xl text-slate-300" aria-hidden="true"></i>
            <h3 className="font-black text-slate-900">Administrator access required</h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              Sign in with an administrator account to publish products, assign collections, or manage inventory.
            </p>
            <button type="button" onClick={onClose} className="mt-4 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white">Close</button>
          </div>
        ) : (
          <>
            <div className="flex gap-2 border-b border-slate-100 px-5 py-3 bg-slate-50/50">
              <button
                type="button"
                onClick={() => setActiveTab('publish')}
                aria-pressed={activeTab === 'publish'}
                className={`${activeTab === 'publish' ? 'bg-cyan-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'} rounded-lg px-4 py-2 text-xs font-bold transition`}
              >
                + Add Product
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                aria-pressed={activeTab === 'inventory'}
                className={`${activeTab === 'inventory' ? 'bg-cyan-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'} rounded-lg px-4 py-2 text-xs font-bold transition`}
              >
                Manage Inventory & Edit SKUs
              </button>
            </div>

            <div className="overflow-y-auto p-5">
              {activeTab === 'publish' ? (
                <div className="mx-auto max-w-2xl">
                  {error && <div role="alert" className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 font-semibold">{error}</div>}
                  <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <label className="sm:col-span-2 font-bold text-slate-700">Product Title *
                        <input
                          type="text"
                          required
                          maxLength="160"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Studio Pro USB-C Condenser Mic"
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal text-sm outline-none focus:border-cyan-500"
                        />
                      </label>
                      <label className="font-bold text-slate-700">Unique SKU (optional)
                        <input
                          type="text"
                          maxLength="40"
                          value={sku}
                          onChange={(e) => setSku(e.target.value.toUpperCase())}
                          placeholder="Auto if blank"
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-mono font-normal text-sm outline-none focus:border-cyan-500"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <label className="font-bold text-slate-700">Brand Name
                        <input
                          type="text"
                          maxLength="80"
                          value={brand}
                          onChange={(e) => setBrand(e.target.value)}
                          placeholder="Brand Name"
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal outline-none focus:border-cyan-500"
                        />
                      </label>
                      <label className="font-bold text-slate-700">Department *
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="mt-1 w-full rounded-xl border bg-white px-3 py-2 font-semibold outline-none"
                        >
                          {DEPARTMENTS.map(dept => (
                            <option key={dept.id} value={dept.name}>{dept.name}</option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <label className="font-bold text-slate-700">Selling Price (₹) *
                        <input
                          type="number"
                          required
                          min="1"
                          step="1"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          placeholder="1999"
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal outline-none focus:border-cyan-500"
                        />
                      </label>
                      <label className="font-bold text-slate-700">Sample MRP (₹)
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={mrp}
                          onChange={(e) => setMrp(e.target.value)}
                          placeholder="2999"
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal outline-none focus:border-cyan-500"
                        />
                      </label>
                      <label className="font-bold text-slate-700">Initial Stock
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={stock}
                          onChange={(e) => setStock(e.target.value)}
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal outline-none focus:border-cyan-500"
                        />
                      </label>
                    </div>

                    <div>
                      <div className="font-bold text-slate-700 mb-1">Assign Collections ({selectedCollections.length} selected):</div>
                      <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 rounded-xl border border-slate-200 bg-slate-50">
                        {CURATED_COLLECTIONS.map(col => {
                          const selected = selectedCollections.includes(col.name);
                          return (
                            <button
                              key={col.id}
                              type="button"
                              onClick={() => toggleCollection(col.name)}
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <label className="font-bold text-slate-700">Variants (comma separated)
                        <input
                          type="text"
                          value={variantsText}
                          onChange={(e) => setVariantsText(e.target.value)}
                          placeholder="Black, Silver"
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal outline-none focus:border-cyan-500"
                        />
                      </label>
                      <label className="font-bold text-slate-700">Image URL
                        <input
                          type="url"
                          value={image}
                          onChange={(e) => setImage(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="mt-1 w-full rounded-xl border px-3 py-2 font-normal outline-none focus:border-cyan-500"
                        />
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold text-slate-500">Quick sample images:</span>
                      {PRESET_IMAGES.map(preset => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setImage(preset.url)}
                          className="text-[10px] px-2 py-1 rounded-lg bg-slate-100 hover:bg-cyan-50 text-slate-700 font-semibold"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      maxLength="220"
                      value={shortDescription}
                      onChange={(e) => setShortDescription(e.target.value)}
                      placeholder="Short product description"
                      className="w-full rounded-xl border px-3 py-2 outline-none focus:border-cyan-500"
                    />
                    <input
                      type="text"
                      maxLength="160"
                      value={highlight}
                      onChange={(e) => setHighlight(e.target.value)}
                      placeholder="Key product highlight"
                      className="w-full rounded-xl border px-3 py-2 outline-none focus:border-cyan-500"
                    />

                    <button type="submit" disabled={loading} className="btn-cyan w-full rounded-xl py-3 text-xs font-bold shadow disabled:opacity-50">
                      {loading ? 'Saving sample product…' : 'Publish to Database'}
                    </button>
                  </form>
                </div>
              ) : (
                <InventoryManager onProductUpdated={onProductUpdated} />
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
