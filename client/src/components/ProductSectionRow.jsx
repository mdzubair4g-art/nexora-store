import React from 'react';
import { ProductCard } from './ProductCard';

export function ProductSectionRow({
  id,
  badge,
  badgeColor = 'bg-cyan-50 text-cyan-700',
  title,
  subtitle,
  products = [],
  onOpenProductDetail,
  onOpenAuth,
  compareProducts = [],
  onToggleCompare,
  onViewAll
}) {
  if (!products.length) return null;

  const displayed = products.slice(0, 4);

  return (
    <section className="max-w-[1440px] mx-auto px-3 md:px-6 pt-6" aria-labelledby={id}>
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            {badge && (
              <span className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${badgeColor}`}>
                {badge}
              </span>
            )}
            <h2 id={id} className="text-lg sm:text-xl font-black text-slate-900 mt-1">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>

          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="text-xs font-bold text-cyan-700 hover:underline shrink-0"
            >
              See All →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {displayed.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetail={onOpenProductDetail}
              onOpenAuth={onOpenAuth}
              isCompared={compareProducts.some(item => Number(item.id) === Number(product.id))}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
