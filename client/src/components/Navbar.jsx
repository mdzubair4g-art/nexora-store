import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { DEPARTMENTS } from '../config/taxonomy';
import { api } from '../services/api';

export function Navbar({
  departments = DEPARTMENTS,
  selectedCategory,
  onSelectCategory,
  onSelectCollection,
  onOpenProductById,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onResetHome,
  onOpenAuth,
  onOpenOrders,
  onOpenSeller,
  onToggleServerDrawer
}) {
  const { user } = useAuth();
  const { itemCount, setIsCartOpen } = useCart();
  const { wishlistIds, setIsWishlistOpen } = useWishlist();

  const [deptMenuOpen, setDeptMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchContainerRef = useRef(null);
  const deptMenuRef = useRef(null);

  // Fetch debounced search suggestions
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q || q.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await api.getSuggestions(q);
        setSuggestions(res.suggestions || []);
      } catch {
        setSuggestions([]);
      }
    }, 180);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleOutside(e) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
      if (deptMenuRef.current && !deptMenuRef.current.contains(e.target)) {
        setDeptMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSuggestionClick = (item) => {
    setShowSuggestions(false);
    if (item.type === 'department') {
      onSelectCategory(item.value);
    } else if (item.type === 'collection') {
      onSelectCollection(item.value);
    } else if (item.type === 'product') {
      onOpenProductById?.(item.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 shadow-lg">
      {/* A. Announcement Bar */}
      <div className="mobile-announcement bg-slate-950 text-slate-200 text-[11px] px-3 py-1.5 border-b border-cyan-500/20 text-center">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            NEXORA.in Demo Marketplace
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="mobile-announcement-details text-slate-300">11 Departments • 16 Curated Collections • Sample Catalogue Only</span>
          <span className="mobile-announcement-compact hidden text-slate-300">11 Departments • 16 Collections • Demo</span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline text-amber-300 font-medium">Simulated Checkout (No Real Payments Charged)</span>
        </div>
      </div>

      {/* B. Main Navigation Bar */}
      <div className="nav-glass text-white border-b border-indigo-900/50">
        <div className="mobile-nav-layout max-w-[1440px] mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 px-3 py-2.5 lg:flex lg:flex-wrap lg:justify-between lg:gap-3 lg:px-6">
          {/* Left: Mobile Menu Toggle + Logo + Department Mega-Menu */}
          <div className="mobile-nav-brand flex min-w-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-sm`}></i>
            </button>

            <button
              type="button"
              onClick={onResetHome}
              className="flex items-center gap-1 sm:gap-2 px-0.5 sm:px-1.5 py-1 rounded-xl hover:bg-white/10 transition text-left min-w-0"
            >
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="nxGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#nxGrad)" />
                <path d="M12 27V13L21 27V13" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24 15L30 25M30 15L24 25" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
              <div>
                <div className="text-base sm:text-lg md:text-xl font-black tracking-wide sm:tracking-wider leading-none">
                  NEXORA<span className="text-cyan-400 text-xs font-bold">.in</span>
                </div>
                <div className="hidden md:block text-[10px] text-slate-300 tracking-widest uppercase font-medium">
                  Curated Marketplace
                </div>
              </div>
            </button>

            {/* Desktop Department Dropdown */}
            <div ref={deptMenuRef} className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setDeptMenuOpen(prev => !prev)}
                aria-expanded={deptMenuOpen}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-bold transition"
              >
                <i className="fa-solid fa-layer-group text-cyan-400"></i>
                <span>Departments</span>
                <i className={`fa-solid fa-chevron-down text-[10px] transition ${deptMenuOpen ? 'rotate-180' : ''}`}></i>
              </button>

              {deptMenuOpen && (
                <div className="absolute left-0 mt-2 w-[540px] rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 p-4 z-50">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                      Browse All {departments.length} Departments
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDeptMenuOpen(false);
                        onSelectCategory('All');
                      }}
                      className="text-xs font-bold text-cyan-700 hover:underline"
                    >
                      All Departments →
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {departments.map(dept => (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => {
                          setDeptMenuOpen(false);
                          onSelectCategory(dept.name);
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 text-left transition"
                      >
                        <span className={`w-8 h-8 rounded-lg ${dept.bg} ${dept.text} flex items-center justify-center shrink-0 text-sm`}>
                          <i className={`fa-solid ${dept.icon}`}></i>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-bold text-slate-900 truncate">{dept.name}</span>
                          {dept.productCount !== undefined && (
                            <span className="block text-[10px] text-slate-500">{dept.productCount} sample items</span>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Utility Actions */}
          <div className="mobile-nav-actions flex items-center gap-0.5 sm:gap-1 md:gap-2 order-2 lg:order-3 shrink-0">
            {user?.role === 'admin' && (
              <>
                <a
                  href="/admin"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                      e.preventDefault();
                      window.history.pushState({}, '', '/admin');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }
                  }}
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-purple-500/20 border border-purple-400/35 text-purple-200 text-[11px] font-bold hover:bg-purple-500/30 transition"
                  title="Open Backend Admin Dashboard (/admin)"
                >
                  <i className="fa-solid fa-shield-halved text-cyan-300"></i>
                  <span>Admin Portal</span>
                </a>
                <button
                  type="button"
                  onClick={onToggleServerDrawer}
                  className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold hover:bg-emerald-500/25 transition"
                  title="Open Admin API & Database Inspector"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>API Inspector</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onOpenAuth}
              className="px-1 sm:px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-left transition flex items-center gap-1.5"
              aria-label="Account"
            >
              <i className="fa-regular fa-user text-sm text-cyan-300 sm:hidden"></i>
              <div className="hidden sm:block">
                <div className="text-[10px] text-slate-300 leading-tight max-w-[90px] truncate">
                  {user ? `Hi, ${user.name}` : 'Sign in'}
                </div>
                <div className="text-xs font-bold leading-tight">
                  {user?.role === 'admin' ? 'Admin' : 'Account'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => { if (user) setIsWishlistOpen(true); else onOpenAuth(); }}
              className="relative px-1 sm:px-2.5 py-1.5 rounded-xl hover:bg-white/10 transition"
              aria-label="Wishlist"
              title="View Wishlist"
            >
              <i className="fa-regular fa-heart text-base sm:text-lg text-rose-400"></i>
              <span className="absolute top-0.5 right-0.5 bg-rose-500 text-white text-[10px] font-extrabold px-1.5 rounded-full">
                {wishlistIds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenOrders}
              className="hidden md:block px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-left transition"
            >
              <div className="text-[10px] text-slate-300 leading-tight">Demo</div>
              <div className="text-xs font-bold leading-tight">Orders</div>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1 px-2 sm:gap-1.5 sm:px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 transition"
              aria-label="Shopping Bag"
            >
              <i className="fa-solid fa-bag-shopping text-base sm:text-lg text-cyan-300"></i>
              <span className="bg-orange-500 text-white text-[11px] font-extrabold px-1.5 rounded-full">
                {itemCount}
              </span>
              <span className="hidden sm:inline text-xs font-bold">Bag</span>
            </button>
          </div>

          {/* Search Bar with Live Autocomplete Suggestions */}
          <div ref={searchContainerRef} className="mobile-nav-search relative col-span-2 order-3 w-full min-w-0 lg:col-auto lg:order-2 lg:flex-1">
            <form
              onSubmit={(e) => {
                setShowSuggestions(false);
                onSearchSubmit(e);
              }}
              className="flex h-11 sm:h-10 rounded-xl overflow-hidden bg-white shadow-inner focus-within:ring-2 focus-within:ring-cyan-400"
            >
              <label htmlFor="navCategorySelect" className="sr-only">Department</label>
              <select
                id="navCategorySelect"
                value={selectedCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
                className="hidden sm:block bg-slate-100 text-slate-800 text-xs font-semibold px-3 border-r border-slate-200 outline-none cursor-pointer max-w-[165px]"
              >
                <option value="All">All Departments</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.name}>{dept.name}</option>
                ))}
              </select>
              <label htmlFor="navSearchInput" className="sr-only">Search products</label>
              <input
                id="navSearchInput"
                type="text"
                value={searchQuery}
                onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search products, brands, or collections..."
                className="flex-1 min-w-0 w-0 px-3 text-sm sm:text-sm text-slate-900 outline-none placeholder:text-ellipsis"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setSuggestions([]);
                  }}
                  aria-label="Clear search"
                  className="px-2.5 text-slate-400 hover:text-slate-600 text-sm"
                >
                  ×
                </button>
              )}
              <button type="submit" aria-label="Search" className="btn-primary px-4 font-bold text-sm shrink-0">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden z-50 max-h-96 overflow-y-auto">
                <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Instant Suggestions
                </div>
                {suggestions.map((s, idx) => (
                  <button
                    key={`${s.type}-${s.id || s.value}-${idx}`}
                    type="button"
                    onClick={() => handleSuggestionClick(s)}
                    className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-cyan-50/70 border-b border-slate-50 text-left transition"
                  >
                    {s.type === 'product' ? (
                      <>
                        <img
                          src={s.image || '/nexora-placeholder.svg'}
                          alt=""
                          className="w-9 h-9 rounded-lg object-contain bg-slate-50 p-0.5 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-900 truncate">{s.label}</div>
                          <div className="text-[10px] text-slate-500">
                            {s.brand} • {s.category} • <span className="font-mono">{s.sku}</span>
                          </div>
                        </div>
                        <div className="text-xs font-black text-slate-900 shrink-0">
                          ₹{Number(s.price).toLocaleString('en-IN')}
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 text-xs">
                          <i className={`fa-solid ${s.type === 'department' ? 'fa-layer-group' : 'fa-sparkles'}`}></i>
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-900">{s.label}</div>
                          <div className="text-[10px] text-cyan-700 font-semibold uppercase">
                            {s.type === 'department' ? 'Department' : 'Curated Collection'}
                          </div>
                        </div>
                      </>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-white/10 px-4 py-4 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                className="flex-1 min-w-[130px] px-3 py-2 rounded-xl bg-white/10 text-xs font-bold text-left"
              >
                <i className="fa-regular fa-user mr-1.5 text-cyan-300"></i>
                {user ? user.name : 'Sign In / Register'}
              </button>
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenOrders(); }}
                className="flex-1 min-w-[130px] px-3 py-2 rounded-xl bg-white/10 text-xs font-bold text-left"
              >
                <i className="fa-solid fa-box mr-1.5 text-orange-300"></i>
                Demo Orders
              </button>
              {user?.role === 'admin' && (
                <>
                  <a
                    href="/admin"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        window.history.pushState({}, '', '/admin');
                        window.dispatchEvent(new PopStateEvent('popstate'));
                      }
                    }}
                    className="flex-1 min-w-[130px] px-3 py-2 rounded-xl bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold text-left"
                  >
                    <i className="fa-solid fa-shield-halved mr-1.5 text-cyan-300"></i>
                    Admin Portal
                  </a>
                  <button
                    type="button"
                    onClick={() => { setMobileMenuOpen(false); onOpenSeller(); }}
                    className="flex-1 min-w-[130px] px-3 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 text-xs font-bold text-left"
                  >
                    + Seller Studio
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMobileMenuOpen(false); onToggleServerDrawer(); }}
                    className="flex-1 min-w-[130px] px-3 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold text-left"
                  >
                    API Inspector
                  </button>
                </>
              )}
            </div>

            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                All {departments.length} Departments
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {departments.map(dept => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSelectCategory(dept.name);
                    }}
                    className={`px-2.5 py-2 rounded-xl text-left text-xs font-semibold transition ${
                      selectedCategory === dept.name
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                        : 'bg-white/5 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
