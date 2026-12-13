import React, { useState } from 'react';
import { api } from '../services/api';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await api.subscribeNewsletter(email.trim());
      setStatus({ type: 'success', message: res.message });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not subscribe.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-3 md:px-6 pb-8 pt-2" aria-labelledby="newsletterHeading">
      <div className="rounded-2xl nav-glass text-white p-6 sm:p-8 shadow-md border border-indigo-900/50 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="max-w-xl text-center lg:text-left">
          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-2.5 py-0.5 rounded-full">
            Portfolio Demo Updates
          </span>
          <h2 id="newsletterHeading" className="text-lg sm:text-xl font-black mt-2">
            Stay Updated on New Sample Collections
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Test our newsletter endpoint integration. Submissions are recorded in the database for demonstration only — no marketing emails are sent.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="newsletterEmail" className="sr-only">Email address</label>
            <input
              id="newsletterEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email for demo signup..."
              className="flex-1 rounded-xl px-4 py-2.5 text-sm text-slate-900 bg-white outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-5 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Subscribe (Demo)'}
            </button>
          </div>
          {status.message && (
            <p className={`text-xs font-semibold ${status.type === 'success' ? 'text-emerald-300' : 'text-rose-300'}`}>
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
