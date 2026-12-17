import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.shortNote.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed),
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B0A0A]/65 backdrop-blur-sm pt-16 sm:pt-24 px-4"
          onClick={closeSearch}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-[#FAF9F7] border border-[#E4DFD8] shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Search RedFox catalog"
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E4DFD8]"
            >
              <Search className="w-5 h-5 text-[#901C20] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brass hardware, travertine basins, Burma teak..."
                className="w-full bg-transparent text-sm sm:text-base text-[#0B0A0A] placeholder:text-[#5F5E5E]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#F2EFEA] text-[#0B0A0A] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            <div className="p-4 sm:p-5 max-h-[65vh] overflow-y-auto">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#5F5E5E] mb-3">
                {query.trim() ? `Results (${results.length})` : 'Popular Studio Pieces'}
              </p>

              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#5F5E5E]">
                    No fixtures matched &ldquo;{query}&rdquo;.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeSearch}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#901C20]"
                  >
                    <span>Browse Full Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#E4DFD8]">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-4 py-3 hover:bg-[#F2EFEA]/70 -mx-2 px-2 rounded-md transition-colors"
                    >
                      <SafeImage
                        src={product.images[0]}
                        alt={product.name}
                        wrapperClassName="w-16 h-12 rounded-md shrink-0 border border-[#E4DFD8]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#0B0A0A] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#5F5E5E] truncate">{product.categoryLabel}</p>
                      </div>
                      <span className="font-mono-num text-sm font-medium text-[#0B0A0A] shrink-0">
                        {formatPKR(product.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
