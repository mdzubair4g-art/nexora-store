import React from 'react';
import { DEPARTMENTS } from '../config/taxonomy';

export function DepartmentGrid({
  departments = DEPARTMENTS,
  selectedCategory,
  onSelectCategory,
  onResetCategory
}) {
  return (
    <section className="max-w-[1440px] mx-auto px-3 md:px-6 pt-5" aria-labelledby="departmentsHeading">
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 id="departmentsHeading" className="text-sm sm:text-base font-black text-slate-900 uppercase tracking-wide">
              Shop by Department ({departments.length} Departments)
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Browse sample products organized across {departments.length} Indian marketplace categories
            </p>
          </div>
          <button
            onClick={onResetCategory}
            type="button"
            className="text-xs font-bold text-cyan-700 hover:underline transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
          >
            View All Departments →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-2.5">
          {departments.map(dept => {
            const active = selectedCategory === dept.name;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => onSelectCategory(dept.name)}
                aria-label={`Browse ${dept.name}`}
                aria-pressed={active}
                className={`group p-3 rounded-xl border text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                  active
                    ? 'bg-cyan-50 border-cyan-400 shadow-sm'
                    : `bg-slate-50 ${dept.hover} border-slate-100`
                }`}
              >
                <div className={`w-10 h-10 mx-auto rounded-xl ${dept.bg} ${dept.text} flex items-center justify-center text-base transition group-hover:scale-110`}>
                  <i className={`fa-solid ${dept.icon}`} aria-hidden="true"></i>
                </div>
                <div className="text-[11px] font-bold mt-2 text-slate-800 group-hover:text-indigo-900 line-clamp-2 leading-tight min-h-[28px] flex items-center justify-center">
                  {dept.name}
                </div>
                {dept.productCount !== undefined && (
                  <div className="text-[10px] text-slate-400 mt-0.5 font-medium">
                    {dept.productCount} items
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
