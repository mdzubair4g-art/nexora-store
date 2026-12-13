require('dotenv').config();
const bcrypt = require('bcryptjs');
const { db } = require('./db');
const { runMigrations } = require('./migrations');
const { CATALOG_PRODUCTS } = require('./data/catalogSeed');

async function seed(options = {}) {
  const quiet = Boolean(options.quiet);
  if (!quiet) {
    console.log(`Running idempotent seed on ${db.engineName}...`);
  }

  await runMigrations(db);

  // 1. Non-destructive demo user seeding (local/dev only unless explicitly disabled)
  if (process.env.NODE_ENV !== 'production' && process.env.NEXORA_DISABLE_DEMO_USERS !== 'true') {
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync('nexora123', salt);

    await db.run(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES (?, ?, ?, ?)
       ON CONFLICT (email) DO NOTHING`,
      ['Alex Mercer', 'alex@nexora.in', passwordHash, 'shopper']
    );

    await db.run(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES (?, ?, ?, ?)
       ON CONFLICT (email) DO NOTHING`,
      ['NEXORA Admin', 'admin@nexora.in', passwordHash, 'admin']
    );
  }

  // Optional explicitly configured admin provisioning via environment variables
  if (process.env.ADMIN_SEED_EMAIL && process.env.ADMIN_SEED_PASSWORD) {
    const adminEmail = process.env.ADMIN_SEED_EMAIL.trim().toLowerCase();
    const adminPassword = process.env.ADMIN_SEED_PASSWORD;
    if (adminEmail.includes('@') && adminPassword.length >= 8) {
      const salt = bcrypt.genSaltSync(12);
      const adminHash = bcrypt.hashSync(adminPassword, salt);
      await db.run(
        `INSERT INTO users (name, email, password_hash, role)
         VALUES (?, ?, ?, 'admin')
         ON CONFLICT (email) DO NOTHING`,
        [process.env.ADMIN_SEED_NAME || 'Store Administrator', adminEmail, adminHash]
      );
    }
  }

  // 2. Idempotent sample coupons (never wipe or overwrite existing coupons)
  const sampleCoupons = [
    ['NEXORA10', 10, 1500, 999, 1],
    ['WELCOME20', 20, 2000, 1499, 1],
    ['FESTIVE500', 15, 500, 2499, 1]
  ];
  for (const [code, pct, maxDisc, minOrder, active] of sampleCoupons) {
    await db.run(
      `INSERT INTO coupons (code, discount_percent, max_discount, min_order, active)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (code) DO NOTHING`,
      [code, pct, maxDisc, minOrder, active]
    );
  }

  // 3. Upsert products by stable SKU (never deletes products, orders, wishlists, or admin stock/prices)
  let insertedCount = 0;
  let updatedCount = 0;

  const LEGACY_TITLE_ALIASES = {
    'NX-FSH-003': 'Vanguard 30L Water-Resistant Laptop & Travel Backpack'
  };

  for (const p of CATALOG_PRODUCTS) {
    const collectionsList = Array.isArray(p.collections) && p.collections.length > 0
      ? p.collections
      : ['Everyday Carry'];
    const primaryCollection = collectionsList[0];

    let existing = await db.get('SELECT id, sku FROM products WHERE sku = ?', [p.sku]);
    let migratedLegacy = false;

    if (!existing) {
      const aliasTitle = LEGACY_TITLE_ALIASES[p.sku];
      if (aliasTitle) {
        existing = await db.get(
          `SELECT id, sku FROM products
           WHERE (sku IS NULL OR sku LIKE 'NX-LEG-%')
             AND (LOWER(title) = ? OR LOWER(title) = ?)
           LIMIT 1`,
          [p.title.toLowerCase(), aliasTitle.toLowerCase()]
        );
      } else {
        existing = await db.get(
          `SELECT id, sku FROM products
           WHERE (sku IS NULL OR sku LIKE 'NX-LEG-%')
             AND LOWER(title) = ?
           LIMIT 1`,
          [p.title.toLowerCase()]
        );
      }
      if (existing) migratedLegacy = true;
    }

    let productId;
    if (!existing) {
      productId = await db.insertGetId(
        `INSERT INTO products (
          sku, title, brand, category, collection, collections_json,
          price, mrp, short_description, detailed_description, specs_json,
          rating, reviews_count, flash_deal, is_demo, is_trending, is_new_arrival, is_featured,
          variants_json, image, gallery_json, highlights_json, tags_json, stock
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.sku,
          p.title,
          p.brand,
          p.category,
          primaryCollection,
          JSON.stringify(collectionsList),
          p.price,
          p.mrp,
          p.shortDescription || '',
          p.detailedDescription || '',
          JSON.stringify(p.specifications || {}),
          p.flashDeal ? 1 : 0,
          p.isTrending ? 1 : 0,
          p.isNewArrival ? 1 : 0,
          p.isFeatured ? 1 : 0,
          JSON.stringify(p.variants || ['Standard']),
          p.image,
          JSON.stringify(p.gallery || [p.image]),
          JSON.stringify(p.highlights || []),
          JSON.stringify(p.tags || []),
          Number.isInteger(p.stock) ? p.stock : 25
        ]
      );
      insertedCount++;
    } else {
      productId = existing.id;
      // Preserve admin-edited price, mrp, stock; if migrating a v1 legacy row, sync true rating/count from actual reviews table
      if (migratedLegacy) {
        const revAgg = await db.get(
          'SELECT COUNT(*) AS count, AVG(rating) AS avg_rating FROM reviews WHERE product_id = ?',
          [productId]
        );
        const trueCount = Number(revAgg?.count || 0);
        const trueRating = trueCount > 0 ? Number(Number(revAgg.avg_rating).toFixed(1)) : 0;

        await db.run(
          `UPDATE products SET
            sku = ?,
            title = ?,
            brand = ?,
            category = ?,
            collection = ?,
            collections_json = ?,
            short_description = ?,
            detailed_description = ?,
            specs_json = ?,
            rating = ?,
            reviews_count = ?,
            flash_deal = ?,
            is_demo = 1,
            is_trending = ?,
            is_new_arrival = ?,
            is_featured = ?,
            variants_json = ?,
            image = ?,
            gallery_json = ?,
            highlights_json = ?,
            tags_json = ?
          WHERE id = ?`,
          [
            p.sku,
            p.title,
            p.brand,
            p.category,
            primaryCollection,
            JSON.stringify(collectionsList),
            p.shortDescription || '',
            p.detailedDescription || '',
            JSON.stringify(p.specifications || {}),
            trueRating,
            trueCount,
            p.flashDeal ? 1 : 0,
            p.isTrending ? 1 : 0,
            p.isNewArrival ? 1 : 0,
            p.isFeatured ? 1 : 0,
            JSON.stringify(p.variants || ['Standard']),
            p.image,
            JSON.stringify(p.gallery || [p.image]),
            JSON.stringify(p.highlights || []),
            JSON.stringify(p.tags || []),
            productId
          ]
        );
      } else {
        await db.run(
          `UPDATE products SET
            title = ?,
            brand = ?,
            category = ?,
            collection = ?,
            collections_json = ?,
            short_description = ?,
            detailed_description = ?,
            specs_json = ?,
            flash_deal = ?,
            is_demo = 1,
            is_trending = ?,
            is_new_arrival = ?,
            is_featured = ?,
            variants_json = ?,
            image = ?,
            gallery_json = ?,
            highlights_json = ?,
            tags_json = ?
          WHERE id = ?`,
          [
            p.title,
            p.brand,
            p.category,
            primaryCollection,
            JSON.stringify(collectionsList),
            p.shortDescription || '',
            p.detailedDescription || '',
            JSON.stringify(p.specifications || {}),
            p.flashDeal ? 1 : 0,
            p.isTrending ? 1 : 0,
            p.isNewArrival ? 1 : 0,
            p.isFeatured ? 1 : 0,
            JSON.stringify(p.variants || ['Standard']),
            p.image,
            JSON.stringify(p.gallery || [p.image]),
            JSON.stringify(p.highlights || []),
            JSON.stringify(p.tags || []),
            productId
          ]
        );
      }
      updatedCount++;
    }

    // Sync relational product_collections table idempotently
    for (const colName of collectionsList) {
      await db.run(
        `INSERT INTO product_collections (product_id, collection_name)
         VALUES (?, ?)
         ON CONFLICT (product_id, collection_name) DO NOTHING`,
        [productId, colName]
      );
    }
  }

  if (!quiet) {
    console.log(`Seed complete: ${insertedCount} inserted, ${updatedCount} updated (0 deleted).`);
  }
  return { insertedCount, updatedCount, total: CATALOG_PRODUCTS.length };
}

if (require.main === module) {
  seed()
    .then(async () => {
      await db.close();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('Seed failed:', err);
      await db.close();
      process.exit(1);
    });
}

module.exports = { seed };
