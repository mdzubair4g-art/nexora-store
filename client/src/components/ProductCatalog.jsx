import React from 'react';
import { ProductCard } from './ProductCard';
import { DEPARTMENTS, CURATED_COLLECTIONS } from '../config/taxonomy';

function ProductSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 animate-pulse" aria-hidden="true">
      <div className="h-44 rounded-xl bg-slate-100 mb-4" />
      <div className="h-3 w-1/3 rounded bg-slate-100 mb-3" />
      <div className="h-4 w-4/5 rounded bg-slate-100 mb-2" />
      <div className="h-4 w-2/3 rounded bg-slate-100 mb-5" />
      <div className="h-9 rounded-xl bg-slate-100" />
    </div>
  );
}

export function ProductCatalog({
  catalogTitle,
  products = [],
  totalProducts = 0,
  hasMore = false,
  loadingMore = false,
  onLoadMore,
  loading = false,
  error = '',
  onRetry,
  onClearFilters,
  onOpenAuth,
  departments = DEPARTMENTS,
  collections = CURATED_COLLECTIONS,
  brands = [],
  selectedCategory,
  onChangeCategory,
  selectedCollection,
  onChangeCollection,
  selectedBrand,
  onChangeBrand,
  priceFilter,
  onChangePriceFilter,
  minPrice,
  maxPrice,
  onChangeMinPrice,
  onChangeMaxPrice,
  variantFilter,
  onChangeVariantFilter,
  inStockOnly,
  onChangeInStockOnly,
  sortSelect,
  onChangeSort,
  onOpenProductDetail,
  compareProducts = [],
  onToggleCompare
}) {
  const hasActiveFilters =
    selectedCategory !== 'All' ||
    Boolean(selectedCollection) ||
    (selectedBrand && selectedBrand !== 'All') ||
    priceFilter !== 'all' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    variantFilter.trim() !== '' ||
    inStockOnly ||
    sortSelect !== 'featured';

  return (
    <main id="catalogAnchor" className="max-w-[1440px] mx-auto px-3 md:px-6 py-6" aria-labelledby="catalogHeading">
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100">
        {/* Header & Primary Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
          <div>
            <h2 id="catalogHeading" className="text-lg sm:text-xl font-black text-slate-900">
              {catalogTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5" aria-live="polite">
              {loading
                ? 'Updating sample catalogue…'
                : `Showing ${products.length} of ${totalProducts} sample products`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition"
              >
                Clear All Filters
              </button>
            )}

            <label className="sr-only" htmlFor="sortProducts">Sort products</label>
            <select
              id="sortProducts"
              value={sortSelect}
              onChange={(e) => onChangeSort(e.target.value)}
              className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold bg-slate-50 outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <option value="featured">Sort: Featured First</option>
              <option value="newest">Sort: Newest First</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Best Rated (Reviewed Only)</option>
            </select>
          </div>
        </div>

        {/* Advanced Multi-Filter Bar */}
        <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-3.5 mb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
          {/* Department Filter */}
          <div>
            <label htmlFor="catFilter" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Department
            </label>
            <select
              id="catFilter"
              value={selectedCategory}
              onChange={(e) => onChangeCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 font-semibold outline-none focus:border-cyan-500"
            >
              <option value="All">All 11 Departments</option>
              {departments.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>

          {/* Collection Filter */}
          <div>
            <label htmlFor="colFilter" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Curated Collection
            </label>
            <select
              id="colFilter"
              value={selectedCollection || ''}
              onChange={(e) => onChangeCollection(e.target.value || null)}
              className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 font-semibold outline-none focus:border-cyan-500"
            >
              <option value="">All 16 Collections</option>
              {collections.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div>
            <label htmlFor="brandFilter" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Brand
            </label>
            <select
              id="brandFilter"
              value={selectedBrand}
              onChange={(e) => onChangeBrand(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 font-semibold outline-none focus:border-cyan-500"
            >
              <option value="All">All Brands</option>
              {brands.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Price Preset + Min/Max */}
          <div>
            <label htmlFor="priceFilter" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Price Bracket
            </label>
            <select
              id="priceFilter"
              value={priceFilter}
              onChange={(e) => onChangePriceFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 font-semibold outline-none focus:border-cyan-500"
            >
              <option value="all">All Prices</option>
              <option value="under2000">Under ₹2,000</option>
              <option value="2000to10000">₹2,000 – ₹10,000</option>
              <option value="above10000">Above ₹10,000</option>
            </select>
          </div>

          {/* Custom Min / Max Price */}
          <div>
            <span className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Min – Max (₹)
            </span>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min="0"
                aria-label="Minimum price in rupees"
                value={minPrice}
                onChange={(e) => onChangeMinPrice(e.target.value)}
                placeholder="Min"
                className="w-1/2 rounded-xl border border-slate-200 bg-white px-2 py-2 outline-none focus:border-cyan-500"
              />
              <input
                type="number"
                min="0"
                aria-label="Maximum price in rupees"
                value={maxPrice}
                onChange={(e) => onChangeMaxPrice(e.target.value)}
                placeholder="Max"
                className="w-1/2 rounded-xl border border-slate-200 bg-white px-2 py-2 outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Variant Search & Availability Toggle */}
          <div className="flex flex-col justify-between gap-1.5">
            <div>
              <label htmlFor="variantFilter" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                Variant Keyword
              </label>
              <input
                id="variantFilter"
                type="text"
                value={variantFilter}
                onChange={(e) => onChangeVariantFilter(e.target.value)}
                placeholder="e.g. 256GB, UK 9, Black"
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:border-cyan-500"
              />
            </div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer pt-0.5">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => onChangeInStockOnly(e.target.checked)}
                className="accent-cyan-600 rounded"
              />
              <span>Available sample stock only</span>
            </label>
          </div>
        </div>

        {/* Results Area */}
        {error ? (
          <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-8 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-rose-600">
              <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
            </div>
            <h3 className="font-bold text-slate-900">Catalogue unavailable</h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-700"
            >
              Try again
            </button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5" aria-label="Loading products">
            {Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            <i className="fa-solid fa-box-open text-4xl text-slate-300 block mb-3" aria-hidden="true"></i>
            <h3 className="font-bold text-slate-800 text-base">No matching sample products found</h3>
            <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
              Try clearing active price, variant, or brand filters, or search by another keyword or SKU.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-700"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {products.map(product => (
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

            {hasMore && onLoadMore && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={onLoadMore}
                  disabled={loadingMore}
                  className="btn-cyan px-6 py-2.5 rounded-xl text-xs font-bold shadow disabled:opacity-50"
                >
                  {loadingMore ? 'Loading more products...' : `Load More Products (${totalProducts - products.length} remaining)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
