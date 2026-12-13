import React, { useState, useEffect, useRef } from 'react';
import { api } from './services/api';
import { DEPARTMENTS, CURATED_COLLECTIONS } from './config/taxonomy';
import { Navbar } from './components/Navbar';
import { CategoryBar } from './components/CategoryBar';
import { HeroBanner } from './components/HeroBanner';
import { DepartmentGrid } from './components/DepartmentGrid';
import { CuratedCollections } from './components/CuratedCollections';
import { ProductSectionRow } from './components/ProductSectionRow';
import { FlashDeals } from './components/FlashDeals';
import { RecommendedCategories } from './components/RecommendedCategories';
import { RecentlyViewed } from './components/RecentlyViewed';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { WishlistModal } from './components/WishlistModal';
import { OrdersModal } from './components/OrdersModal';
import { SellerModal } from './components/SellerModal';
import { ApiDrawer } from './components/ApiDrawer';
import { ComparePanel } from './components/ComparePanel';
import { useCart } from './context/CartContext';

const PAGE_SIZE = 16;

function readStoredProducts(key, limit) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(value)) return [];
    return value
      .filter(item => item && Number.isSafeInteger(Number(item.id)) && Number(item.id) > 0)
      .slice(0, limit);
  } catch {
    return [];
  }
}

