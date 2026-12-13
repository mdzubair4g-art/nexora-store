import React, { useState } from 'react';
import { api } from '../../services/api';

export function AdminApiExplorerTab({ monitoring }) {
  const [healthResult, setHealthResult] = useState(null);
  const [checking, setChecking] = useState(false);
  const [authFilter, setAuthFilter] = useState('All');

  const routes = monitoring?.routes || [];
  const filteredRoutes = authFilter === 'All' ? routes : routes.filter(r => r.auth === authFilter);

  const runHealthProbe = async () => {
    setChecking(true);
    try {
      const res = await api.getHealth();
      setHealthResult({ ok: true, data: res });
    } catch (err) {
      setHealthResult({ ok: false, error: err.message });
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">API Explorer & Documentation</h2>
          <p className="text-xs text-slate-400">Browse all registered Express routes, role gates, and live `/api/health` responses</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/api-docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-200 text-xs font-bold inline-flex items-center gap-2"
          >
            <i className="fa-solid fa-book-open" /> Open /api-docs ↗
          </a>
          <button
            onClick={runHealthProbe}
            disabled={checking}
            className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-bold inline-flex items-center gap-2"
          >
            <i className="fa-solid fa-heart-pulse" /> {checking ? 'Probing...' : 'Test GET /api/health'}
          </button>
        </div>
      </div>

      {healthResult && (
        <div className="bg-slate-950 border border-cyan-500/30 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-cyan-300 font-mono">GET /api/health</span>
            <span className={`font-bold ${healthResult.ok ? 'text-emerald-400' : 'text-rose-400'}`}>
              {healthResult.ok ? '200 OK' : 'Error'}
            </span>
          </div>
          <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto">
            {JSON.stringify(healthResult.ok ? healthResult.data : { error: healthResult.error }, null, 2)}
          </pre>
        </div>
      )}

      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-white">Registered API Endpoints ({filteredRoutes.length})</span>
          <div className="flex gap-1.5">
            {['All', 'Public', 'User', 'Admin'].map(scope => (
              <button
                key={scope}
                onClick={() => setAuthFilter(scope)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] ${
                  authFilter === scope
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {scope}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-4">Method</th>
                <th className="py-2.5 px-3">Path</th>
                <th className="py-2.5 px-3">Authorization</th>
                <th className="py-2.5 px-4">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredRoutes.map((r, i) => (
                <tr key={i} className="hover:bg-slate-900/40">
                  <td className="py-2.5 px-4 font-mono font-black text-cyan-300">{r.method}</td>
                  <td className="py-2.5 px-3 font-mono text-white">{r.path}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      r.auth === 'Admin'
                        ? 'bg-purple-500/20 text-purple-200 border border-purple-500/30'
                        : r.auth === 'User'
                          ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/25'
                          : 'bg-slate-800 text-slate-300'
                    }`}>
                      {r.auth}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-300">{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
