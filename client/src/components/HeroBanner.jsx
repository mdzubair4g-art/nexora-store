import React, { useState, useEffect } from 'react';

const HERO_SLIDES = [
  {
    badge: 'Multi-Category Demo Marketplace',
    title: 'Discover 100+ Sample Products Across 11 Departments',
    subtitle: 'Browse Mobiles, Laptops, Audio, Fashion, Home, Beauty, Fitness, Gaming, Books, Travel & Kids — backed by a real REST API.',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80',
    bg: 'from-[#0f172a] via-[#1e1b4b] to-[#0e7490]',
    ctaPrimary: 'Browse 16 Collections',
    ctaAction: 'collections'
  },
  {
    badge: 'Laptop & Creator Setup',
    title: 'Upgrade Your Workspace, Studio & Everyday Carry',
    subtitle: 'Compare specs side-by-side, inspect multi-image galleries, and explore curated collections built for creators and students.',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=80',
    bg: 'from-[#0f172a] via-[#0f3460] to-[#0284c7]',
    ctaPrimary: 'Shop Creator Setup',
    ctaAction: 'creator'
  },
  {
    badge: 'Gaming, Fitness & Lifestyle',
    title: 'Curated Picks for Play, Travel & Home Living',
    subtitle: 'Try interactive wishlist saving, coupon validation (NEXORA10), and a clearly labelled simulated checkout flow.',
    img: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80',
    bg: 'from-[#111827] via-[#311042] to-[#be185d]',
    ctaPrimary: 'View Sample Offers',
    ctaAction: 'offers'
  }
];

export function HeroBanner({
  onShopFlashDeals,
  onExploreCatalog,
  onBrowseCollections,
  onSelectCollection
}) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[slideIndex];

  const handlePrimaryCta = () => {
    if (slide.ctaAction === 'collections') onBrowseCollections?.();
    else if (slide.ctaAction === 'creator') onSelectCollection?.('Laptop & Creator Setup');
    else onShopFlashDeals?.();
  };

  return (
    <section className="mobile-hero-section max-w-[1440px] mx-auto px-3 md:px-6 pt-3 sm:pt-4">
      <div className="mobile-hero-frame relative rounded-2xl overflow-hidden shadow-md border border-slate-200/40">
        <div
          className={`mobile-hero-content min-h-[260px] md:min-h-[330px] bg-gradient-to-r ${slide.bg} text-white px-4 py-8 sm:p-8 md:p-12 pb-11 sm:pb-12 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 transition-all duration-700`}
        >
          <div className="mobile-hero-copy w-full max-w-xl min-w-0 space-y-3 text-center md:text-left">
            <span className="mobile-hero-badge inline-block bg-cyan-400 text-slate-950 text-[10px] sm:text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {slide.badge}
            </span>
            <h1 className="mobile-hero-title text-lg min-[420px]:text-xl sm:text-2xl lg:text-4xl font-black leading-tight">
              {slide.title}
            </h1>
            <p className="mobile-hero-subtitle text-xs sm:text-sm text-slate-200 leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="mobile-hero-actions pt-1 flex w-full flex-col min-[480px]:w-auto min-[480px]:flex-row flex-wrap justify-center md:justify-start gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="mobile-hero-cta btn-primary w-full min-[480px]:w-auto px-5 py-2.5 rounded-xl font-bold text-xs shadow"
              >
                {slide.ctaPrimary}
              </button>
              <button
                type="button"
                onClick={onExploreCatalog}
                className="mobile-hero-cta w-full min-[480px]:w-auto bg-white/15 hover:bg-white/25 border border-white/20 px-5 py-2.5 rounded-xl font-bold text-xs transition"
              >
                Explore Full Catalogue
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center shrink-0">
            <img
              src={slide.img}
              alt={slide.title}
              className="w-64 lg:w-72 h-52 lg:h-56 object-cover rounded-2xl shadow-2xl border-2 border-white/20"
            />
          </div>
        </div>

        {/* Slide Arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setSlideIndex(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          className="hidden lg:flex absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-slate-950/45 hover:bg-slate-950/75 text-white w-8 h-8 sm:w-9 sm:h-9 rounded-full items-center justify-center transition"
        >
          <i className="fa-solid fa-chevron-left text-xs"></i>
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setSlideIndex(prev => (prev + 1) % HERO_SLIDES.length)}
          className="hidden lg:flex absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-slate-950/45 hover:bg-slate-950/75 text-white w-8 h-8 sm:w-9 sm:h-9 rounded-full items-center justify-center transition"
        >
          <i className="fa-solid fa-chevron-right text-xs"></i>
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.badge}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === slideIndex ? 'w-6 bg-cyan-400' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
