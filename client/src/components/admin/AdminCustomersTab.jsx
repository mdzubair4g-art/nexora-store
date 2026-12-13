import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../../services/api';

export function AdminCustomersTab({ currentUserId }) {
  const [customers, setCustomers] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getAdminCustomers({ search: search.trim(), status: statusFilter, limit: 50 });
      setCustomers(data.customers || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const handleToggleStatus = async (c) => {
    const nextStatus = c.status === 'suspended' ? 'active' : 'suspended';
    if (!window.confirm(`${nextStatus === 'suspended' ? 'Suspend' : 'Reactivate'} account ${c.email}?`)) return;
    setUpdatingId(c.id);
    setError('');
    setNotice('');
    try {
      await api.updateCustomerStatus(c.id, nextStatus);
      setNotice(`Account ${c.email} is now ${nextStatus}.`);
      await loadCustomers();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Customer Accounts</h2>
          <p className="text-xs text-slate-400">Permitted account directory without exposing passwords or private tokens ({total} users)</p>
        </div>
        <button onClick={loadCustomers} className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
          Refresh
        </button>
      </div>

      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-4 flex flex-wrap gap-3">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search customer name or email..."
          className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Only</option>
          <option value="suspended">Suspended Only</option>
        </select>
      </div>

      {error && <div className="bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-4 py-3">{error}</div>}
      {notice && <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs rounded-xl px-4 py-3">{notice}</div>}

      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-3">Role</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Demo Orders</th>
                <th className="py-3 px-3">Wishlist Items</th>
                <th className="py-3 px-3">Registered</th>
                <th className="py-3 px-4 text-right">Access Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {loading && customers.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">Loading customers...</td></tr>
              ) : customers.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">No matching user accounts.</td></tr>
              ) : customers.map(c => {
                const isSelf = Number(c.id) === Number(currentUserId);
                return (
                  <tr key={c.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{c.name}</div>
                      <div className="text-[11px] text-slate-400">{c.email}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        c.role === 'admin'
                          ? 'bg-purple-500/20 text-purple-200 border border-purple-500/30'
                          : 'bg-slate-800 text-slate-300'
                      }`}>
                        {c.role}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        c.status === 'suspended'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-200">{c.orderCount}</td>
                    <td className="py-3 px-3 text-slate-300">{c.wishlistCount}</td>
                    <td className="py-3 px-3 text-slate-400 whitespace-nowrap">
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : '-'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {isSelf ? (
                        <span className="text-[11px] text-slate-500 italic">Current Session</span>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(c)}
                          disabled={updatingId === c.id}
                          className={`px-3 py-1 rounded-lg font-bold ${
                            c.status === 'suspended'
                              ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-200'
                              : 'bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 text-rose-200'
                          }`}
                        >
                          {updatingId === c.id ? '...' : (c.status === 'suspended' ? 'Activate' : 'Suspend')}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
