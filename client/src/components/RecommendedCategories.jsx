import React from 'react';
import { DEPARTMENTS } from '../config/taxonomy';

export function RecommendedCategories({
  departments = DEPARTMENTS,
  onSelectCategory,
  onSelectCollection
}) {
  const recommendedDepts = departments.slice(0, 6);
  const quickCollections = [
    'Laptop & Creator Setup',
    'Streetwear & Sneakers',
    'Kitchen Essentials',
    'Travel Essentials',
    'Beauty & Self-Care',
    'Everyday Carry'
  ];

  return (
    <section className="max-w-[1440px] mx-auto px-3 md:px-6 pt-6" aria-labelledby="recommendedCatsHeading">
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <h2 id="recommendedCatsHeading" className="text-sm font-black uppercase tracking-wider text-slate-900">
            Recommended Departments
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-3">
            Jump straight into popular marketplace categories
          </p>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
            {recommendedDepts.map(dept => (
              <button
                key={dept.id}
                type="button"
                onClick={() => onSelectCategory(dept.name)}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-cyan-50/50 hover:border-cyan-200 text-left transition"
              >
                <span className={`w-9 h-9 rounded-xl ${dept.bg} ${dept.text} flex items-center justify-center shrink-0 text-sm`}>
                  <i className={`fa-solid ${dept.icon}`} aria-hidden="true"></i>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-slate-900 truncate">{dept.name}</span>
                  <span className="block text-[10px] text-slate-500 truncate">{dept.description}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
            Popular Lifestyle Shortcuts
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-3">
            Cross-department collections curated for everyday scenarios
          </p>
          <div className="flex flex-wrap gap-2">
            {quickCollections.map(name => (
              <button
                key={name}
                type="button"
                onClick={() => onSelectCollection(name)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs font-bold text-slate-700 transition flex items-center gap-1.5"
              >
                <i className="fa-solid fa-sparkles text-cyan-600 text-[10px]"></i>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-950 p-4 text-white flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-black text-cyan-300">Sample Coupon Codes</div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Try <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-amber-300">NEXORA10</code>,{' '}
                <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-amber-300">WELCOME20</code>, or{' '}
                <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-amber-300">FESTIVE500</code> in your bag.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
