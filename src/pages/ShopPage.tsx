import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  formatPKR,
  PRODUCTS,
  type ProductCategoryId,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-15000', label: 'Under Rs. 15,000' },
  { id: '15000-40000', label: 'Rs. 15,000 – 40,000' },
  { id: 'above-40000', label: 'Above Rs. 40,000' },
] as const;

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useStore();

  const initialCategory = searchParams.get('category') as ProductCategoryId | null;
  const initialQuery = searchParams.get('q') ?? '';
  const initialWishlistOnly = searchParams.get('wishlist') === '1';
  const initialSort = (searchParams.get('sort') as SortOption | null) ?? 'featured';

  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>(
    initialCategory && CATEGORIES.some((c) => c.id === initialCategory)
      ? initialCategory
      : 'all',
  );
  const [priceRange, setPriceRange] = useState<string>('all');
  const [badgeFilter, setBadgeFilter] = useState<string>('all');
  const [wishlistOnly, setWishlistOnly] = useState<boolean>(initialWishlistOnly);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [searchText, setSearchText] = useState<string>(initialQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category') as ProductCategoryId | null;
    setSelectedCategory(
      cat && CATEGORIES.some((c) => c.id === cat) ? cat : 'all',
    );
    const q = searchParams.get('q');
    if (q !== null) setSearchText(q);
    setWishlistOnly(searchParams.get('wishlist') === '1');
    const sort = searchParams.get('sort') as SortOption | null;
    if (sort) setSortBy(sort);
  }, [searchParams]);

  const selectCategory = (cat: ProductCategoryId | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setPriceRange('all');
    setBadgeFilter('all');
    setWishlistOnly(false);
    setSearchText('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (wishlistOnly && !wishlist.includes(product.id)) return false;
      if (badgeFilter !== 'all' && product.badge !== badgeFilter) return false;

      if (priceRange === 'under-15000' && product.price >= 15000) return false;
      if (priceRange === '15000-40000' && (product.price < 15000 || product.price > 40000))
        return false;
      if (priceRange === 'above-40000' && product.price <= 40000) return false;

      if (q) {
        const hay =
          `${product.name} ${product.categoryLabel} ${product.shortNote} ${product.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedCategory, priceRange, badgeFilter, wishlistOnly, searchText, sortBy, wishlist]);

  const filterSidebarContent = (
    <div className="space-y-7">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0A0A] mb-3">
          Price Range (PKR)
        </h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex items-center gap-2.5 text-sm text-[#0B0A0A]/85 cursor-pointer py-1"
            >
              <input
                type="radio"
                name="price-range"
                checked={priceRange === range.id}
                onChange={() => setPriceRange(range.id)}
                className="accent-[#901C20] w-4 h-4"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E4DFD8]">
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0A0A] mb-3">
          Collection Tags
        </h3>
        <div className="space-y-2">
          {['all', 'New', 'Best Seller', 'Sale'].map((tag) => (
            <label
              key={tag}
              className="flex items-center gap-2.5 text-sm text-[#0B0A0A]/85 cursor-pointer py-1"
            >
              <input
                type="radio"
                name="badge-filter"
                checked={badgeFilter === tag}
                onChange={() => setBadgeFilter(tag)}
                className="accent-[#901C20] w-4 h-4"
              />
              <span>{tag === 'all' ? 'All Items' : tag}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E4DFD8]">
        <label className="flex items-center justify-between gap-3 text-sm font-medium text-[#0B0A0A] cursor-pointer py-1">
          <span>Saved Wishlist Only ({wishlist.length})</span>
          <input
            type="checkbox"
            checked={wishlistOnly}
            onChange={(e) => setWishlistOnly(e.target.checked)}
            className="accent-[#901C20] w-4 h-4"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={resetAllFilters}
        className="w-full min-h-[42px] rounded-md border border-[#E4DFD8] text-xs font-semibold uppercase tracking-wider text-[#0B0A0A] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="pb-8 border-b border-[#E4DFD8] flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#901C20]">
              RedFox Catalog · PKR
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B0A0A] mt-2">
              Architectural Fixtures &amp; Interiors
            </h1>
            <p className="mt-2 text-sm text-[#5F5E5E] max-w-xl">
              Complimentary delivery across Karachi &amp; nationwide on orders above{' '}
              <span className="font-mono-num font-medium text-[#0B0A0A]">
                {formatPKR(5000)}
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Filter by keyword..."
              aria-label="Filter catalog by keyword"
              className="min-h-[42px] px-3.5 rounded-md border border-[#E4DFD8] bg-white text-sm text-[#0B0A0A] placeholder:text-[#5F5E5E]/70 focus:outline-none focus:border-[#901C20] w-full sm:w-56"
            />
          </div>
        </div>

        {/* Category Tabs + Mobile Filter Button + Sort */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E4DFD8]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => selectCategory('all')}
              className={`min-h-[40px] px-4 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0B0A0A] text-white'
                  : 'bg-[#F2EFEA] text-[#0B0A0A] hover:bg-[#E4DFD8]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.id)}
                className={`min-h-[40px] px-4 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#901C20] text-white'
                    : 'bg-[#F2EFEA] text-[#0B0A0A] hover:bg-[#E4DFD8]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 min-h-[42px] px-4 rounded-md border border-[#E4DFD8] bg-white text-xs font-semibold text-[#0B0A0A] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#901C20]" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#5F5E5E] whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[42px] px-3 rounded-md border border-[#E4DFD8] bg-white text-xs font-medium text-[#0B0A0A] focus:outline-none focus:border-[#901C20]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid + Desktop Sidebar */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 p-6 rounded-xl bg-white border border-[#E4DFD8]">
              {filterSidebarContent}
            </div>
          </aside>

          <div className="lg:col-span-9">
            <p className="text-xs text-[#5F5E5E] mb-5 font-mono-num">
              Showing {filteredProducts.length} of {PRODUCTS.length} studio pieces
            </p>

            {filteredProducts.length === 0 ? (
              <div className="py-16 px-6 text-center rounded-xl bg-white border border-[#E4DFD8]">
                <h2 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                  No architectural pieces matched
                </h2>
                <p className="mt-2 text-sm text-[#5F5E5E]">
                  Try clearing your active filters or search terms.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 inline-flex items-center justify-center min-h-[44px] px-6 rounded-md rf-gradient-accent text-white text-sm font-medium cursor-pointer"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-[#0B0A0A]/60"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-h-[82vh] overflow-y-auto rounded-t-2xl bg-[#FAF9F7] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E4DFD8]">
                <h2 className="font-display text-2xl font-semibold">Refine Catalog</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="w-10 h-10 rounded-full hover:bg-[#F2EFEA] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {filterSidebarContent}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-6 w-full min-h-[46px] rounded-md rf-gradient-accent text-white text-sm font-semibold cursor-pointer"
              >
                View {filteredProducts.length} Results
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};
