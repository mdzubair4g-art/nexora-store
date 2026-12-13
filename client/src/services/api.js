const API_BASE = '/api';

function getAuthHeader() {
  const token = localStorage.getItem('nx_token');
  return token ? { Authorization: 'Bearer ' + token } : {};
}

export const api = {
  // Taxonomy (departments, collections, brands with live counts)
  async getTaxonomy() {
    const res = await fetch(API_BASE + '/products/taxonomy');
    if (!res.ok) throw new Error('Failed to load marketplace taxonomy.');
    return res.json();
  },

  // Search suggestions
  async getSuggestions(q) {
    const res = await fetch(API_BASE + '/products/suggestions?q=' + encodeURIComponent(q || ''));
    if (!res.ok) return { suggestions: [] };
    return res.json();
  },

  // Products
  async getProducts(params = {}) {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'All') qs.append('category', params.category);
    if (params.collection) qs.append('collection', params.collection);
    if (params.brand && params.brand !== 'All') qs.append('brand', params.brand);
    if (params.sku) qs.append('sku', params.sku);
    if (params.flashOnly) qs.append('flashOnly', 'true');
    if (params.section) qs.append('section', params.section);
    if (params.search) qs.append('search', params.search);
    if (params.priceRange && params.priceRange !== 'all') qs.append('priceRange', params.priceRange);
    if (params.minPrice !== undefined && params.minPrice !== '') qs.append('minPrice', params.minPrice);
    if (params.maxPrice !== undefined && params.maxPrice !== '') qs.append('maxPrice', params.maxPrice);
    if (params.variant) qs.append('variant', params.variant);
    if (params.inStock) qs.append('inStock', 'true');
    if (params.sort && params.sort !== 'featured') qs.append('sort', params.sort);
    if (params.page) qs.append('page', String(params.page));
    if (params.limit) qs.append('limit', String(params.limit));

    const res = await fetch(API_BASE + '/products?' + qs.toString());
    if (!res.ok) {
      const error = new Error('Failed to load products. Please try again.');
      error.status = res.status;
      throw error;
    }
    return res.json();
  },

  async getProductById(id) {
    const res = await fetch(API_BASE + '/products/' + id);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },

  async createProduct(payload) {
    const res = await fetch(API_BASE + '/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to create product');
    }
    return res.json();
  },

  async updateProduct(id, payload) {
    const res = await fetch(API_BASE + '/products/' + id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const error = new Error(err.error || 'Failed to update product');
      error.status = res.status;
      throw error;
    }
    return res.json();
  },

  async deleteProduct(id) {
    const res = await fetch(API_BASE + '/products/' + id, {
      method: 'DELETE',
      headers: getAuthHeader()
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to delete product');
    }
    return res.json();
  },

  async addReview(productId, review) {
    const res = await fetch(API_BASE + '/products/' + productId + '/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(review)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to post review');
    }
    return res.json();
  },

  // Auth
  async getCurrentUser() {
    const res = await fetch(API_BASE + '/auth/me', { headers: getAuthHeader() });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = new Error(data.error || 'Could not verify the signed-in account.');
      error.status = res.status;
      throw error;
    }
    return data;
  },

  async login(email, password) {
    const res = await fetch(API_BASE + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    return data;
  },

  async register(name, email, password) {
    const res = await fetch(API_BASE + '/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  },

  // Wishlist
  async getWishlist() {
    const res = await fetch(API_BASE + '/wishlist', { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to load wishlist');
    return res.json();
  },

  async toggleWishlist(productId) {
    const res = await fetch(API_BASE + '/wishlist/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify({ productId })
    });
    if (!res.ok) throw new Error('Failed to update wishlist');
    return res.json();
  },

  // Coupons
  async applyCoupon(code, subtotal) {
    const res = await fetch(API_BASE + '/coupons/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, subtotal })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Invalid coupon');
    return data;
  },

  // Postal-area lookup
  async lookupPincode(pincode) {
    const res = await fetch(API_BASE + '/shipping/pincode/' + pincode);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Postal lookup failed');
    return data;
  },

  // Demo payment methods
  async getPaymentMethods() {
    const res = await fetch(API_BASE + '/payments/methods');
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Could not load demo payment methods.');
    return data;
  },

  async createPaymentOrder(amount, receipt) {
    const res = await fetch(API_BASE + '/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, receipt })
    });
    if (!res.ok) throw new Error('Failed to create demo payment order');
    return res.json();
  },

  async verifyPayment(payload) {
    const res = await fetch(API_BASE + '/payments/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Demo payment verification failed.');
    return data;
  },

  // Orders
  async placeOrder(orderData) {
    const res = await fetch(API_BASE + '/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(orderData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Order placement failed');
    return data;
  },

  async getOrders() {
    const res = await fetch(API_BASE + '/orders', { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },

  // Newsletter
  async subscribeNewsletter(email) {
    const res = await fetch(API_BASE + '/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Subscription failed');
    return data;
  },

  // Health check
  async getHealth() {
    const res = await fetch(API_BASE + '/health');
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed to check backend health');
    return data;
  },

  // Admin API inspector
  async getStats() {
    const res = await fetch(API_BASE + '/stats', { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

  // Internal helper for authenticated admin calls
  async _adminFetch(path, options = {}) {
    const headers = { ...getAuthHeader(), ...(options.headers || {}) };
    if (options.body && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(API_BASE + path, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = new Error(data.error || 'Admin request failed');
      error.status = res.status;
      throw error;
    }
    return data;
  },

  // Admin Dashboard — Overview
  getAdminOverview() {
    return this._adminFetch('/admin/overview');
  },

  // Admin Dashboard — Customers
  getAdminCustomers(params = {}) {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.status && params.status !== 'all') qs.set('status', params.status);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return this._adminFetch(`/admin/customers?${qs.toString()}`);
  },

  updateCustomerStatus(id, status) {
    return this._adminFetch(`/admin/customers/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  // Admin Dashboard — Demo Orders
  getAdminOrders(params = {}) {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.status && params.status !== 'all') qs.set('status', params.status);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return this._adminFetch(`/admin/orders?${qs.toString()}`);
  },

  updateAdminOrderStatus(orderId, status) {
    return this._adminFetch(`/admin/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  // Admin Dashboard — Inventory Logs & Bulk Management
  getInventoryHistory(params = {}) {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.limit) qs.set('limit', String(params.limit));
    return this._adminFetch(`/admin/inventory/history?${qs.toString()}`);
  },

  bulkUpdateInventory(updates, reason) {
    return this._adminFetch('/admin/inventory/bulk', {
      method: 'PATCH',
      body: JSON.stringify({ updates, reason })
    });
  },

  // Admin Dashboard — Departments & Collections
  getAdminDepartments() {
    return this._adminFetch('/admin/departments');
  },

  createDepartment(payload) {
    return this._adminFetch('/admin/departments', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateDepartment(id, payload) {
    return this._adminFetch(`/admin/departments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
  },

  deleteDepartment(id) {
    return this._adminFetch(`/admin/departments/${id}`, {
      method: 'DELETE'
    });
  },

  getAdminCollections() {
    return this._adminFetch('/admin/collections');
  },

  createCollection(payload) {
    return this._adminFetch('/admin/collections', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateCollection(id, payload) {
    return this._adminFetch(`/admin/collections/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
  },

  deleteCollection(id) {
    return this._adminFetch(`/admin/collections/${id}`, {
      method: 'DELETE'
    });
  },

  assignCollectionProducts(id, productIds) {
    return this._adminFetch(`/admin/collections/${id}/assign`, {
      method: 'POST',
      body: JSON.stringify({ productIds })
    });
  },

  // Admin Dashboard — Backend Monitoring & API Explorer
  getAdminMonitoring() {
    return this._adminFetch('/admin/monitoring');
  }
};
