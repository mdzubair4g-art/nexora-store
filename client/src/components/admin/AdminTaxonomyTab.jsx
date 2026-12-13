import React, { useState } from 'react';
import { api } from '../../services/api';

export function AdminTaxonomyTab({ departments, collections, onRefresh }) {
  const [newDept, setNewDept] = useState({ name: '', icon: 'fa-layer-group', description: '' });
  const [newCol, setNewCol] = useState({ name: '', tag: 'Curated Edit', image: '', description: '' });
  const [assignCol, setAssignCol] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [selectedProdIds, setSelectedProdIds] = useState([]);
  const [prodSearch, setProdSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleCreateDept = async (e) => {
    e.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      await api.createDepartment(newDept);
      setNewDept({ name: '', icon: 'fa-layer-group', description: '' });
      setNotice('Department added to database.');
      await onRefresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteDept = async (d) => {
    if (!window.confirm(`Delete department "${d.name}"?`)) return;
    setError(''); setNotice('');
    try {
      await api.deleteDepartment(d.id);
      setNotice(`Removed department "${d.name}".`);
      await onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateCol = async (e) => {
    e.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      await api.createCollection(newCol);
      setNewCol({ name: '', tag: 'Curated Edit', image: '', description: '' });
      setNotice('Collection created in database.');
      await onRefresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteCol = async (c) => {
    if (!window.confirm(`Delete collection "${c.name}"? Existing products remain intact.`)) return;
    setError(''); setNotice('');
    try {
      await api.deleteCollection(c.id);
      setNotice(`Deleted collection "${c.name}".`);
      await onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const openAssignModal = async (col) => {
    setAssignCol(col);
    setSelectedProdIds([]);
    setProdSearch('');
    try {
      const data = await api.getProducts({ limit: 120 });
      const list = data.products || [];
      setAllProducts(list);
      const alreadyIn = list
        .filter(p => (p.collections || []).includes(col.name))
        .map(p => p.id);
      setSelectedProdIds(alreadyIn);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAssignSave = async () => {
    if (!assignCol) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await api.assignCollectionProducts(assignCol.id, selectedProdIds);
      setNotice(`Assigned ${selectedProdIds.length} products to "${assignCol.name}".`);
      setAssignCol(null);
      await onRefresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const filteredModalProducts = allProducts.filter(p => {
    if (!prodSearch.trim()) return true;
    const q = prodSearch.trim().toLowerCase();
    return p.title.toLowerCase().includes(q) || (p.sku || '').toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-white">Departments & Curated Collections</h2>
        <p className="text-xs text-slate-400">Live PostgreSQL/SQLite taxonomy driving storefront navigation and product associations</p>
      </div>

      {error && <div className="bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-4 py-3">{error}</div>}
      {notice && <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs rounded-xl px-4 py-3">{notice}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Departments Column */}
        <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-white">Departments ({departments.length})</h3>
            <span className="text-[11px] text-cyan-300 font-bold">Storefront Sections</span>
          </div>

          <form onSubmit={handleCreateDept} className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <input
              required
              value={newDept.name}
              onChange={e => setNewDept({ ...newDept, name: e.target.value })}
              placeholder="New department name"
              className="sm:col-span-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white"
            />
            <button type="submit" disabled={busy} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-lg px-3 py-2">
              + Add Dept
            </button>
            <input
              value={newDept.description}
              onChange={e => setNewDept({ ...newDept, description: e.target.value })}
              placeholder="Short description (optional)"
              className="sm:col-span-3 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200"
            />
          </form>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {departments.map(d => (
              <div key={d.id} className="flex items-center justify-between gap-3 bg-slate-900/70 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-white flex items-center gap-2">
                    <i className={`fa-solid ${d.icon || 'fa-layer-group'} text-cyan-400`} />
                    <span className="truncate">{d.name}</span>
                  </div>
                  {d.description && <div className="text-[11px] text-slate-400 truncate mt-0.5">{d.description}</div>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 px-2 py-0.5 rounded-full text-[11px] font-bold">
                    {d.productCount} items
                  </span>
                  <button
                    onClick={() => handleDeleteDept(d)}
                    disabled={d.productCount > 0}
                    title={d.productCount > 0 ? 'Reassign products before deleting' : 'Delete department'}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 disabled:opacity-30"
                  >
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Collections Column */}
        <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-white">Curated Collections ({collections.length})</h3>
            <span className="text-[11px] text-purple-300 font-bold">Multi-Product Tags</span>
          </div>

          <form onSubmit={handleCreateCol} className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <input
              required
              value={newCol.name}
              onChange={e => setNewCol({ ...newCol, name: e.target.value })}
              placeholder="New collection title"
              className="sm:col-span-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white"
            />
            <button type="submit" disabled={busy} className="bg-purple-500 hover:bg-purple-400 text-white font-black rounded-lg px-3 py-2">
              + Add Collection
            </button>
            <input
              value={newCol.tag}
              onChange={e => setNewCol({ ...newCol, tag: e.target.value })}
              placeholder="Badge tag (e.g. Curated Edit)"
              className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200"
            />
            <input
              value={newCol.description}
              onChange={e => setNewCol({ ...newCol, description: e.target.value })}
              placeholder="Short collection description"
              className="sm:col-span-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200"
            />
          </form>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {collections.map(c => (
              <div key={c.id} className="flex items-center justify-between gap-3 bg-slate-900/70 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  {c.image && <img src={c.image} alt={c.name} className="w-9 h-9 rounded-lg object-cover shrink-0 bg-slate-800" />}
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{c.name}</div>
                    <div className="text-[11px] text-slate-400 truncate">{c.tag} • {c.productCount} linked products</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => openAssignModal(c)}
                    className="px-2.5 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/35 border border-purple-500/30 text-purple-200 font-bold"
                  >
                    Assign Products
                  </button>
                  <button
                    onClick={() => handleDeleteCol(c)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/25 text-rose-300"
                  >
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Product Assignment Modal */}
      {assignCol && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1526] border border-slate-700 rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
              <div>
                <h3 className="text-base font-black text-white">Assign Products to "{assignCol.name}"</h3>
                <p className="text-[11px] text-slate-400">{selectedProdIds.length} products selected</p>
              </div>
              <button onClick={() => setAssignCol(null)} className="text-slate-400 hover:text-white text-xl">&times;</button>
            </div>
            <input
              type="text"
              value={prodSearch}
              onChange={e => setProdSearch(e.target.value)}
              placeholder="Filter products by SKU, title, or brand..."
              className="mb-3 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {filteredModalProducts.map(p => {
                const checked = selectedProdIds.includes(p.id);
                return (
                  <label key={p.id} className={`flex items-center gap-3 p-2 rounded-xl border text-xs cursor-pointer ${checked ? 'bg-purple-500/15 border-purple-500/40 text-white' : 'bg-slate-900/60 border-slate-800 text-slate-300'}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => setSelectedProdIds(prev => checked ? prev.filter(id => id !== p.id) : [...prev, p.id])}
                      className="accent-cyan-400"
                    />
                    <span className="font-mono text-[10px] text-cyan-300 shrink-0">{p.sku}</span>
                    <span className="truncate flex-1">{p.title}</span>
                  </label>
                );
              })}
            </div>
            <div className="flex justify-end gap-2 pt-4 mt-3 border-t border-slate-800">
              <button onClick={() => setAssignCol(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">Cancel</button>
              <button onClick={handleAssignSave} disabled={busy} className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-black">
                {busy ? 'Assigning...' : 'Save Assignments'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
