import React, { useState } from 'react';
import { DEPARTMENTS, CURATED_COLLECTIONS } from '../config/taxonomy';

export function Footer({
  departments = DEPARTMENTS,
  collections = CURATED_COLLECTIONS,
  onSelectCategory,
  onSelectCollection
}) {
  const [policyModal, setPolicyModal] = useState(null);

  const policies = {
    demo: {
      title: 'Sample Data & Demo Checkout Disclosure',
      body: 'NEXORA.in is a full-stack e-commerce portfolio demonstration. All product listings, sample MRPs, stock counts, and simulated order records are illustrative sample data. Checkout supports demo UPI, card, and COD flows only—no real payment provider is charged and no physical courier dispatch takes place.'
    },
    privacy: {
      title: 'Demo Privacy Notice',
      body: 'Account registration hashes passwords with bcrypt and authenticates API sessions using JWT bearer tokens. Browser localStorage stores cart, comparison items, and recently viewed history on your current device. Do not enter real credit card numbers or sensitive personal information.'
    },
    shipping: {
      title: 'PIN Code Lookup Disclosure',
      body: 'The PIN code lookup identifies Indian postal areas using a built-in metro directory and public India Post data. It is provided for address-form demonstration only and does not verify courier serviceability, Cash on Delivery availability, shipping fees, or guaranteed delivery dates.'
    }
  };

  return (
    <footer className="mt-auto">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs py-3 font-bold tracking-wide transition"
      >
        Back to Top ↑
      </button>

      <div className="nav-glass text-slate-300 text-xs border-t border-indigo-900/50">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="text-xl font-black text-white tracking-wider">
              NEXORA<span className="text-cyan-400">.in</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Modern multi-category Indian marketplace demonstration built with React 18, Vite, Tailwind CSS, Express REST API, and PostgreSQL / SQLite.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-[11px] text-amber-300">
              <i className="fa-solid fa-circle-info"></i>
              <span>Portfolio Demo · No Real Transactions</span>
            </div>
          </div>

          {/* Departments Column */}
          <div>
            <h3 className="text-white font-black uppercase tracking-wider text-[11px] mb-3">
              Departments ({departments.length})
            </h3>
            <ul className="grid grid-cols-1 gap-1.5">
              {departments.map(d => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(d.name)}
                    className="text-slate-400 hover:text-cyan-300 transition text-left"
                  >
                    {d.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections Column */}
          <div>
            <h3 className="text-white font-black uppercase tracking-wider text-[11px] mb-3">
              Featured Collections ({collections.length})
            </h3>
            <ul className="grid grid-cols-1 gap-1.5">
              {collections.slice(0, 10).map(c => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCollection(c.name)}
                    className="text-slate-400 hover:text-cyan-300 transition text-left"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Developer Column */}
          <div className="space-y-3">
            <h3 className="text-white font-black uppercase tracking-wider text-[11px]">
              Policies & Transparency
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal(policies.demo)}
                  className="text-slate-400 hover:text-cyan-300 transition text-left"
                >
                  Sample Catalogue & Demo Checkout Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal(policies.privacy)}
                  className="text-slate-400 hover:text-cyan-300 transition text-left"
                >
                  Demo Privacy & Data Notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal(policies.shipping)}
                  className="text-slate-400 hover:text-cyan-300 transition text-left"
                >
                  Postal PIN Lookup Disclaimer
                </button>
              </li>
              <li>
                <a
                  href="/api-docs"
                  className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                >
                  <i className="fa-solid fa-code"></i> REST API Explorer
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-slate-400 hover:text-cyan-300 transition inline-flex items-center gap-1"
                >
                  <i className="fa-solid fa-sitemap"></i> XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} NEXORA.in Portfolio Marketplace • Sample products & simulated checkout demonstration only.
        </div>
      </div>

      {/* Policy Info Modal */}
      {policyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              aria-label="Close policy notice"
              className="absolute top-3 right-4 text-xl text-slate-400 hover:text-slate-700"
            >
              ×
            </button>
            <h3 className="text-base font-black text-slate-900 mb-2">{policyModal.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{policyModal.body}</p>
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-slate-700"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
