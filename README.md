# NEXORA.in — Multi-Category Marketplace Portfolio Project

**Live Storefront:** https://nexora-store-zeta.vercel.app/  
**Admin Management Dashboard:** https://nexora-store-zeta.vercel.app/admin (Admin Auth Required)  
**Interactive API Explorer:** https://nexora-store-zeta.vercel.app/api-docs  
**Live Health & DB Status:** https://nexora-store-zeta.vercel.app/api/health  
**GitHub Repository:** https://github.com/mdzubair4g-art/nexora-store

NEXORA.in is a modern full-stack e-commerce marketplace demonstration built with **React 18, Vite, Tailwind CSS, Node.js, Express REST API, PostgreSQL (`DATABASE_URL`) for persistent cloud deployments, and native SQLite (`node:sqlite`) for local zero-config development**.

> **Sample data & demo notice:** Product listings (105 sample products), sample MRPs, demo stock counts, and simulated checkout records are illustrative portfolio data—not verified supplier inventory. Ratings are displayed only when genuine customer reviews exist in the database. UPI/card checkout simulates a gateway response only; no real payment provider is contacted and no money is charged. Postal PIN lookup identifies a postal area only and does not verify courier serviceability, shipping fees, or delivery dates.

---

## Architecture

```text
Browser → React 18 + Vite + Tailwind CSS → /api → Node.js + Express → PostgreSQL (DATABASE_URL) / Local SQLite
```

- **Centralized Taxonomy (`shared/taxonomy.json`):** Single source of truth consumed by both backend validation and frontend navigation/filters for all **11 departments** and **16 curated collections**.
- **Dual-Mode Database Engine (`server/db.js` + `server/migrations.js`):**
  - Uses **PostgreSQL (`pg.Pool`)** automatically when `DATABASE_URL` (or `POSTGRES_URL`) is configured (e.g., Neon Postgres on Vercel), providing persistent accounts, orders, wishlists, reviews, and inventory across cold starts.
  - Falls back to **Node.js native SQLite (`node:sqlite` `DatabaseSync`)** for local development with zero external setup.
  - Safe, non-destructive migrations (`schema_migrations` table) and **idempotent SKU-based seeding (`server/seed.js`)** that upserts catalog metadata and collection links without wiping customer accounts, orders, wishlists, reviews, or admin stock/price edits.

---

## Departments (11)

1. **Mobiles & Tablets**
2. **Computers & Accessories**
3. **Audio & Wearables**
4. **Fashion & Footwear**
5. **Home & Kitchen**
6. **Beauty & Personal Care**
7. **Fitness & Sports**
8. **Gaming & Consoles**
9. **Books & Stationery**
10. **Travel & Lifestyle**
11. **Kids & Family**

---

## Curated Collections (16)

Every product can belong to multiple relevant collections via the relational `product_collections` table:

1. **Mobile Essentials**
2. **Laptop & Creator Setup**
3. **Audio & Wearables**
4. **Gaming Zone**
5. **Men's Everyday Style**
6. **Women's Style**
7. **Streetwear & Sneakers**
8. **Smart Home Upgrades**
9. **Kitchen Essentials**
10. **Beauty & Self-Care**
11. **Fitness & Outdoors**
12. **Study & Desk Essentials**
13. **Travel Essentials**
14. **Home Décor & Living**
15. **Kids & Family**
16. **Everyday Carry**

---

## Key Features

