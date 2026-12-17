import React, { useState } from 'react';
import { CURATED_COLLECTIONS } from '../config/taxonomy';

export function CuratedCollections({
  collections = CURATED_COLLECTIONS,
  selectedCollection,
  onSelectCollection
}) {
  const [showAll, setShowAll] = useState(false);

  const visibleCollections = showAll ? collections : collections.slice(0, 8);

  return (
    <section
      id="collectionsAnchor"
      className="max-w-[1440px] mx-auto px-3 md:px-6 pt-6"
      aria-labelledby="collectionsHeading"
    >
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-2.5 py-0.5 rounded-full">
              Curated Lifestyle Edits
            </span>
            <h2 id="collectionsHeading" className="text-lg sm:text-xl font-black text-slate-900 mt-1">
              Explore {collections.length} Curated Collections
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Multi-category themed collections connecting complementary sample products across departments.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll(prev => !prev)}
            className="btn-cyan px-4 py-2 rounded-xl text-xs font-bold shadow-sm shrink-0"
          >
            {showAll ? 'Show Top 8 Collections' : `View All ${collections.length} Collections`}
          </button>
        </div>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {visibleCollections.map(col => {
            const active = selectedCollection === col.name;
            return (
              <article
                key={col.id}
                className={`rounded-2xl overflow-hidden border flex flex-col justify-between transition group ${
                  active
                    ? 'border-cyan-500 ring-2 ring-cyan-200 bg-cyan-50/20 shadow-md'
                    : 'border-slate-100 bg-white hover:shadow-md hover:border-cyan-200'
                }`}
              >
                {/* Collection Banner */}
                <div>
                  <div className={`relative h-36 bg-gradient-to-r ${col.gradient} overflow-hidden`}>
                    <img
                      src={col.image || '/nexora-placeholder.svg'}
                      alt={col.name}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/nexora-placeholder.svg';
                      }}
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <span className={`absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm ${col.tagColor}`}>
                      {col.tag}
                    </span>
                    <span className="absolute top-3 right-3 bg-slate-950/75 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/15">
                      {col.productCount !== undefined ? `${col.productCount} items` : 'Sample edit'}
                    </span>
                    <h3 className="absolute bottom-2.5 left-3 right-3 font-black text-white text-base leading-snug drop-shadow">
                      {col.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 p-3.5 pb-2 line-clamp-2">
                    {col.description}
                  </p>
                </div>

                <div className="px-3.5 pb-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(col.name)}
                    className="w-full py-2 px-3 rounded-xl text-xs font-bold border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition flex items-center justify-center gap-1.5"
                  >
                    <span>View Collection</span>
                    <i className="fa-solid fa-arrow-right text-[10px]"></i>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
