import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../../services/api';

export function AdminInventoryTab({ onChanged }) {
  const [products, setProducts] = useState([]);
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState('all'); // all | low | out
  const [drafts, setDrafts] = useState({});
  const [reason, setReason] = useState('Routine stock audit');
  const [loading, setLoading] = useState(false);
  const [savingBulk, setSavingBulk] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [prodData, logData] = await Promise.all([
        api.getProducts({ limit: 120, search: search.trim(), sort: 'featured' }),
        api.getInventoryHistory({ search: search.trim(), limit: 40 })
      ]);
      const list = prodData.products || [];
      setProducts(list);
      setLogs(logData.logs || []);
      const nextDrafts = {};
      list.forEach(p => {
        nextDrafts[p.id] = { stock: String(p.stock), price: String(p.price) };
      });
      setDrafts(nextDrafts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const lowStockList = products.filter(p => p.stock > 0 && p.stock <= 10);
  const outStockList = products.filter(p => p.stock <= 0);

  const visibleProducts = products.filter(p => {
    if (stockFilter === 'low') return p.stock > 0 && p.stock <= 10;
    if (stockFilter === 'out') return p.stock <= 0;
    return true;
  });

  const modifiedUpdates = products
    .map(p => {
      const d = drafts[p.id];
      if (!d) return null;
      const nextStock = Number(d.stock);
      const nextPrice = Number(d.price);
      if (nextStock !== Number(p.stock) || nextPrice !== Number(p.price)) {
        return { id: p.id, stock: nextStock, price: nextPrice };
      }
      return null;
    })
    .filter(Boolean);

  const handleBulkSave = async () => {
    if (modifiedUpdates.length === 0) return;
    setSavingBulk(true);
    setError('');
    setNotice('');
    try {
      const res = await api.bulkUpdateInventory(modifiedUpdates.slice(0, 100), reason);
      setNotice(`Committed ${res.updatedCount} inventory update(s) cleanly and recorded audit logs.`);
      await loadData();
      onChanged?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingBulk(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Inventory Management & Audit Trail</h2>
          <p className="text-xs text-slate-400">Monitor low-stock alerts, execute transactional bulk stock edits, and inspect inventory history</p>
        </div>
        <button
          onClick={handleBulkSave}
          disabled={modifiedUpdates.length === 0 || savingBulk}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 disabled:opacity-40 text-white text-xs font-black shadow-lg"
        >
          {savingBulk ? 'Committing...' : `Commit ${modifiedUpdates.length} Change(s)`}
        </button>
      </div>

      {/* Low Stock Notification Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-black text-amber-300 flex items-center gap-2">
              <i className="fa-solid fa-triangle-exclamation" /> Low Stock Alerts (1–10 units)
            </div>
            <div className="text-[11px] text-amber-200/80 mt-1">
              {lowStockList.length} SKU(s) currently below threshold
            </div>
          </div>
          <button
            onClick={() => setStockFilter(stockFilter === 'low' ? 'all' : 'low')}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-200 text-xs font-bold shrink-0"
          >
            {stockFilter === 'low' ? 'Show All' : 'Filter Low'}
          </button>
        </div>
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-black text-rose-300 flex items-center gap-2">
              <i className="fa-solid fa-circle-xmark" /> Out-of-Stock SKUs (0 units)
            </div>
            <div className="text-[11px] text-rose-200/80 mt-1">
              {outStockList.length} SKU(s) depleted
            </div>
          </div>
          <button
            onClick={() => setStockFilter(stockFilter === 'out' ? 'all' : 'out')}
            className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold shrink-0"
          >
            {stockFilter === 'out' ? 'Show All' : 'Filter Out'}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search SKU or product title..."
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
        />
        <input
          type="text"
          value={reason}
          onChange={e => setReason(e.target.value)}
          placeholder="Audit log reason (e.g. Warehouse restock)"
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
        />
        <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-400">
          <span>Filter: <strong className="text-white uppercase">{stockFilter}</strong></span>
          {stockFilter !== 'all' && (
            <button onClick={() => setStockFilter('all')} className="text-cyan-400 font-bold">Reset</button>
          )}
        </div>
      </div>

      {error && <div className="bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-4 py-3">{error}</div>}
      {notice && <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs rounded-xl px-4 py-3">{notice}</div>}

      {/* Bulk Stock Table */}
      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto max-h-[380px]">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 sticky top-0 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-3">Product</th>
                <th className="py-3 px-3">Current</th>
                <th className="py-3 px-3">New Stock</th>
                <th className="py-3 px-3">Price (₹)</th>
                <th className="py-3 px-4">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {loading && visibleProducts.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-400">Loading SKUs...</td></tr>
              ) : visibleProducts.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-400">No SKUs match this filter.</td></tr>
              ) : visibleProducts.map(p => {
                const d = drafts[p.id] || { stock: String(p.stock), price: String(p.price) };
                const changed = Number(d.stock) !== Number(p.stock) || Number(d.price) !== Number(p.price);
                return (
                  <tr key={p.id} className={changed ? 'bg-cyan-500/10' : 'hover:bg-slate-900/50'}>
                    <td className="py-2.5 px-4 font-mono text-cyan-300 whitespace-nowrap">{p.sku}</td>
                    <td className="py-2.5 px-3 text-slate-200 max-w-[260px] truncate">{p.title}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-400">{p.stock}</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        min={0}
                        value={d.stock}
                        onChange={e => setDrafts(prev => ({ ...prev, [p.id]: { ...d, stock: e.target.value } }))}
                        className="w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white font-bold"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        min={1}
                        value={d.price}
                        onChange={e => setDrafts(prev => ({ ...prev, [p.id]: { ...d, price: e.target.value } }))}
                        className="w-24 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-slate-200"
                      />
                    </td>
                    <td className="py-2.5 px-4">
                      {p.stock <= 0 ? (
                        <span className="bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full text-[10px] font-bold">Out of Stock</span>
                      ) : p.stock <= 10 ? (
                        <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full text-[10px] font-bold">Low Stock</span>
                      ) : (
                        <span className="bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-bold">Healthy</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inventory History Audit Table */}
      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-black text-white">Inventory History Log</h3>
          <span className="text-[11px] text-slate-400">Latest {logs.length} mutations</span>
        </div>
        <div className="overflow-x-auto max-h-[300px]">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-4">SKU</th>
                <th className="py-2.5 px-3">Product</th>
                <th className="py-2.5 px-3">Change</th>
                <th className="py-2.5 px-3">Reason</th>
                <th className="py-2.5 px-3">Actor</th>
                <th className="py-2.5 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {logs.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">No inventory movements logged yet.</td></tr>
              ) : logs.map(log => (
                <tr key={log.id} className="hover:bg-slate-900/40">
                  <td className="py-2.5 px-4 font-mono text-cyan-300 whitespace-nowrap">{log.sku}</td>
                  <td className="py-2.5 px-3 text-slate-200 max-w-[220px] truncate">{log.productTitle}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap font-mono">
                    <span className="text-slate-400">{log.previousStock} → </span>
                    <span className="text-white font-bold">{log.newStock}</span>
                    <span className={`ml-1.5 font-bold ${log.delta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      ({log.delta >= 0 ? `+${log.delta}` : log.delta})
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-300">{log.reason}</td>
                  <td className="py-2.5 px-3 text-slate-400">{log.changedBy}</td>
                  <td className="py-2.5 px-4 text-slate-500 whitespace-nowrap">
                    {log.createdAt ? new Date(log.createdAt).toLocaleString('en-IN') : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