export function App() {
  const { addToCart } = useCart();

  // Dynamic taxonomy with live counts from backend
  const [departments, setDepartments] = useState(DEPARTMENTS);
  const [collections, setCollections] = useState(CURATED_COLLECTIONS);
  const [brands, setBrands] = useState([]);

  // Homepage showcase shelves (independently fetched so homepage stays rich regardless of catalog filters)
  const [showcaseProducts, setShowcaseProducts] = useState([]);

  // Main filtered catalog state
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState('');

  // Initial URL parameters
  const initialParams = new URLSearchParams(window.location.search);
  const initialDept = initialParams.get('department') || 'All';
  const initialCol = initialParams.get('collection') || null;
  const initialSearch = initialParams.get('search') || '';
  const initialProductId = initialParams.get('product');

  // Filters & Search
  const [selectedCategory, setSelectedCategory] = useState(initialDept);
  const [selectedCollection, setSelectedCollection] = useState(initialCol);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [activeSearchQuery, setActiveSearchQuery] = useState(initialSearch);
  const [priceFilter, setPriceFilter] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [variantFilter, setVariantFilter] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortSelect, setSortSelect] = useState('featured');
  const [flashOnly, setFlashOnly] = useState(false);
  const [sectionFilter, setSectionFilter] = useState(null);
  const [catalogTitle, setCatalogTitle] = useState(
    initialSearch
      ? `Search results for "${initialSearch}"`
      : initialCol
        ? initialCol
        : initialDept !== 'All'
          ? `${initialDept} Department`
          : 'All Sample Products'
  );

  const productRequestId = useRef(0);

  // Browser-local Recently Viewed & Compare
  const [recentProducts, setRecentProducts] = useState(() => readStoredProducts('nx_recently_viewed', 6));
  const [compareProducts, setCompareProducts] = useState(() => readStoredProducts('nx_compare', 3));
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Modals & Views
  const [activeProductDetail, setActiveProductDetail] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isServerDrawerOpen, setIsServerDrawerOpen] = useState(false);

  // Save local history
  useEffect(() => {
    try {
      localStorage.setItem('nx_recently_viewed', JSON.stringify(recentProducts));
    } catch {
      /* ignore */
    }
  }, [recentProducts]);

  useEffect(() => {
    try {
      localStorage.setItem('nx_compare', JSON.stringify(compareProducts));
    } catch {
      /* ignore */
    }
  }, [compareProducts]);

  // Load centralized taxonomy & homepage showcase items once (and refresh when admin modifies catalog)
  const refreshTaxonomyAndShowcases = async () => {
    try {
      const [taxData, allData] = await Promise.all([
        api.getTaxonomy(),
        api.getProducts({ sort: 'featured' })
      ]);
      if (Array.isArray(taxData.departments)) setDepartments(taxData.departments);
      if (Array.isArray(taxData.collections)) setCollections(taxData.collections);
      if (Array.isArray(taxData.brands)) setBrands(taxData.brands);
      setShowcaseProducts(allData.products || []);
    } catch (err) {
      console.error('Failed to load taxonomy/showcase data:', err);
    }
  };

  useEffect(() => {
    refreshTaxonomyAndShowcases();
  }, []);

  // Open product from URL ?product=ID if present
  useEffect(() => {
    if (initialProductId) {
      api.getProductById(initialProductId)
        .then(prod => setActiveProductDetail(prod))
        .catch(() => {});
    }
  }, []);

  // Keep SEO page title & URL synchronized
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeProductDetail) {
      document.title = `${activeProductDetail.title} — NEXORA.in`;
      params.set('product', String(activeProductDetail.id));
    } else {
      if (selectedCategory !== 'All') params.set('department', selectedCategory);
      if (selectedCollection) params.set('collection', selectedCollection);
      if (activeSearchQuery) params.set('search', activeSearchQuery);

      if (selectedCollection) {
        document.title = `${selectedCollection} Collection — NEXORA.in`;
      } else if (selectedCategory !== 'All') {
        document.title = `${selectedCategory} — NEXORA.in`;
      } else if (activeSearchQuery) {
        document.title = `Search "${activeSearchQuery}" — NEXORA.in`;
      } else {
        document.title = 'NEXORA.in — Modern Indian Multi-Category Marketplace Demo';
      }
    }

    const nextQs = params.toString();
    const nextUrl = nextQs ? `${window.location.pathname}?${nextQs}` : window.location.pathname;
    window.history.replaceState({}, '', nextUrl);
  }, [activeProductDetail, selectedCategory, selectedCollection, activeSearchQuery]);

  // Fetch filtered catalog page 1 whenever filters change
  const fetchProducts = async (targetPage = 1, append = false) => {
    const requestId = ++productRequestId.current;
    try {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setLoadError('');

      const data = await api.getProducts({
        category: selectedCategory,
        collection: selectedCollection,
        brand: selectedBrand,
        flashOnly,
        section: sectionFilter,
        search: activeSearchQuery,
        priceRange: priceFilter,
        minPrice,
        maxPrice,
        variant: variantFilter.trim(),
        inStock: inStockOnly,
        sort: sortSelect,
        page: targetPage,
        limit: PAGE_SIZE
      });

      if (requestId === productRequestId.current) {
        const fetched = data.products || [];
        setProducts(prev => (append ? [...prev, ...fetched] : fetched));
        setTotalProducts(Number(data.total ?? fetched.length));
        setHasMore(Boolean(data.hasMore));
        setPage(targetPage);
      }
    } catch (err) {
      if (requestId === productRequestId.current) {
        console.error('Failed to load products from API:', err);
        setLoadError(err.message || 'We could not load the catalogue. Please try again.');
      }
    } finally {
      if (requestId === productRequestId.current) {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  };

  useEffect(() => {
    fetchProducts(1, false);
  }, [
    selectedCategory,
    selectedCollection,
    selectedBrand,
    flashOnly,
    sectionFilter,
    activeSearchQuery,
    priceFilter,
    minPrice,
    maxPrice,
    variantFilter,
    inStockOnly,
    sortSelect
  ]);

  const scrollToCatalog = () => {
    setTimeout(() => {
      document.getElementById('catalogAnchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const scrollToCollections = () => {
    setActiveProductDetail(null);
    setTimeout(() => {
      document.getElementById('collectionsAnchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleClearFilters = () => {
    setActiveProductDetail(null);
    setSelectedCategory('All');
    setSelectedCollection(null);
    setSelectedBrand('All');
    setFlashOnly(false);
    setSectionFilter(null);
    setSearchQuery('');
    setActiveSearchQuery('');
    setPriceFilter('all');
    setMinPrice('');
    setMaxPrice('');
    setVariantFilter('');
    setInStockOnly(false);
    setSortSelect('featured');
    setCatalogTitle('All Sample Products');
  };

  const handleResetHome = () => {
    handleClearFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat) => {
    setActiveProductDetail(null);
    setSelectedCategory(cat);
    setSelectedCollection(null);
    setFlashOnly(false);
    setSectionFilter(null);
    setSearchQuery('');
    setActiveSearchQuery('');
    setCatalogTitle(cat === 'All' ? 'All Sample Products' : `${cat} Department`);
    scrollToCatalog();
  };

  const handleSelectCollection = (colName) => {
    setActiveProductDetail(null);
    setSelectedCollection(colName);
    setSelectedCategory('All');
    setFlashOnly(false);
    setSectionFilter(null);
    setSearchQuery('');
    setActiveSearchQuery('');
    setCatalogTitle(colName ? `${colName} Collection` : 'All Sample Products');
    scrollToCatalog();
  };

  const handleSelectSection = (sectionKey, title) => {
    setActiveProductDetail(null);
    setSelectedCategory('All');
    setSelectedCollection(null);
    setFlashOnly(sectionKey === 'offers');
    setSectionFilter(sectionKey);
    setSearchQuery('');
    setActiveSearchQuery('');
    setCatalogTitle(title);
    scrollToCatalog();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveProductDetail(null);
    const query = searchQuery.trim();
    setSectionFilter(null);
    setFlashOnly(false);
    setActiveSearchQuery(query);
    setCatalogTitle(query ? `Search results for "${query}"` : 'All Sample Products');
    scrollToCatalog();
  };

  const openProductDetails = (product) => {
    setActiveProductDetail(product);
    setRecentProducts(prev => [
      product,
      ...prev.filter(item => Number(item.id) !== Number(product.id))
    ].slice(0, 6));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductById = async (id) => {
    try {
      const prod = await api.getProductById(id);
      openProductDetails(prod);
    } catch (err) {
      console.error('Could not open product:', err);
    }
  };

  const toggleCompareProduct = (product) => {
    const alreadySelected = compareProducts.some(item => Number(item.id) === Number(product.id));
    if (alreadySelected) {
      setCompareProducts(prev => prev.filter(item => Number(item.id) !== Number(product.id)));
      return;
    }
    if (compareProducts.length >= 3) {
      window.alert('You can compare up to 3 products at a time. Remove one product to add another.');
      return;
    }
    setCompareProducts(prev => [...prev, product]);
  };

  const handleBuyNow = (product, variant, qty = 1) => {
    addToCart(product, variant, qty);
    setIsCheckoutModalOpen(true);
  };

  const handleOrderPlaced = (order) => {
    alert(
      `Demo Order Recorded!\nReference: ${order.orderId}\nPayment Mode: ${order.paymentMethod}\nNote: Portfolio simulation only — no real payment or delivery is arranged.`
    );
    setIsOrdersModalOpen(true);
  };

  // Showcase slices derived from complete catalog
  const trendingList = showcaseProducts.filter(p => p.isTrending);
  const newArrivalsList = showcaseProducts.filter(p => p.isNewArrival);
  const featuredList = showcaseProducts.filter(p => p.isFeatured);
  const offersList = showcaseProducts.filter(p => p.flashDeal);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        departments={departments}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onSelectCollection={handleSelectCollection}
        onOpenProductById={openProductById}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onResetHome={handleResetHome}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenOrders={() => setIsOrdersModalOpen(true)}
        onOpenSeller={() => setIsSellerModalOpen(true)}
        onToggleServerDrawer={() => setIsServerDrawerOpen(prev => !prev)}
      />

      <CategoryBar
        departments={departments}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onSelectFlashDeals={() => handleSelectSection('offers', 'Special Sample Offers')}
        onOpenSeller={() => setIsSellerModalOpen(true)}
        onBrowseCollections={scrollToCollections}
      />

      {activeProductDetail ? (
        <ProductDetailModal
          product={activeProductDetail}
          onClose={() => setActiveProductDetail(null)}
          onBuyNow={handleBuyNow}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onSelectCollection={handleSelectCollection}
          onOpenProduct={openProductDetails}
          isCompared={compareProducts.some(item => Number(item.id) === Number(activeProductDetail.id))}
          onToggleCompare={toggleCompareProduct}
        />
      ) : (
        <div className="flex-1">
          {/* C. Hero Carousel */}
          <HeroBanner
            onShopFlashDeals={() => handleSelectSection('offers', 'Special Sample Offers')}
            onExploreCatalog={scrollToCatalog}
            onBrowseCollections={scrollToCollections}
            onSelectCollection={handleSelectCollection}
          />

          {/* D. Shop by Department (11 Departments) */}
          <DepartmentGrid
            departments={departments}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            onResetCategory={() => handleSelectCategory('All')}
          />

          {/* E. Curated Collections (16 Collections) */}
          <CuratedCollections
            collections={collections}
            selectedCollection={selectedCollection}
            onSelectCollection={handleSelectCollection}
          />

          {/* F. Trending Products */}
          <ProductSectionRow
            id="trendingHeading"
            badge="Trending Now"
            badgeColor="bg-orange-50 text-orange-700"
            title="Trending Sample Products"
            subtitle="Popular picks across smartphones, sneakers, keyboards & fitness gear"
            products={trendingList}
            onOpenProductDetail={openProductDetails}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            compareProducts={compareProducts}
            onToggleCompare={toggleCompareProduct}
            onViewAll={() => handleSelectSection('trending', 'Trending Sample Products')}
          />

          {/* G. New Arrivals */}
          <ProductSectionRow
            id="newArrivalsHeading"
            badge="Just Added"
            badgeColor="bg-cyan-50 text-cyan-700"
            title="New Sample Arrivals"
            subtitle="Fresh additions across laptops, beauty, kids STEM kits & travel gear"
            products={newArrivalsList}
            onOpenProductDetail={openProductDetails}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            compareProducts={compareProducts}
            onToggleCompare={toggleCompareProduct}
            onViewAll={() => handleSelectSection('new_arrival', 'New Sample Arrivals')}
          />

          {/* H. Featured Products */}
          <ProductSectionRow
            id="featuredHeading"
            badge="Editor's Pick"
            badgeColor="bg-indigo-50 text-indigo-700"
            title="Featured Products"
            subtitle="Flagship tech, ergonomic accessories, and home upgrades"
            products={featuredList}
            onOpenProductDetail={openProductDetails}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            compareProducts={compareProducts}
            onToggleCompare={toggleCompareProduct}
            onViewAll={() => handleSelectSection('featured', 'Featured Sample Products')}
          />

          {/* I. Special Sample Offers */}
          <FlashDeals
            deals={offersList}
            onOpenProductDetail={openProductDetails}
            onViewAllOffers={() => handleSelectSection('offers', 'Special Sample Offers')}
          />

          {/* J. Recommended Categories */}
          <RecommendedCategories
            departments={departments}
            onSelectCategory={handleSelectCategory}
            onSelectCollection={handleSelectCollection}
          />

          {/* K. Recently Viewed */}
          <RecentlyViewed
            products={recentProducts}
            onOpenProduct={openProductDetails}
            onClear={() => setRecentProducts([])}
          />

          {/* Main Searchable & Filterable Product Catalogue */}
          <ProductCatalog
            catalogTitle={catalogTitle}
            products={products}
            totalProducts={totalProducts}
            hasMore={hasMore}
            loadingMore={loadingMore}
            onLoadMore={() => fetchProducts(page + 1, true)}
            loading={loading}
            error={loadError}
            onRetry={() => fetchProducts(1, false)}
            onClearFilters={handleClearFilters}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            departments={departments}
            collections={collections}
            brands={brands}
            selectedCategory={selectedCategory}
            onChangeCategory={handleSelectCategory}
            selectedCollection={selectedCollection}
            onChangeCollection={handleSelectCollection}
            selectedBrand={selectedBrand}
            onChangeBrand={setSelectedBrand}
            priceFilter={priceFilter}
            onChangePriceFilter={setPriceFilter}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onChangeMinPrice={setMinPrice}
            onChangeMaxPrice={setMaxPrice}
            variantFilter={variantFilter}
            onChangeVariantFilter={setVariantFilter}
            inStockOnly={inStockOnly}
            onChangeInStockOnly={setInStockOnly}
            sortSelect={sortSelect}
            onChangeSort={setSortSelect}
            onOpenProductDetail={openProductDetails}
            compareProducts={compareProducts}
            onToggleCompare={toggleCompareProduct}
          />

          {/* L. Newsletter Section */}
          <NewsletterSection />
        </div>
      )}

      {/* M. Professional Footer */}
      <Footer
        departments={departments}
        collections={collections}
        onSelectCategory={handleSelectCategory}
        onSelectCollection={handleSelectCollection}
      />

      <CartDrawer onProceedToCheckout={() => setIsCheckoutModalOpen(true)} />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        onOrderPlaced={handleOrderPlaced}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      <WishlistModal />

      <OrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
      />

      <SellerModal
        isOpen={isSellerModalOpen}
        onClose={() => setIsSellerModalOpen(false)}
        onProductPublished={() => {
          refreshTaxonomyAndShowcases();
          fetchProducts(1, false);
        }}
      />

      <ApiDrawer
        isOpen={isServerDrawerOpen}
        onClose={() => setIsServerDrawerOpen(false)}
      />

      <ComparePanel
        items={compareProducts}
        isOpen={isCompareOpen}
        onOpen={() => setIsCompareOpen(true)}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) => setCompareProducts(prev => prev.filter(item => Number(item.id) !== Number(id)))}
        onClear={() => {
          setCompareProducts([]);
          setIsCompareOpen(false);
        }}
      />
    </div>
  );
}
