import React from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

export function ProductCard({
  product,
  onOpenDetail,
  onOpenAuth,
  isCompared = false,
  onToggleCompare
}) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { isWished, toggleWishlist } = useWishlist();

  const price = Number(product.price) || 0;
  const mrp = Number(product.mrp) || 0;
  const off = mrp > price && mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const wished = isWished(product.id);
  const rating = Number(product.rating) || 0;
  const reviewsCount = Number(product.reviewsCount) || 0;
  const variants = Array.isArray(product.variants) && product.variants.length > 0 ? product.variants : ['Standard'];
  const stock = Number(product.stock) || 0;

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-2.5 sm:p-4 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-lg">
      {/* Wishlist Button */}
      <button
        type="button"
        onClick={() => {
          if (!user) {
            onOpenAuth?.();
            return;
          }
          toggleWishlist(product.id);
        }}
        aria-label={wished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        aria-pressed={wished}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
      >
        <i className={`${wished ? 'fa-solid text-rose-500' : 'fa-regular text-slate-400'} fa-heart text-sm`} aria-hidden="true"></i>
      </button>

      {/* Main clickable preview */}
      <div className="flex-1 flex flex-col">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="w-full cursor-pointer text-left focus-visible:rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
          aria-label={`View details for ${product.title}`}
        >
          {/* Consistent Image Box */}
          <div className="relative mb-3 flex h-40 min-[360px]:h-32 sm:h-48 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
            <div className="absolute left-2 top-2 z-10 flex flex-wrap gap-1">
              {product.flashDeal && (
                <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                  Sample Offer
                </span>
              )}
              {product.isNewArrival && !product.flashDeal && (
                <span className="rounded-full bg-cyan-600 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                  New
                </span>
              )}
            </div>
            <img
              src={product.image || '/nexora-placeholder.svg'}
              alt={product.title || 'NEXORA sample product'}
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = '/nexora-placeholder.svg';
              }}
              className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="truncate font-bold text-cyan-700">{product.brand}</span>
            <span className="max-w-[85px] min-[420px]:max-w-[110px] sm:max-w-[130px] truncate text-slate-400">{product.category}</span>
          </div>

          <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-[13px] sm:text-sm font-bold text-slate-900 group-hover:text-indigo-700 leading-snug">
            {product.title}
          </h3>

          {/* Variant & Sample Metadata */}
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700 truncate max-w-[160px]">
              {variants.length > 1 ? `${variants.length} variants` : variants[0]}
            </span>
            <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 font-semibold text-indigo-700">
              Demo Listing
            </span>
          </div>

          {/* Honest Rating Display */}
          <div className="mt-1.5 flex items-center gap-1.5 text-xs min-h-[20px]">
            {reviewsCount > 0 && rating > 0 ? (
              <>
                <span className="flex items-center gap-1 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                  <span aria-hidden="true">★</span> {rating.toFixed(1)}
                </span>
                <span className="text-[11px] text-slate-500">
                  ({reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'})
                </span>
              </>
            ) : (
              <span className="text-[11px] text-slate-400">No reviews yet</span>
            )}
          </div>

          {/* Sample Price & Sample MRP */}
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-base sm:text-lg font-black text-slate-900">
              ₹{price.toLocaleString('en-IN')}
            </span>
            {mrp > price && (
              <span className="text-[11px] text-slate-400">
                Sample MRP <span className="line-through">₹{mrp.toLocaleString('en-IN')}</span>
              </span>
            )}
            {off > 0 && (
              <span className="text-[11px] font-extrabold text-emerald-600">{off}% off</span>
            )}
          </div>
        </button>
      </div>

      {/* Action Buttons */}
      <div className="mt-3.5 space-y-2">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={stock <= 0}
            className="btn-primary min-w-0 flex-1 rounded-xl py-2 px-1.5 text-[11px] sm:px-2.5 sm:text-xs whitespace-nowrap font-bold shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {stock <= 0 ? 'Out of stock' : 'Add to Cart'}
          </button>
          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-[10px] sm:px-2.5 sm:text-[11px] whitespace-nowrap font-bold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition shrink-0"
          >
            Details
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleCompare?.(product)}
          aria-pressed={isCompared}
          aria-label={`${isCompared ? 'Remove' : 'Add'} ${product.title} ${isCompared ? 'from' : 'to'} comparison`}
          className={`w-full flex items-center justify-center gap-1.5 rounded-xl border py-1.5 text-[11px] font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
            isCompared
              ? 'border-cyan-600 bg-cyan-50 text-cyan-800'
              : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-400 hover:text-cyan-700'
          }`}
        >
          <i className="fa-solid fa-scale-balanced" aria-hidden="true"></i>
          <span>{isCompared ? 'Added to Compare' : 'Compare'}</span>
        </button>
      </div>
    </article>
  );
}
