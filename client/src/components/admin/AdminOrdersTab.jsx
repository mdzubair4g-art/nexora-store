import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../../services/api';

const ORDER_STATUSES = [
  'Demo Confirmed',
  'Demo Packed',
  'Demo In Transit',
  'Demo Delivered',
  'Demo Cancelled'
];

export function AdminOrdersTab({ onChanged }) {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getAdminOrders({ search: search.trim(), status: statusFilter, limit: 50 });
      setOrders(data.orders || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleStatusChange = async (orderId, nextStatus) => {
    setUpdatingOrderId(orderId);
    setError('');
    setNotice('');
    try {
      await api.updateAdminOrderStatus(orderId, nextStatus);
      setNotice(`Demo order ${orderId} updated to "${nextStatus}".`);
      setOrders(prev => prev.map(o => o.orderId === orderId ? { ...o, status: nextStatus, trackingStage: nextStatus } : o));
      if (selectedOrder?.orderId === orderId) {
        setSelectedOrder(prev => ({ ...prev, status: nextStatus, trackingStage: nextStatus }));
      }
      onChanged?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Demo Order Management</h2>
          <p className="text-xs text-slate-400">
            Simulated checkout records only — no real money is processed and no courier is connected ({total} demo orders)
          </p>
        </div>
        <button onClick={loadOrders} className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
          Refresh
        </button>
      </div>

      <div className="bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs rounded-2xl px-4 py-3 flex items-center gap-2.5">
        <i className="fa-solid fa-flask text-amber-400" />
        <span>
          <strong>Simulation Notice:</strong> All orders and payment statuses (<code className="font-mono">DEMO_SIMULATED</code> / <code className="font-mono">DEMO_COD_RECORDED</code>) represent portfolio demonstration records.
        </span>
      </div>

      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-4 flex flex-wrap gap-3">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search order ID, customer email, or PIN..."
          className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        >
          <option value="all">All Demo Statuses</option>
          {ORDER_STATUSES.map(st => <option key={st} value={st}>{st}</option>)}
        </select>
      </div>

      {error && <div className="bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-4 py-3">{error}</div>}
      {notice && <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs rounded-xl px-4 py-3">{notice}</div>}

      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3">Items</th>
                <th className="py-3 px-3">Total (Demo)</th>
                <th className="py-3 px-3">Payment Simulation</th>
                <th className="py-3 px-3">Demo Status</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {loading && orders.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">Loading demo orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">No demo orders found yet.</td></tr>
              ) : orders.map(o => (
                <tr key={o.orderId} className="hover:bg-slate-900/50 transition">
                  <td className="py-3 px-4">
                    <div className="font-mono font-bold text-cyan-300">{o.orderId}</div>
                    <div className="text-[10px] text-slate-400">{o.date}</div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="text-slate-200 font-semibold">{o.userEmail}</div>
                    <div className="text-[10px] text-slate-400">{o.city || '-'} {o.pincode ? `• ${o.pincode}` : ''}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{(o.items || []).reduce((s, i) => s + (i.qty || 1), 0)} unit(s)</td>
                  <td className="py-3 px-3 font-black text-white">₹{Number(o.totalAmount || 0).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3">
                    <span className="bg-purple-500/15 text-purple-200 border border-purple-500/30 px-2 py-0.5 rounded-full text-[10px] font-mono">
                      {o.paymentStatus}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[140px]">{o.paymentMethod}</div>
                  </td>
                  <td className="py-3 px-3">
                    <select
                      value={o.status}
                      disabled={updatingOrderId === o.orderId}
                      onChange={e => handleStatusChange(o.orderId, e.target.value)}
                      className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-cyan-200 font-bold"
                    >
                      {ORDER_STATUSES.map(st => <option key={st} value={st}>{st}</option>)}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Demo Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1526] border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Simulated Demo Record</span>
                <h3 className="text-lg font-black text-white font-mono">{selectedOrder.orderId}</h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-white text-xl">&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <div><span className="text-slate-400 block">Customer</span><strong className="text-white">{selectedOrder.userEmail}</strong></div>
              <div><span className="text-slate-400 block">Demo Status</span><strong className="text-cyan-300">{selectedOrder.status}</strong></div>
              <div><span className="text-slate-400 block">Payment Mode</span><strong className="text-slate-200">{selectedOrder.paymentMethod}</strong></div>
              <div><span className="text-slate-400 block">Payment Simulation</span><strong className="text-purple-300 font-mono">{selectedOrder.paymentStatus}</strong></div>
              <div className="col-span-2">
                <span className="text-slate-400 block">Shipping Address</span>
                <span className="text-slate-200">{selectedOrder.shippingAddress}, {selectedOrder.city} {selectedOrder.state} — {selectedOrder.pincode}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="font-bold text-slate-300">Line Items</div>
              <div className="max-h-48 overflow-y-auto space-y-2">
                {(selectedOrder.items || []).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2 bg-slate-900/70 border border-slate-800 rounded-xl p-2.5">
                    <div className="min-w-0">
                      <div className="font-bold text-white truncate">{item.title}</div>
                      <div className="text-[11px] text-slate-400">Variant: {item.variant || 'Standard'} × {item.qty || 1}</div>
                    </div>
                    <div className="font-black text-cyan-300 shrink-0">₹{Number((item.price || 0) * (item.qty || 1)).toLocaleString('en-IN')}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-sm font-black">
              <span className="text-slate-400">Demo Order Total</span>
              <span className="text-white">₹{Number(selectedOrder.totalAmount || 0).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
