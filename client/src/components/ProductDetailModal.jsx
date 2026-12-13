import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export function ProductDetailModal({
  product: initialProduct,
  onClose,
  onBuyNow,
  onOpenAuth,
  onSelectCollection,
  onOpenProduct,
  isCompared = false,
  onToggleCompare
}) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { isWished, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(initialProduct);
  const [selectedImage, setSelectedImage] = useState(initialProduct?.image || '/nexora-placeholder.svg');
  const [selectedVariant, setSelectedVariant] = useState(initialProduct?.variants?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [revRating, setRevRating] = useState('5');
  const [revComment, setRevComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!initialProduct?.id) return;

    setProduct(initialProduct);
    setSelectedImage(initialProduct.image || '/nexora-placeholder.svg');
    setSelectedVariant(initialProduct.variants?.[0] || 'Standard');
    setQuantity(1);

    api.getProductById(initialProduct.id)
      .then(data => {
        setProduct(data);
        setSelectedImage(data.gallery?.[0] || data.image || '/nexora-placeholder.svg');
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0]);
        }
      })
      .catch(err => console.error('Failed to fetch product details:', err));
  }, [initialProduct?.id]);

  if (!product) return null;

  const price = Number(product.price) || 0;
  const mrp = Number(product.mrp) || 0;
  const off = mrp > price && mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const stock = Number(product.stock) || 0;
  const rating = Number(product.rating) || 0;
  const reviewsCount = Number(product.reviewsCount) || 0;
  const gallery = Array.isArray(product.gallery) && product.gallery.length > 0
    ? product.gallery
    : [product.image || '/nexora-placeholder.svg'];
  const specsEntries = product.specifications && typeof product.specifications === 'object'
    ? Object.entries(product.specifications)
    : [];
  const collections = Array.isArray(product.collections) && product.collections.length > 0
    ? product.collections
    : (product.collection ? [product.collection] : []);
  const wished = isWished(product.id);

  const maxQty = Math.min(25, Math.max(1, stock));

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth?.();
      return;
    }
    if (!revComment.trim()) return;

    setIsSubmitting(true);
    try {
      await api.addReview(product.id, {
        rating: Number(revRating),
        comment: revComment.trim()
      });
      const updated = await api.getProductById(product.id);
      setProduct(updated);
      setRevComment('');
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full px-3 md:px-6 py-6">
      <button
        type="button"
        onClick={onClose}
        className="text-xs text-cyan-700 font-bold hover:underline mb-4 inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl shadow-sm border border-slate-200 transition"
      >
        <i className="fa-solid fa-arrow-left"></i> Back to Catalogue
      </button>

      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-5 space-y-3">
            <div className="bg-slate-50 rounded-2xl p-6 flex items-center justify-center border border-slate-100 h-72 sm:h-96 relative">
              <span className="absolute top-3 left-3 bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                Demo Catalogue Item
              </span>
              <img
                src={selectedImage || '/nexora-placeholder.svg'}
                alt={product.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/nexora-placeholder.svg';
                }}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-16 h-16 rounded-xl border p-1 bg-slate-50 shrink-0 transition ${
                      selectedImage === imgUrl
                        ? 'border-cyan-600 ring-2 ring-cyan-200'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/nexora-placeholder.svg';
                      }}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Center: Info, Descriptions, Variants, Specs */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full">
                {product.category}
              </span>
              <span className="bg-slate-100 text-slate-700 text-xs font-bold px-2.5 py-1 rounded-full">
                Brand: {product.brand}
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black leading-snug text-slate-900">
              {product.title}
            </h1>

            {product.shortDescription && (
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                {product.shortDescription}
              </p>
            )}

            {/* Honest Ratings */}
            <div className="flex items-center gap-2 text-xs border-b border-slate-100 pb-3">
              {reviewsCount > 0 && rating > 0 ? (
                <>
                  <span className="bg-emerald-600 text-white font-bold px-2 py-0.5 rounded flex items-center gap-1">
                    <span>★</span> {rating.toFixed(1)}
                  </span>
                  <span className="text-slate-600 font-medium">
                    Based on {reviewsCount} customer {reviewsCount === 1 ? 'review' : 'reviews'}
                  </span>
                </>
              ) : (
                <span className="text-slate-500">
                  No customer reviews yet · Sample catalogue listing
                </span>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 space-y-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">
                  ₹{price.toLocaleString('en-IN')}
                </span>
                {mrp > price && (
                  <span className="text-xs text-slate-400">
                    Sample MRP: <span className="line-through">₹{mrp.toLocaleString('en-IN')}</span>
                  </span>
                )}
                {off > 0 && (
                  <span className="text-xs font-extrabold text-emerald-600">
                    {off}% sample markdown
                  </span>
                )}
              </div>
              <div className="text-[11px] text-slate-500">
                Illustrative sample price · Try demo coupon <strong className="text-orange-600">NEXORA10</strong> in bag
              </div>
            </div>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <div className="text-xs font-bold mb-1.5 text-slate-800">Available Variants:</div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map(v => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`px-3 py-1.5 text-xs border rounded-xl transition ${
                        selectedVariant === v
                          ? 'border-cyan-600 bg-cyan-50 text-cyan-900 font-bold'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {product.highlights && product.highlights.length > 0 && (
              <div>
                <div className="text-xs font-bold mb-1.5 text-slate-800">Key Highlights:</div>
                <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1">
                  {product.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Similar Collections */}
            {collections.length > 0 && (
              <div>
                <div className="text-xs font-bold mb-1.5 text-slate-800">Featured in Collections:</div>
                <div className="flex flex-wrap gap-1.5">
                  {collections.map(col => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => onSelectCollection?.(col)}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 hover:bg-cyan-600 hover:text-white transition"
                    >
                      {col} →
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Purchase & Quantity Panel */}
          <div className="lg:col-span-3 border border-slate-200 rounded-2xl p-5 h-fit space-y-4 bg-slate-50/60">
            <div className="space-y-1 border-b border-slate-200 pb-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Sample Price Breakdown
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>Unit Price × {quantity}</span>
                <span className="font-bold text-slate-900">₹{(price * quantity).toLocaleString('en-IN')}</span>
              </div>
              {mrp > price && (
                <div className="flex justify-between text-xs text-emerald-700 font-semibold">
                  <span>Sample MRP Savings</span>
                  <span>-₹{((mrp - price) * quantity).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-black text-slate-900 pt-1">
                <span>Subtotal (Demo)</span>
                <span>₹{(price * quantity).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="text-xs font-bold flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full inline-block ${stock > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
              <span className={stock > 0 ? 'text-emerald-700' : 'text-rose-700'}>
                {stock > 0 ? `Demo stock: ${stock} units` : 'Currently out of demo stock'}
              </span>
            </div>

            {/* Quantity Selector */}
            {stock > 0 && (
              <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-3 py-2">
                <span className="text-xs font-bold text-slate-700">Quantity</span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-xs flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="text-xs font-black w-5 text-center">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(q => Math.min(maxQty, q + 1))}
                    className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-xs flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={stock <= 0}
              onClick={() => addToCart(product, selectedVariant, quantity)}
              className="w-full btn-primary py-2.5 rounded-xl text-xs font-bold shadow disabled:opacity-50"
            >
              {stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            <button
              type="button"
              disabled={stock <= 0}
              onClick={() => onBuyNow(product, selectedVariant, quantity)}
              className="w-full btn-cyan py-2.5 rounded-xl text-xs font-bold shadow disabled:opacity-50"
            >
              Buy Now (Demo Checkout)
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (!user) onOpenAuth?.();
                  else toggleWishlist(product.id);
                }}
                className={`py-2 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                  wished
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <i className={`${wished ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
                <span>{wished ? 'Saved' : 'Wishlist'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleCompare?.(product)}
                className={`py-2 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                  isCompared
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-scale-balanced"></i>
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-500 bg-white border border-slate-200 rounded-xl p-2.5 leading-relaxed">
              <i className="fa-solid fa-circle-info text-cyan-600 mr-1"></i>
              Demo catalogue item. Checkout simulates an order record without real payment or shipping.
            </div>
          </div>
        </div>

        {/* Detailed Description & Technical Specifications */}
        {(product.detailedDescription || specsEntries.length > 0) && (
          <div className="pt-6 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="text-base font-black text-slate-900">Product Overview</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.detailedDescription || product.shortDescription}
              </p>
              {product.tags && product.tags.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {specsEntries.length > 0 && (
              <div className="lg:col-span-6">
                <h2 className="text-base font-black text-slate-900 mb-2">Technical Specifications</h2>
                <div className="rounded-xl border border-slate-200 overflow-hidden text-xs">
                  <table className="w-full">
                    <tbody>
                      {specsEntries.map(([key, val]) => (
                        <tr key={key} className="odd:bg-slate-50 border-b border-slate-100 last:border-b-0">
                          <th scope="row" className="text-left font-bold text-slate-600 px-3.5 py-2.5 w-2/5">
                            {key}
                          </th>
                          <td className="text-slate-800 px-3.5 py-2.5">{String(val)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Related Products */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
          <div className="pt-6 border-t border-slate-100">
            <h2 className="text-base font-black text-slate-900 mb-3">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {product.relatedProducts.map(rel => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onOpenProduct?.(rel)}
                  className="rounded-xl border border-slate-100 p-3 text-left hover:border-cyan-300 hover:shadow-sm transition bg-white"
                >
                  <div className="h-28 bg-slate-50 rounded-lg flex items-center justify-center p-2 mb-2">
                    <img
                      src={rel.image || '/nexora-placeholder.svg'}
                      alt={rel.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/nexora-placeholder.svg';
                      }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="text-[10px] font-bold text-cyan-700 truncate">{rel.brand}</div>
                  <div className="text-xs font-bold text-slate-900 line-clamp-2 min-h-[2rem] mt-0.5">
                    {rel.title}
                  </div>
                  <div className="text-sm font-black text-slate-900 mt-1">
                    ₹{Number(rel.price).toLocaleString('en-IN')}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews */}
        <div className="pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h3 className="font-black text-base mb-2">Write a Review</h3>
            {!user ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-2">
                <p className="text-slate-600">Sign in to post a review stored in the database.</p>
                <button
                  type="button"
                  onClick={() => onOpenAuth?.()}
                  className="btn-primary px-4 py-2 rounded-xl font-bold text-xs"
                >
                  Sign In to Review
                </button>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-2.5 text-xs">
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(e.target.value)}
                  className="w-full border rounded-xl px-3 py-2 bg-slate-50 outline-none"
                >
                  <option value="5">★★★★★ (5 Stars)</option>
                  <option value="4">★★★★☆ (4 Stars)</option>
                  <option value="3">★★★☆☆ (3 Stars)</option>
                  <option value="2">★★☆☆☆ (2 Stars)</option>
                  <option value="1">★☆☆☆☆ (1 Star)</option>
                </select>
                <textarea
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  required
                  rows={3}
                  placeholder="Share your experience..."
                  className="w-full border rounded-xl p-3 outline-none focus:ring-1 focus:ring-cyan-500"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary px-5 py-2 rounded-xl font-bold disabled:opacity-50"
                >
                  {isSubmitting ? 'Posting...' : 'Post Review'}
                </button>
              </form>
            )}
          </div>

          <div className="md:col-span-8">
            <h3 className="font-black text-base mb-3">
              Customer Reviews ({product.reviews?.length || 0})
            </h3>
            <div className="space-y-3">
              {!product.reviews || product.reviews.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No written reviews yet. Signed-in shoppers can submit the first review.
                </p>
              ) : (
                product.reviews.map(r => (
                  <div key={r.id} className="border border-slate-100 rounded-xl p-3.5 bg-slate-50/50 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>{r.user}</span>
                      <span className="text-slate-400 font-normal">{r.date}</span>
                    </div>
                    <div className="text-amber-500 font-bold my-1">
                      {'★'.repeat(r.rating)}{'☆'.repeat(Math.max(0, 5 - r.rating))}
                    </div>
                    <p className="text-slate-700">{r.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
