const express = require('express');
const crypto = require('node:crypto');
const { db, logApiCall } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');
const taxonomy = require('../../shared/taxonomy.json');

const router = express.Router();

const VALID_DEPARTMENTS = new Set(taxonomy.departments.map(d => d.name));
const VALID_COLLECTIONS = new Set(taxonomy.collections.map(c => c.name));

function safeJsonParse(str, fallback) {
  try {
    const parsed = JSON.parse(str);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function formatProduct(p) {
  const collections = safeJsonParse(p.collections_json, []);
  const normalizedCollections = Array.isArray(collections) && collections.length > 0
    ? collections
    : (p.collection ? [p.collection] : []);

  const gallery = safeJsonParse(p.gallery_json, []);
  const normalizedGallery = Array.isArray(gallery) && gallery.length > 0
    ? gallery
    : (p.image ? [p.image] : []);

  return {
    id: Number(p.id),
    sku: p.sku || `NX-LEG-${String(p.id).padStart(4, '0')}`,
    title: p.title,
    brand: p.brand,
    category: p.category,
    collection: p.collection || normalizedCollections[0] || '',
    collections: normalizedCollections,
    price: Number(p.price),
    mrp: Number(p.mrp),
    shortDescription: p.short_description || '',
    detailedDescription: p.detailed_description || '',
    specifications: safeJsonParse(p.specs_json, {}),
    rating: Number(p.reviews_count) > 0 ? Number(p.rating) : 0,
    reviewsCount: Number(p.reviews_count) || 0,
    flashDeal: Boolean(p.flash_deal),
    isDemo: p.is_demo === undefined ? true : Boolean(p.is_demo),
    isTrending: Boolean(p.is_trending),
    isNewArrival: Boolean(p.is_new_arrival),
    isFeatured: Boolean(p.is_featured),
    variants: safeJsonParse(p.variants_json, ['Standard']),
    image: p.image,
    gallery: normalizedGallery,
    highlights: safeJsonParse(p.highlights_json, []),
    tags: safeJsonParse(p.tags_json, []),
    stock: Number(p.stock) || 0,
    createdAt: p.created_at
  };
}

// Helper to load active department and collection sets from DB (backed by taxonomy.json seed)
async function getLiveTaxonomySets() {
  const deptRows = await db.all('SELECT name FROM departments');
  const colRows = await db.all('SELECT name FROM collections');
  return {
    departments: new Set(deptRows.length ? deptRows.map(r => r.name) : taxonomy.departments.map(d => d.name)),
    collections: new Set(colRows.length ? colRows.map(r => r.name) : taxonomy.collections.map(c => c.name))
  };
}

// GET /api/products/taxonomy - returns live departments & collections with product counts
router.get('/taxonomy', async (req, res, next) => {
  try {
    const deptCountsRows = await db.all('SELECT category, COUNT(*) AS count FROM products GROUP BY category');
    const deptCounts = Object.fromEntries(deptCountsRows.map(r => [r.category, Number(r.count)]));

    const colCountsRows = await db.all('SELECT collection_name, COUNT(*) AS count FROM product_collections GROUP BY collection_name');
    const colCounts = Object.fromEntries(colCountsRows.map(r => [r.collection_name, Number(r.count)]));

    const dbDepts = await db.all('SELECT * FROM departments ORDER BY id ASC');
    const dbCols = await db.all('SELECT * FROM collections ORDER BY id ASC');

    const departments = (dbDepts.length ? dbDepts.map(d => ({
      dbId: Number(d.id),
      id: d.slug,
      name: d.name,
      shortName: d.short_name || d.name,
      icon: d.icon,
      bg: d.bg,
      text: d.text,
      hover: d.hover,
      description: d.description
    })) : taxonomy.departments).map(d => ({
      ...d,
      productCount: deptCounts[d.name] || 0
    }));

    const collections = (dbCols.length ? dbCols.map(c => ({
      dbId: Number(c.id),
      id: c.slug,
      name: c.name,
      tag: c.tag,
      tagColor: c.tag_color,
      gradient: c.gradient,
      image: c.image,
      description: c.description
    })) : taxonomy.collections).map(c => ({
      ...c,
      productCount: colCounts[c.name] || 0
    }));

    const brandRows = await db.all('SELECT DISTINCT brand FROM products ORDER BY brand ASC');
    const brands = brandRows.map(r => r.brand).filter(Boolean);

    res.json({ departments, collections, brands });
  } catch (err) {
    return next(err);
  }
});

// GET /api/products/suggestions?q=... - fast autocomplete suggestions
router.get('/suggestions', async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim().toLowerCase();
    if (!q || q.length < 1) {
      return res.json({ suggestions: [] });
    }

    const term = `%${q}%`;
    const matchingProducts = await db.all(
      `SELECT id, sku, title, brand, category, price, image
       FROM products
       WHERE LOWER(title) LIKE ?
          OR LOWER(brand) LIKE ?
          OR LOWER(sku) LIKE ?
          OR LOWER(tags_json) LIKE ?
       ORDER BY is_featured DESC, id ASC
       LIMIT 6`,
      [term, term, term, term]
    );

    const [deptRows, colRows] = await Promise.all([
      db.all('SELECT name FROM departments WHERE LOWER(name) LIKE ? ORDER BY id ASC LIMIT 3', [term]),
      db.all('SELECT name FROM collections WHERE LOWER(name) LIKE ? ORDER BY id ASC LIMIT 3', [term])
    ]);

    const matchingDepartments = deptRows.map(d => ({ type: 'department', label: d.name, value: d.name }));
    const matchingCollections = colRows.map(c => ({ type: 'collection', label: c.name, value: c.name }));

    const productSuggestions = matchingProducts.map(p => ({
      type: 'product',
      id: Number(p.id),
      sku: p.sku,
      label: p.title,
      brand: p.brand,
      category: p.category,
      price: Number(p.price),
      image: p.image
    }));

    res.json({
      suggestions: [...matchingDepartments, ...matchingCollections, ...productSuggestions]
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/products - filtering, search across all fields, sorting, pagination
router.get('/', async (req, res, next) => {
  try {
    const {
      category,
      collection,
      brand,
      sku,
      flashOnly,
      section,
      search,
      priceRange,
      minPrice,
      maxPrice,
      variant,
      inStock,
      sort,
      page,
      limit
    } = req.query;

    const whereClauses = ['1=1'];
    const params = [];

    if (category && category !== 'All') {
      whereClauses.push('p.category = ?');
      params.push(category);
    }

    if (collection) {
      whereClauses.push(
        '(p.collection = ? OR EXISTS (SELECT 1 FROM product_collections pc WHERE pc.product_id = p.id AND pc.collection_name = ?))'
      );
      params.push(collection, collection);
    }

    if (brand && brand !== 'All') {
      whereClauses.push('LOWER(p.brand) = ?');
      params.push(String(brand).trim().toLowerCase());
    }

    if (sku && String(sku).trim()) {
      whereClauses.push('LOWER(p.sku) LIKE ?');
      params.push(`%${String(sku).trim().toLowerCase()}%`);
    }

    if (flashOnly === 'true' || flashOnly === '1' || section === 'offers') {
      whereClauses.push('p.flash_deal = 1');
    }

    if (section === 'trending') {
      whereClauses.push('p.is_trending = 1');
    } else if (section === 'new_arrival') {
      whereClauses.push('p.is_new_arrival = 1');
    } else if (section === 'featured') {
      whereClauses.push('p.is_featured = 1');
    }

    if (inStock === 'true' || inStock === '1') {
      whereClauses.push('p.stock > 0');
    }

    if (variant && String(variant).trim()) {
      whereClauses.push('LOWER(p.variants_json) LIKE ?');
      params.push(`%${String(variant).trim().toLowerCase()}%`);
    }

    if (search && String(search).trim()) {
      const term = `%${String(search).trim().toLowerCase()}%`;
      whereClauses.push(
        `(LOWER(p.title) LIKE ?
          OR LOWER(p.brand) LIKE ?
          OR LOWER(COALESCE(p.sku, '')) LIKE ?
          OR LOWER(p.category) LIKE ?
          OR LOWER(p.collection) LIKE ?
          OR LOWER(COALESCE(p.collections_json, '')) LIKE ?
          OR LOWER(COALESCE(p.tags_json, '')) LIKE ?
          OR LOWER(COALESCE(p.short_description, '')) LIKE ?
          OR LOWER(COALESCE(p.detailed_description, '')) LIKE ?)`
      );
      params.push(term, term, term, term, term, term, term, term, term);
    }

    if (priceRange === 'under2000') {
      whereClauses.push('p.price < 2000');
    } else if (priceRange === '2000to10000') {
      whereClauses.push('p.price >= 2000 AND p.price <= 10000');
    } else if (priceRange === 'above10000') {
      whereClauses.push('p.price > 10000');
    }

    if (minPrice !== undefined && minPrice !== '' && Number.isFinite(Number(minPrice))) {
      whereClauses.push('p.price >= ?');
      params.push(Number(minPrice));
    }
    if (maxPrice !== undefined && maxPrice !== '' && Number.isFinite(Number(maxPrice))) {
      whereClauses.push('p.price <= ?');
      params.push(Number(maxPrice));
    }

    let orderClause = 'ORDER BY p.is_featured DESC, p.id ASC';
    if (sort === 'low') {
      orderClause = 'ORDER BY p.price ASC, p.id ASC';
    } else if (sort === 'high') {
      orderClause = 'ORDER BY p.price DESC, p.id ASC';
    } else if (sort === 'newest') {
      orderClause = 'ORDER BY p.is_new_arrival DESC, p.id DESC';
    } else if (sort === 'rating') {
      // Rank products that actually have verified DB reviews first
      orderClause = 'ORDER BY CASE WHEN p.reviews_count > 0 THEN 0 ELSE 1 END ASC, p.rating DESC, p.reviews_count DESC, p.id ASC';
    }

    const whereSql = whereClauses.join(' AND ');
    const countRow = await db.get(`SELECT COUNT(*) AS total FROM products p WHERE ${whereSql}`, params);
    const total = Number(countRow?.total || 0);

    let limitClause = '';
    const queryParams = [...params];
    const parsedPage = Math.max(1, Number.parseInt(page, 10) || 1);
    const parsedLimit = Number.parseInt(limit, 10);

    if (Number.isInteger(parsedLimit) && parsedLimit > 0 && parsedLimit <= 200) {
      const offset = (parsedPage - 1) * parsedLimit;
      limitClause = ' LIMIT ? OFFSET ?';
      queryParams.push(parsedLimit, offset);
    }

    const rows = await db.all(
      `SELECT p.* FROM products p WHERE ${whereSql} ${orderClause}${limitClause}`,
      queryParams
    );

    const products = rows.map(formatProduct);
    await logApiCall('GET', '/api/products', 200, `${products.length} of ${total} products`);

    return res.json({
      count: products.length,
      total,
      page: parsedPage,
      limit: Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : total,
      hasMore: Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedPage * parsedLimit < total : false,
      products
    });
  } catch (err) {
    return next(err);
  }
});

// GET single product by ID with real reviews and related products
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid product ID.' });
    }

    const p = await db.get('SELECT * FROM products WHERE id = ?', [id]);
    if (!p) {
      await logApiCall('GET', `/api/products/${id}`, 404, 'Product not found');
      return res.status(404).json({ error: 'Product not found' });
    }

    const reviews = await db.all(
      'SELECT id, user_name, rating, comment, created_at FROM reviews WHERE product_id = ? ORDER BY id DESC',
      [id]
    );

    const relatedRows = await db.all(
      `SELECT * FROM products
       WHERE id != ? AND (category = ? OR collection = ?)
       ORDER BY CASE WHEN category = ? THEN 0 ELSE 1 END, is_featured DESC, id ASC
       LIMIT 4`,
      [id, p.category, p.collection, p.category]
    );

    const product = formatProduct(p);
    product.reviews = reviews.map(r => ({
      id: Number(r.id),
      user: r.user_name,
      rating: Number(r.rating),
      comment: r.comment,
      date: new Date(r.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    }));
    product.relatedProducts = relatedRows.map(formatProduct);

    await logApiCall('GET', `/api/products/${id}`, 200, product.sku);
    return res.json(product);
  } catch (err) {
    return next(err);
  }
});

// POST new product (admin only)
router.post('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const {
      sku,
      title,
      brand,
      category,
      collection,
      collections,
      price,
      mrp,
      image,
      gallery,
      highlights,
      variants,
      shortDescription,
      detailedDescription,
      specifications,
      tags,
      stock,
      flashDeal,
      isTrending,
      isNewArrival,
      isFeatured
    } = req.body || {};

    if (!title || typeof title !== 'string' || !title.trim() || !price || !category) {
      await logApiCall('POST', '/api/products', 400, 'Missing required fields');
      return res.status(400).json({ error: 'Title, department, and selling price are required.' });
    }

    const liveTax = await getLiveTaxonomySets();
    if (!liveTax.departments.has(category)) {
      return res.status(400).json({ error: 'Choose a valid department from the catalogue configuration.' });
    }

    const offerPrice = Number(price);
    const maxPrice = mrp ? Number(mrp) : offerPrice;
    const stockUnits = stock !== undefined && stock !== '' ? Number(stock) : 25;

    if (
      !Number.isSafeInteger(offerPrice) ||
      offerPrice < 1 ||
      !Number.isSafeInteger(maxPrice) ||
      maxPrice < offerPrice ||
      maxPrice > 100000000 ||
      !Number.isSafeInteger(stockUnits) ||
      stockUnits < 0 ||
      stockUnits > 1000000
    ) {
      return res.status(400).json({
        error: 'Enter whole-number prices (MRP >= selling price) and stock from 0 to 1,000,000.'
      });
    }

    const cleanSku = (typeof sku === 'string' && sku.trim())
      ? sku.trim().toUpperCase().slice(0, 40)
      : `NX-ADM-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const duplicateSku = await db.get('SELECT id FROM products WHERE LOWER(sku) = ?', [cleanSku.toLowerCase()]);
    if (duplicateSku) {
      return res.status(409).json({ error: `SKU "${cleanSku}" already exists. Use a unique SKU.` });
    }

    let collectionList = Array.isArray(collections)
      ? collections.filter(c => liveTax.collections.has(c))
      : [];
    if (collectionList.length === 0 && collection && liveTax.collections.has(collection)) {
      collectionList = [collection];
    }
    if (collectionList.length === 0) {
      collectionList = ['Everyday Carry'];
    }

    const brandName = (typeof brand === 'string' && brand.trim()) ? brand.trim().slice(0, 80) : 'NEXORA Studio';
    const defaultImg = (typeof image === 'string' && image.trim())
      ? image.trim()
      : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80';
    const galleryList = Array.isArray(gallery) && gallery.length > 0
      ? gallery.filter(u => typeof u === 'string' && u.trim())
      : [defaultImg];
    const highlightList = Array.isArray(highlights) && highlights.length > 0
      ? highlights.map(h => String(h).trim()).filter(Boolean)
      : ['Sample catalogue listing'];
    const variantList = Array.isArray(variants) && variants.length > 0
      ? variants.map(v => String(v).trim()).filter(Boolean)
      : ['Standard'];
    const tagList = Array.isArray(tags) && tags.length > 0
      ? tags.map(t => String(t).trim().toLowerCase()).filter(Boolean)
      : [brandName.toLowerCase(), category.toLowerCase()];

    const newId = await db.transaction(async (tx) => {
      const insertedId = await tx.insertGetId(
        `INSERT INTO products (
          sku, title, brand, category, collection, collections_json,
          price, mrp, short_description, detailed_description, specs_json,
          rating, reviews_count, flash_deal, is_demo, is_trending, is_new_arrival, is_featured,
          variants_json, image, gallery_json, highlights_json, tags_json, stock
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          cleanSku,
          title.trim().slice(0, 160),
          brandName,
          category,
          collectionList[0],
          JSON.stringify(collectionList),
          offerPrice,
          maxPrice,
          typeof shortDescription === 'string' ? shortDescription.trim().slice(0, 260) : '',
          typeof detailedDescription === 'string' ? detailedDescription.trim().slice(0, 1500) : '',
          JSON.stringify(specifications && typeof specifications === 'object' ? specifications : {}),
          flashDeal ? 1 : 0,
          isTrending ? 1 : 0,
          isNewArrival !== undefined ? (isNewArrival ? 1 : 0) : 1,
          isFeatured ? 1 : 0,
          JSON.stringify(variantList),
          defaultImg,
          JSON.stringify(galleryList),
          JSON.stringify(highlightList),
          JSON.stringify(tagList),
          stockUnits
        ]
      );

      for (const colName of collectionList) {
        await tx.run(
          'INSERT INTO product_collections (product_id, collection_name) VALUES (?, ?) ON CONFLICT (product_id, collection_name) DO NOTHING',
          [insertedId, colName]
        );
      }

      await tx.run(
        `INSERT INTO inventory_logs (product_id, sku, product_title, previous_stock, new_stock, delta, reason, changed_by)
         VALUES (?, ?, ?, 0, ?, ?, 'Initial product creation', ?)`,
        [insertedId, cleanSku, title.trim().slice(0, 160), stockUnits, stockUnits, req.user.email]
      );

      return insertedId;
    });

    const created = await db.get('SELECT * FROM products WHERE id = ?', [newId]);
    await logApiCall('POST', '/api/products', 201, `Published ${cleanSku}`);
    return res.status(201).json(formatProduct(created));
  } catch (err) {
    return next(err);
  }
});

