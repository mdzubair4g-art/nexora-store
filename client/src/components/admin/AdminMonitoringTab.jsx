import React, { useState } from 'react';

export function AdminMonitoringTab({ monitoring, loading, onRefresh }) {
  const [logMode, setLogMode] = useState('recent'); // recent | errors

  const srv = monitoring?.server || {};
  const dbInfo = monitoring?.database || {};
  const sum = monitoring?.summary || {};
  const logs = logMode === 'errors' ? (monitoring?.errorLogs || []) : (monitoring?.recentLogs || []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Backend Monitoring & Logs</h2>
          <p className="text-xs text-slate-400">Express API traffic, response statuses, error tracking, and PostgreSQL/SQLite connectivity</p>
        </div>
        <button
          onClick={onRefresh}
          className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-bold inline-flex items-center gap-2"
        >
          <i className={`fa-solid fa-rotate ${loading ? 'animate-spin' : ''}`} /> Poll Health
        </button>
      </div>

      {/* Server + DB Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-[#0d1526] border border-slate-800 rounded-2xl p-4">
          <div className="text-[10px] uppercase font-bold text-slate-400">API Server</div>
          <div className="text-lg font-black text-emerald-300 mt-1">{srv.status || 'Online'}</div>
          <div className="text-slate-400 mt-1">Node {srv.nodeVersion || '-'} • {srv.environment || '-'}</div>
        </div>
        <div className="bg-[#0d1526] border border-slate-800 rounded-2xl p-4">
          <div className="text-[10px] uppercase font-bold text-slate-400">Database Ping</div>
          <div className="text-lg font-black text-cyan-300 mt-1">{dbInfo.connected ? `${dbInfo.latencyMs ?? 0} ms` : 'Error'}</div>
          <div className="text-slate-400 mt-1 truncate">{dbInfo.engine || '-'}</div>
        </div>
        <div className="bg-[#0d1526] border border-slate-800 rounded-2xl p-4">
          <div className="text-[10px] uppercase font-bold text-slate-400">Runtime Memory / Uptime</div>
          <div className="text-lg font-black text-purple-300 mt-1">{srv.memoryRssMb || 0} MB RSS</div>
          <div className="text-slate-400 mt-1">Uptime: {srv.uptimeSeconds || 0}s</div>
        </div>
        <div className="bg-[#0d1526] border border-slate-800 rounded-2xl p-4">
          <div className="text-[10px] uppercase font-bold text-slate-400">Response Status Mix</div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-base font-black text-emerald-300">{sum.success2xx || 0} <span className="text-[10px]">2xx</span></span>
            <span className="text-base font-black text-amber-300">{sum.client4xx || 0} <span className="text-[10px]">4xx</span></span>
            <span className="text-base font-black text-rose-400">{sum.server5xx || 0} <span className="text-[10px]">5xx</span></span>
          </div>
          <div className="text-slate-400 mt-1">{sum.totalLogged || 0} logged API events</div>
        </div>
      </div>

      {/* Log Stream Switcher */}
      <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => setLogMode('recent')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${logMode === 'recent' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white'}`}
            >
              Recent API Requests ({(monitoring?.recentLogs || []).length})
            </button>
            <button
              onClick={() => setLogMode('errors')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${logMode === 'errors' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'}`}
            >
              Error Logs ≥ 400 ({(monitoring?.errorLogs || []).length})
            </button>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Source: api_logs</span>
        </div>

        <div className="overflow-x-auto max-h-[420px]">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-4">Time</th>
                <th className="py-2.5 px-3">Method</th>
                <th className="py-2.5 px-3">Endpoint</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 font-mono text-[11px]">
              {logs.length === 0 ? (
                <tr><td colSpan={5} className="py-10 text-center text-slate-500 font-sans">No matching logs recorded yet.</td></tr>
              ) : logs.map(log => {
                const isErr = log.statusCode >= 400;
                return (
                  <tr key={log.id} className="hover:bg-slate-900/40">
                    <td className="py-2.5 px-4 text-slate-400 whitespace-nowrap">{log.timestamp}</td>
                    <td className="py-2.5 px-3 font-bold text-purple-300">{log.method}</td>
                    <td className="py-2.5 px-3 text-slate-200">{log.endpoint}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isErr ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                        {log.statusCode}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-slate-400 font-sans">{log.details}</td>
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