- **Modern Storefront:** Announcement bar, responsive navigation with mega-menu & live autocomplete search suggestions, hero carousel, 11-department grid, 16-collection showcase with live product counts, Trending Products, New Arrivals, Featured Products, Special Sample Offers, Recommended Categories, Recently Viewed, Newsletter demo signup, and multi-column footer.
- **Advanced Search & Filtering:** Search across product name, brand, SKU, department, collection, tags, and description; filter by department, collection, brand, price bracket or min/max INR, variant keyword, and available sample stock; sort by featured, newest, price low-to-high, price high-to-low, or reviewed rating; Load More pagination (16 per page) and URL query state sync.
- **Rich Product Details:** Multi-image gallery, unique SKU, technical specifications table, variants selector, quantity selector, sample price breakdown, related products, similar collections, and authenticated customer reviews.
- **Shopping Experience:** Cart drawer with sample coupon validation (`NEXORA10`, `WELCOME20`, `FESTIVE500`), side-by-side product comparison (up to 3 items), persistent wishlist, postal-area PIN lookup, and clearly labelled demo checkout & order history.
- **Admin Backend Management Dashboard (`/admin`):** Separate dark-navy & cyan/purple portal strictly gated behind administrator JWT authentication (`role === 'admin'`). Modules include:
  - **Overview:** Real database metrics, product/stock/customer/order counts, DB latency & connectivity, and live department/collection charts.
  - **Product Management:** Add, edit, delete, SKU search, inline stock/price edits, image presets, and multi-collection tagging.
  - **Departments & Collections:** Live DB-backed taxonomy CRUD and multi-product collection assignments.
  - **Customer Accounts:** Directory search, demo order/wishlist counts, and `active` / `suspended` access toggles.
  - **Demo Order Management:** Order inspector clearly displaying payment simulation status (`DEMO_SIMULATED` / `DEMO_COD_RECORDED`) and demo order status transitions.
  - **Inventory & Audit Logs:** Low-stock/out-of-stock alerts, transactional bulk stock/price editor, and `inventory_logs` history.
  - **Backend Monitoring & API Explorer:** Express response mix (`2xx`/`4xx`/`5xx`), live `api_logs`, error log filtering, route registry, and `/api-docs` link.

---

## Local Setup

Requires **Node.js 22.13+** and npm.

1. Install dependencies:
   ```powershell
   npm install
   npm install --prefix client
   ```
2. (Optional) Copy `.env.example` to `.env` and customize `JWT_SECRET` or `DATABASE_URL` (if omitted, local SQLite `server/nexora.db` is used automatically).
3. Run idempotent migrations & seed (105 sample products):
   ```powershell
   npm run seed
   ```
4. Start the backend API (Terminal 1) and Vite frontend dev server (Terminal 2):
   ```powershell
   npm run server
   npm run client
   ```
   Open **http://localhost:3000** (Vite proxies `/api` to `http://localhost:5000`).

To build and serve everything from port `5000`:
```powershell
npm run build
npm start
```

> Local development demo accounts (only seeded when `NODE_ENV !== 'production'` and `NEXORA_DISABLE_DEMO_USERS !== 'true'`):
> - Shopper: `alex@nexora.in` / `nexora123`
> - Admin: `admin@nexora.in` / `nexora123`

---

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string for persistent production storage (optional locally; falls back to SQLite). |
| `JWT_SECRET` | Private JWT signing secret (required when `NODE_ENV=production`). |
| `CORS_ORIGINS` | Comma-separated allowed origins when frontend and API run on separate domains. |
| `NODE_ENV` | Set to `production` in deployed environments. |
| `NEXORA_DISABLE_DEMO_USERS` | Set to `true` to prevent seeding local demo shopper/admin credentials. |
| `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` | Optional env vars to safely provision an initial administrator account idempotently in production without committing credentials. |

---

## Deployment Requirements (Vercel)

- **Build Command:** `cd client && npm install && npm run build` (configured in `vercel.json`)
- **Output Directory:** `client/dist`
- **Serverless API Entry:** `api/index.js` wrapping `server/server.js`
- **Required Production Env Vars:**
  - `DATABASE_URL` (e.g., Neon / Vercel Postgres connection string)
  - `JWT_SECRET` (strong random secret)
- **SEO & Crawling:** Includes dynamic `/sitemap.xml`, `/robots.txt`, Open Graph metadata, and per-view `<title>` updates.

---

## Repository & Live Deployment

- **Live Production Storefront:** https://nexora-store-zeta.vercel.app/
- **Admin Dashboard (`/admin`):** https://nexora-store-zeta.vercel.app/admin
- **Interactive API Explorer:** https://nexora-store-zeta.vercel.app/api-docs
- **Live API Health Check:** https://nexora-store-zeta.vercel.app/api/health
- **XML Sitemap:** https://nexora-store-zeta.vercel.app/sitemap.xml
- **GitHub Repository:** https://github.com/mdzubair4g-art/nexora-store