// PATCH / PUT product (admin only) - supports partial or full updates
async function updateProductHandler(req, res, next) {
  try {
    const productId = Number(req.params.id);
    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return res.status(400).json({ error: 'A valid product ID is required.' });
    }

    const current = await db.get('SELECT * FROM products WHERE id = ?', [productId]);
    if (!current) {
      await logApiCall('PATCH', `/api/products/${productId}`, 404, 'Product not found');
      return res.status(404).json({ error: 'Product not found.' });
    }

    const body = req.body || {};

    const nextTitle = body.title !== undefined ? String(body.title).trim().slice(0, 160) : current.title;
    const nextBrand = body.brand !== undefined ? String(body.brand).trim().slice(0, 80) : current.brand;
    const nextCategory = body.category !== undefined ? String(body.category).trim() : current.category;
    const nextPrice = body.price !== undefined ? Number(body.price) : Number(current.price);
    const nextMrp = body.mrp !== undefined ? Number(body.mrp) : Number(current.mrp);
    const nextStock = body.stock !== undefined ? Number(body.stock) : Number(current.stock);

    if (!nextTitle || !nextBrand) {
      return res.status(400).json({ error: 'Product title and brand cannot be empty.' });
    }

    const liveTax = await getLiveTaxonomySets();
    if (!liveTax.departments.has(nextCategory)) {
      return res.status(400).json({ error: 'Select a valid department.' });
    }

    if (
      !Number.isSafeInteger(nextPrice) ||
      nextPrice < 1 ||
      nextPrice > 100000000 ||
      !Number.isSafeInteger(nextMrp) ||
      nextMrp < nextPrice ||
      nextMrp > 100000000 ||
      !Number.isSafeInteger(nextStock) ||
      nextStock < 0 ||
      nextStock > 1000000
    ) {
      return res.status(400).json({
        error: 'Enter whole-number prices, set MRP equal to or above the selling price, and use stock from 0 to 1,000,000.'
      });
    }

    let nextCollections = safeJsonParse(current.collections_json, [current.collection].filter(Boolean));
    if (Array.isArray(body.collections)) {
      const validCols = body.collections.filter(c => liveTax.collections.has(c));
      if (validCols.length === 0) {
        return res.status(400).json({ error: 'Assign at least one valid collection.' });
      }
      nextCollections = validCols;
    }

    const nextImage = body.image !== undefined && String(body.image).trim()
      ? String(body.image).trim()
      : current.image;
    const nextGallery = Array.isArray(body.gallery) && body.gallery.length > 0
      ? body.gallery.filter(u => typeof u === 'string' && u.trim())
      : (body.image !== undefined ? [nextImage] : safeJsonParse(current.gallery_json, [nextImage]));

    const nextVariants = Array.isArray(body.variants) && body.variants.length > 0
      ? body.variants.map(v => String(v).trim()).filter(Boolean)
      : safeJsonParse(current.variants_json, ['Standard']);

    const nextHighlights = Array.isArray(body.highlights)
      ? body.highlights.map(h => String(h).trim()).filter(Boolean)
      : safeJsonParse(current.highlights_json, []);

    const nextTags = Array.isArray(body.tags)
      ? body.tags.map(t => String(t).trim().toLowerCase()).filter(Boolean)
      : safeJsonParse(current.tags_json, []);

    const nextShortDesc = body.shortDescription !== undefined
      ? String(body.shortDescription).trim().slice(0, 260)
      : current.short_description;
    const nextDetailedDesc = body.detailedDescription !== undefined
      ? String(body.detailedDescription).trim().slice(0, 1500)
      : current.detailed_description;
    const nextSpecs = body.specifications && typeof body.specifications === 'object'
      ? body.specifications
      : safeJsonParse(current.specs_json, {});

    const nextFlash = body.flashDeal !== undefined ? (body.flashDeal ? 1 : 0) : Number(current.flash_deal);
    const nextTrending = body.isTrending !== undefined ? (body.isTrending ? 1 : 0) : Number(current.is_trending);
    const nextNewArrival = body.isNewArrival !== undefined ? (body.isNewArrival ? 1 : 0) : Number(current.is_new_arrival);
    const nextFeatured = body.isFeatured !== undefined ? (body.isFeatured ? 1 : 0) : Number(current.is_featured);

    await db.transaction(async (tx) => {
      await tx.run(
        `UPDATE products SET
          title = ?, brand = ?, category = ?, collection = ?, collections_json = ?,
          price = ?, mrp = ?, stock = ?, image = ?, gallery_json = ?,
          variants_json = ?, highlights_json = ?, tags_json = ?,
          short_description = ?, detailed_description = ?, specs_json = ?,
          flash_deal = ?, is_trending = ?, is_new_arrival = ?, is_featured = ?
        WHERE id = ?`,
        [
          nextTitle,
          nextBrand,
          nextCategory,
          nextCollections[0] || current.collection,
          JSON.stringify(nextCollections),
          nextPrice,
          nextMrp,
          nextStock,
          nextImage,
          JSON.stringify(nextGallery),
          JSON.stringify(nextVariants),
          JSON.stringify(nextHighlights),
          JSON.stringify(nextTags),
          nextShortDesc,
          nextDetailedDesc,
          JSON.stringify(nextSpecs),
          nextFlash,
          nextTrending,
          nextNewArrival,
          nextFeatured,
          productId
        ]
      );

      if (Array.isArray(body.collections)) {
        await tx.run('DELETE FROM product_collections WHERE product_id = ?', [productId]);
        for (const colName of nextCollections) {
          await tx.run(
            'INSERT INTO product_collections (product_id, collection_name) VALUES (?, ?) ON CONFLICT (product_id, collection_name) DO NOTHING',
            [productId, colName]
          );
        }
      }

      const prevStock = Number(current.stock) || 0;
      if (nextStock !== prevStock) {
        await tx.run(
          `INSERT INTO inventory_logs (product_id, sku, product_title, previous_stock, new_stock, delta, reason, changed_by)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            productId,
            current.sku || `NX-LEG-${productId}`,
            nextTitle,
            prevStock,
            nextStock,
            nextStock - prevStock,
            typeof body.stockReason === 'string' && body.stockReason.trim()
              ? body.stockReason.trim().slice(0, 120)
              : 'Admin inventory update',
            req.user.email
          ]
        );
      }
    });

    const updated = await db.get('SELECT * FROM products WHERE id = ?', [productId]);
    await logApiCall('PATCH', `/api/products/${productId}`, 200, `Updated ${updated.sku}`);
    return res.json(formatProduct(updated));
  } catch (err) {
    return next(err);
  }
}

router.patch('/:id', requireAuth, requireRole('admin'), updateProductHandler);
router.put('/:id', requireAuth, requireRole('admin'), updateProductHandler);

// DELETE product (admin only)
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const productId = Number(req.params.id);
    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return res.status(400).json({ error: 'A valid product ID is required.' });
    }

    const existing = await db.get('SELECT id, sku FROM products WHERE id = ?', [productId]);
    if (!existing) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    await db.run('DELETE FROM products WHERE id = ?', [productId]);
    await logApiCall('DELETE', `/api/products/${productId}`, 200, `Deleted ${existing.sku}`);
    return res.json({ deleted: true, id: productId, sku: existing.sku });
  } catch (err) {
    return next(err);
  }
});

// POST user review for a product (authenticated users only; recalculates from genuine DB reviews)
router.post('/:id/reviews', requireAuth, async (req, res, next) => {
  try {
    const productId = Number(req.params.id);
    const { rating, comment } = req.body || {};

    if (
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5 ||
      typeof comment !== 'string' ||
      !comment.trim() ||
      comment.length > 1000
    ) {
      return res.status(400).json({ error: 'Rating (1–5) and comment are required.' });
    }

    const prod = await db.get('SELECT id FROM products WHERE id = ?', [productId]);
    if (!prod) return res.status(404).json({ error: 'Product not found' });

    const userName = String(req.user.name || 'Signed-in User').slice(0, 80);
    const numRating = Number(rating);

    await db.run(
      'INSERT INTO reviews (product_id, user_name, rating, comment) VALUES (?, ?, ?, ?)',
      [productId, userName, numRating, comment.trim()]
    );

    const agg = await db.get(
      'SELECT COUNT(*) AS count, AVG(rating) AS avg_rating FROM reviews WHERE product_id = ?',
      [productId]
    );

    const newCount = Number(agg?.count || 0);
    const newRating = newCount > 0 ? Number(Number(agg.avg_rating).toFixed(1)) : 0;

    await db.run(
      'UPDATE products SET reviews_count = ?, rating = ? WHERE id = ?',
      [newCount, newRating, productId]
    );

    await logApiCall('POST', `/api/products/${productId}/reviews`, 201, 'Review submitted');
    return res.status(201).json({
      message: 'Review added successfully',
      rating: newRating,
      reviewsCount: newCount
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
