import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';
import { Logo } from '../components/Logo';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0],
    [slug],
  );

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'shipping' | 'returns'>('specs');

  useEffect(() => {
    setActiveImage(0);
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
    setZoomed(false);
  }, [product]);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const currentPrice = product.price + (selectedVariant.priceDelta ?? 0);
  const oldPrice = product.oldPrice
    ? product.oldPrice + (selectedVariant.priceDelta ?? 0)
    : undefined;
  const discountPct =
    oldPrice && oldPrice > currentPrice
      ? Math.round(((oldPrice - currentPrice) / oldPrice) * 100)
      : null;

  const related = useMemo(
    () => PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3),
    [product],
  );

  const saved = isWishlisted(product.id);

  return (
    <main className="pt-24 md:pt-28 pb-28 md:pb-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Product Page Breadcrumb Header with RedFox Icon */}
        <div className="pb-6 mb-8 border-b border-[#E4DFD8] flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#5F5E5E]">
            <Link to="/" className="hover:text-[#0B0A0A]">
              Home
            </Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category}`} className="hover:text-[#0B0A0A]">
              {product.categoryLabel}
            </Link>
            <span>/</span>
            <span className="text-[#0B0A0A] font-medium truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <Logo variant="icon" tone="dark" className="!h-6" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#5F5E5E]">
              RedFox Studio Spec
            </span>
          </div>
        </div>

        {/* Sticky Split Gallery + Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E4DFD8] bg-[#F2EFEA] cursor-zoom-in"
            >
              <SafeImage
                src={product.images[activeImage]}
                alt={`${product.name} — view ${activeImage + 1}`}
                wrapperClassName="w-full h-full"
                className={`transition-transform duration-500 ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
              />
              <button
                type="button"
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 text-[#0B0A0A] flex items-center justify-center shadow-sm pointer-events-none"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImage(idx);
                    setZoomed(false);
                  }}
                  aria-label={`Select thumbnail ${idx + 1}`}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#901C20] ring-2 ring-[#901C20]/25'
                      : 'border-[#E4DFD8] opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    wrapperClassName="w-full h-full"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#5F5E5E]">
                <span className="uppercase tracking-[0.16em] text-[#901C20] font-semibold">
                  {product.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-num text-[#0B0A0A]">
                  <Star className="w-3.5 h-3.5 fill-[#901C20] text-[#901C20]" />
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0A0A] mt-2 leading-[1.12]">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#0B0A0A]">
                  {formatPKR(currentPrice)}
                </span>
                {oldPrice && (
                  <span className="font-mono-num text-base text-[#5F5E5E] line-through">
                    {formatPKR(oldPrice)}
                  </span>
                )}
                {discountPct && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#901C20]">
                    Save {discountPct}%
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#5F5E5E] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Finish / Size Selector */}
            <div className="pt-5 border-t border-[#E4DFD8]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0A0A] mb-3">
                Finish / Option:{' '}
                <span className="font-normal text-[#5F5E5E]">{selectedVariant.label}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#901C20] bg-[#901C20]/8 text-[#0B0A0A]'
                          : 'border-[#E4DFD8] bg-white text-[#5F5E5E] hover:border-[#0B0A0A]/40'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: variant.swatchHex }}
                      />
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="pt-2 flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E4DFD8] rounded-md bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center hover:bg-[#F2EFEA] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-mono-num w-10 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center hover:bg-[#F2EFEA] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, selectedVariant.id, quantity, true)}
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md rf-gradient-accent text-white text-sm font-semibold tracking-wide shadow-md shadow-[#901C20]/20 cursor-pointer rf-focus-ring"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className="w-12 h-12 rounded-md border border-[#E4DFD8] bg-white hover:border-[#0B0A0A] flex items-center justify-center shrink-0 cursor-pointer rf-focus-ring"
              >
                <Heart
                  className={`w-5 h-5 ${
                    saved ? 'fill-[#901C20] text-[#901C20]' : 'text-[#0B0A0A]'
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#5F5E5E] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#901C20]" />
                Free delivery over Rs. 5,000
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#901C20]" />
                Karachi site support included
              </span>
            </div>

            {/* Technical Details / Shipping / Returns Accordions */}
            <div className="border-t border-[#E4DFD8] divide-y divide-[#E4DFD8]">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'specs' ? 'shipping' : 'specs')
                  }
                  className="w-full py-4 flex items-center justify-between text-left text-sm font-semibold text-[#0B0A0A] cursor-pointer"
                >
                  <span>Technical Specifications</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'specs' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'specs' && (
                  <dl className="pb-4 space-y-2 text-xs sm:text-sm">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4 py-1">
                        <dt className="text-[#5F5E5E]">{spec.label}</dt>
                        <dd className="font-medium text-[#0B0A0A] text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('shipping')}
                  className="w-full py-4 flex items-center justify-between text-left text-sm font-semibold text-[#0B0A0A] cursor-pointer"
                >
                  <span>Karachi &amp; Nationwide Delivery</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <p className="pb-4 text-xs sm:text-sm text-[#5F5E5E] leading-relaxed">
                    In-stock fixtures dispatch from our DHA Phase 8 studio within 24–48 hours
                    across Karachi, and 3–5 working days to Lahore, Islamabad, and Rawalpindi via
                    insured courier.
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('returns')}
                  className="w-full py-4 flex items-center justify-between text-left text-sm font-semibold text-[#0B0A0A] cursor-pointer"
                >
                  <span>14-Day Site Exchange &amp; Warranty</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'returns' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'returns' && (
                  <p className="pb-4 text-xs sm:text-sm text-[#5F5E5E] leading-relaxed">
                    Unused items in original packaging may be exchanged or returned within 14 days.
                    All mechanical mortise hardware and PVD finishes carry our studio replacement
                    guarantee.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#E4DFD8]">
            <h2 className="font-display text-3xl font-semibold text-[#0B0A0A] mb-8">
              Pair With Similar Studio Pieces
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FAF9F7]/95 backdrop-blur-md border-t border-[#E4DFD8] px-4 py-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#5F5E5E] truncate">{product.name}</p>
          <p className="font-mono-num text-sm font-semibold text-[#0B0A0A]">
            {formatPKR(currentPrice)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product, selectedVariant.id, quantity, true)}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-md rf-gradient-accent text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Bag</span>
        </button>
      </div>
    </main>
  );
};
