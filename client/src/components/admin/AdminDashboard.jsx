import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { AdminOverviewTab } from './AdminOverviewTab';
import { AdminProductsTab } from './AdminProductsTab';
import { AdminTaxonomyTab } from './AdminTaxonomyTab';
import { AdminCustomersTab } from './AdminCustomersTab';
import { AdminOrdersTab } from './AdminOrdersTab';
import { AdminInventoryTab } from './AdminInventoryTab';
import { AdminMonitoringTab } from './AdminMonitoringTab';
import { AdminApiExplorerTab } from './AdminApiExplorerTab';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'fa-chart-line' },
  { id: 'products', label: 'Products', icon: 'fa-box-open' },
  { id: 'taxonomy', label: 'Departments & Collections', icon: 'fa-sitemap' },
  { id: 'customers', label: 'Customers', icon: 'fa-users' },
  { id: 'orders', label: 'Demo Orders', icon: 'fa-receipt' },
  { id: 'inventory', label: 'Inventory & Logs', icon: 'fa-warehouse' },
  { id: 'monitoring', label: 'Backend Monitoring', icon: 'fa-heart-pulse' },
  { id: 'explorer', label: 'API Explorer', icon: 'fa-code' }
];

export function AdminDashboard({ onNavigateStorefront }) {
  const { user, login, logout, authReady } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [overview, setOverview] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [collections, setCollections] = useState([]);
  const [monitoring, setMonitoring] = useState(null);
  const [loadingCore, setLoadingCore] = useState(false);
  const [coreError, setCoreError] = useState('');

  const isAdmin = Boolean(user && user.role === 'admin');

  const loadCoreData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingCore(true);
    setCoreError('');
    try {
      const [ov, deptsRes, colsRes, mon] = await Promise.all([
        api.getAdminOverview(),
        api.getAdminDepartments(),
        api.getAdminCollections(),
        api.getAdminMonitoring()
      ]);
      setOverview(ov);
      setDepartments(deptsRes.departments || []);
      setCollections(colsRes.collections || []);
      setMonitoring(mon);
    } catch (err) {
      setCoreError(err.message);
      if (err.status === 401 || err.status === 403) {
        setOverview(null);
      }
    } finally {
      setLoadingCore(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      loadCoreData();
    }
  }, [authReady, isAdmin, loadCoreData]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setSigningIn(true);
    setAuthError('');
    try {
      const signedUser = await login(email.trim(), password);
      if (signedUser?.role !== 'admin') {
        setAuthError('This account does not have administrator privileges.');
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setSigningIn(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#060b18] text-slate-200 flex items-center justify-center text-sm">
        Verifying administrator session...
      </div>
    );
  }

  // Strictly block unauthenticated visitors or ordinary shoppers
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#060b18] text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0d1526] border border-slate-800 rounded-3xl p-7 shadow-2xl space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-black tracking-wider text-white">
                NEXORA<span className="text-cyan-400">.in</span>
              </div>
              <div className="text-[11px] uppercase tracking-widest text-purple-300 font-bold">
                Backend Management Console
              </div>
            </div>
            <button
              onClick={onNavigateStorefront}
              className="text-xs font-bold text-cyan-300 hover:underline"
            >
              ← Storefront
            </button>
          </div>

          {user && user.role !== 'admin' ? (
            <div className="bg-rose-500/15 border border-rose-500/40 rounded-2xl p-4 space-y-3 text-xs">
              <div className="font-black text-rose-300 text-sm flex items-center gap-2">
                <i className="fa-solid fa-lock" /> Access Denied (403)
              </div>
              <p className="text-rose-200">
                Signed in as <strong>{user.email}</strong> (role: <code className="font-mono">{user.role}</code>). Administrator authorization is required to inspect backend data or manage inventory.
              </p>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={logout}
                  className="px-3.5 py-2 rounded-xl bg-rose-500 text-white font-bold"
                >
                  Sign Out & Switch Account
                </button>
                <button
                  onClick={onNavigateStorefront}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 font-bold"
                >
                  Return to Shop
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="text-xs text-slate-400">
                Sign in with an administrator account to access live PostgreSQL/SQLite metrics, product management, and backend logs.
              </div>
              {authError && (
                <div className="bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-3.5 py-2.5">
                  {authError}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@nexora.in"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <button
                type="submit"
                disabled={signingIn}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:brightness-110 text-white font-black text-sm shadow-lg"
              >
                {signingIn ? 'Authenticating...' : 'Enter Admin Portal'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#060b18] text-slate-100 flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0a1020] border-r border-slate-800/90 flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-lg font-black tracking-wider text-white">
              NEXORA<span className="text-cyan-400">.admin</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-purple-300 font-bold">Control Center</div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white text-xl">&times;</button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map(item => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => switchTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition text-left ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/35 shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <i className={`fa-solid ${item.icon} w-4 text-center ${active ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2 text-xs">
          <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
            <div className="font-bold text-white truncate">{user.name}</div>
            <div className="text-[10px] text-cyan-300 truncate">{user.email}</div>
          </div>
          <button
            onClick={onNavigateStorefront}
            className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold"
          >
            ← Back to Storefront
          </button>
          <button
            onClick={logout}
            className="w-full py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-bold"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-[#060b18]/90 backdrop-blur border-b border-slate-800/90 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200"
            >
              <i className="fa-solid fa-bars" />
            </button>
            <div className="text-xs font-bold text-slate-300">
              {NAV_ITEMS.find(n => n.id === activeTab)?.label}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {overview?.health?.databaseEngine || 'DB Connected'}
            </span>
            <a
              href="/api-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-200 font-bold hover:bg-purple-500/25"
            >
              /api-docs ↗
            </a>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          {coreError && (
            <div className="mb-4 bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs rounded-xl px-4 py-3">
              {coreError}
            </div>
          )}

          {activeTab === 'overview' && (
            <AdminOverviewTab
              overview={overview}
              loading={loadingCore}
              onRefresh={loadCoreData}
              onNavigateTab={switchTab}
            />
          )}
          {activeTab === 'products' && (
            <AdminProductsTab
              departments={departments}
              collections={collections}
              onChanged={loadCoreData}
            />
          )}
          {activeTab === 'taxonomy' && (
            <AdminTaxonomyTab
              departments={departments}
              collections={collections}
              onRefresh={loadCoreData}
            />
          )}
          {activeTab === 'customers' && (
            <AdminCustomersTab currentUserId={user.id} />
          )}
          {activeTab === 'orders' && (
            <AdminOrdersTab onChanged={loadCoreData} />
          )}
          {activeTab === 'inventory' && (
            <AdminInventoryTab onChanged={loadCoreData} />
          )}
          {activeTab === 'monitoring' && (
            <AdminMonitoringTab
              monitoring={monitoring}
              loading={loadingCore}
              onRefresh={loadCoreData}
            />
          )}
          {activeTab === 'explorer' && (
            <AdminApiExplorerTab monitoring={monitoring} />
          )}
        </main>
      </div>
    </div>
  );
}
