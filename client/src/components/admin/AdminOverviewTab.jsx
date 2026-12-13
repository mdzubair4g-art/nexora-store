import React from 'react';

function KpiCard({ label, value, sub, icon, accent = 'cyan' }) {
  const palette = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-300',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-300',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-300',
    rose: 'from-rose-500/20 to-rose-500/5 border-rose-500/30 text-rose-300'
  }[accent];

  return (
    <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-4 hover:border-slate-700 transition">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</div>
          <div className="text-2xl font-black text-white mt-1.5 truncate">{value}</div>
          {sub && <div className="text-[11px] text-slate-400 mt-1 truncate">{sub}</div>}
        </div>
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${palette} border flex items-center justify-center shrink-0`}>
          <i className={`fa-solid ${icon} text-sm`} />
        </div>
      </div>
    </div>
  );
}

function BarBreakdown({ title, subtitle, rows, barClass }) {
  const max = Math.max(1, ...(rows || []).map(r => r.count));
  return (
    <div className="bg-[#0d1526] border border-slate-800/90 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-black text-white">{title}</h3>
          <p className="text-[11px] text-slate-400">{subtitle}</p>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-0.5 rounded-full">
          Live DB
        </span>
      </div>
      {(!rows || rows.length === 0) ? (
        <div className="text-xs text-slate-500 py-8 text-center">No records available in database.</div>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs gap-2">
                <span className="text-slate-200 font-semibold truncate">{r.name}</span>
                <span className="text-slate-400 font-mono font-bold shrink-0">{r.count}</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full rounded-full ${barClass}`}
                  style={{ width: `${Math.max(4, Math.round((r.count / max) * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminOverviewTab({ overview, loading, onRefresh, onNavigateTab }) {
  if (loading && !overview) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-28 bg-[#0d1526] border border-slate-800 rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  const m = overview?.metrics || {};
  const h = overview?.health || {};
  const charts = overview?.charts || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Marketplace Overview</h2>
          <p className="text-xs text-slate-400">Real-time database totals and system health across NEXORA.in</p>
        </div>
        <button
          onClick={onRefresh}
          className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-bold inline-flex items-center gap-2"
        >
          <i className={`fa-solid fa-rotate ${loading ? 'animate-spin' : ''}`} /> Refresh Metrics
        </button>
      </div>

      {/* System & DB Status Strip */}
      <div className="bg-gradient-to-r from-[#0d1526] via-[#131b35] to-[#0d1526] border border-purple-500/30 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">API Health</div>
            <div className="text-xs font-black text-emerald-300">{h.apiStatus || 'Online'} (uptime {h.uptimeSeconds || 0}s)</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-database text-cyan-400 text-base" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Database Connectivity</div>
            <div className="text-xs font-black text-white">{h.databaseConnected ? 'Connected' : 'Disconnected'} ({h.dbLatencyMs ?? '-'} ms)</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-hard-drive text-purple-400 text-base" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Engine & Storage</div>
            <div className="text-xs font-bold text-slate-200 truncate">{h.databaseEngine || '-'}</div>
          </div>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <button
            onClick={() => onNavigateTab('monitoring')}
            className="text-xs font-bold text-purple-300 hover:text-purple-200 bg-purple-500/15 border border-purple-500/30 px-3 py-1.5 rounded-xl"
          >
            Inspect Logs →
          </button>
        </div>
      </div>

      {/* Real KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Products"
          value={Number(m.totalProducts || 0).toLocaleString('en-IN')}
          sub={`${Number(m.totalStockUnits || 0).toLocaleString('en-IN')} total stock units`}
          icon="fa-boxes-stacked"
          accent="cyan"
        />
        <KpiCard
          label="Registered Customers"
          value={Number(m.totalCustomers || 0).toLocaleString('en-IN')}
          sub={`${m.totalAdmins || 0} admin(s) • ${m.suspendedUsers || 0} suspended`}
          icon="fa-users"
          accent="purple"
        />
        <KpiCard
          label="Demo Orders Recorded"
          value={Number(m.totalOrders || 0).toLocaleString('en-IN')}
          sub={`₹${Number(m.demoOrderVolume || 0).toLocaleString('en-IN')} simulated volume`}
          icon="fa-receipt"
          accent="emerald"
        />
        <KpiCard
          label="Taxonomy Structure"
          value={`${m.departmentCount || 0} / ${m.collectionCount || 0}`}
          sub="Departments / Curated Collections"
          icon="fa-sitemap"
          accent="cyan"
        />
        <KpiCard
          label="Low Stock Alerts"
          value={Number(m.lowStockCount || 0)}
          sub="SKUs with 1–10 units remaining"
          icon="fa-triangle-exclamation"
          accent="amber"
        />
        <KpiCard
          label="Out of Stock"
          value={Number(m.outOfStockCount || 0)}
          sub="SKUs requiring restock (0 units)"
          icon="fa-circle-xmark"
          accent="rose"
        />
        <KpiCard
          label="Customer Reviews"
          value={Number(m.reviewCount || 0)}
          sub="Actual review records in DB"
          icon="fa-star"
          accent="purple"
        />
        <KpiCard
          label="API Error Events"
          value={Number(m.recentErrorCount || 0)}
          sub="Logged HTTP 4xx/5xx responses"
          icon="fa-shield-halved"
          accent={Number(m.recentErrorCount || 0) > 0 ? 'amber' : 'emerald'}
        />
      </div>

      {/* Real DB Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BarBreakdown
          title="Catalogue by Department"
          subtitle="Live product counts grouped from products.category"
          rows={charts.productsByDepartment}
          barClass="bg-gradient-to-r from-cyan-500 to-blue-500"
        />
        <BarBreakdown
          title="Top Curated Collections"
          subtitle="Live relational links in product_collections"
          rows={charts.topCollections}
          barClass="bg-gradient-to-r from-purple-500 to-cyan-400"
        />
      </div>

      <div className="text-[11px] text-slate-400 bg-[#0d1526] border border-slate-800 rounded-xl px-4 py-2.5 flex items-center gap-2">
        <i className="fa-solid fa-circle-info text-cyan-400" />
        <span>
          Persistence mode: <strong className="text-slate-200">{h.persistenceMode || 'Unknown'}</strong>. Order totals reflect simulated checkout records only (no real money is processed).
        </span>
      </div>
    </div>
  );
}
