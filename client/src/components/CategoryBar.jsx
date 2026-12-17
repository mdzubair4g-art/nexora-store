import React from 'react';
import { useAuth } from '../context/AuthContext';
import { DEPARTMENTS } from '../config/taxonomy';

export function CategoryBar({
  departments = DEPARTMENTS,
  selectedCategory,
  onSelectCategory,
  onSelectFlashDeals,
  onOpenSeller,
  onBrowseCollections
}) {
  const { user } = useAuth();

  return (
    <nav
      aria-label="Departments"
      className="mobile-category-nav sub-bar text-slate-200 text-xs px-3 md:px-6 py-2 flex items-center gap-3 md:gap-4 overflow-x-auto no-scrollbar border-t border-white/5"
    >
      <button
        type="button"
        onClick={() => onSelectCategory('All')}
        className={`font-bold hover:text-cyan-300 whitespace-nowrap transition shrink-0 ${
          selectedCategory === 'All' ? 'text-cyan-300' : 'text-white'
        }`}
      >
        <i className="fa-solid fa-table-cells-large mr-1.5" aria-hidden="true"></i>
        <span className="hidden min-[420px]:inline">All Departments</span><span className="min-[420px]:hidden">Departments</span>
      </button>

      <button
        type="button"
        onClick={onBrowseCollections}
        className="text-cyan-300 font-bold hover:underline whitespace-nowrap transition shrink-0"
      >
        <i className="fa-solid fa-sparkles mr-1" aria-hidden="true"></i>
        <span className="hidden min-[420px]:inline">16 Collections</span><span className="min-[420px]:hidden">Collections</span>
      </button>

      <button
        type="button"
        onClick={onSelectFlashDeals}
        className="text-amber-300 font-bold hover:underline whitespace-nowrap transition shrink-0"
      >
        <i className="fa-solid fa-tag mr-1" aria-hidden="true"></i>
        <span className="hidden min-[420px]:inline">Sample Offers</span><span className="min-[420px]:hidden">Offers</span>
      </button>

      {departments.map(dept => (
        <button
          type="button"
          key={dept.id}
          onClick={() => onSelectCategory(dept.name)}
          className={`hidden xl:block hover:text-cyan-300 whitespace-nowrap transition shrink-0 ${
            selectedCategory === dept.name ? 'text-cyan-300 font-bold underline underline-offset-4' : 'text-slate-200'
          }`}
        >
          {dept.name}
        </button>
      ))}

      {user?.role === 'admin' && (
        <button
          type="button"
          onClick={onOpenSeller}
          className="ml-auto bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-3 py-0.5 rounded-full font-bold hover:bg-cyan-500/30 whitespace-nowrap transition shrink-0"
        >
          + Seller Studio
        </button>
      )}
    </nav>
  );
}
