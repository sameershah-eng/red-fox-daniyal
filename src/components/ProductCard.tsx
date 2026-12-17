import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { formatPKR, type Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [hovered, setHovered] = useState(false);
  const saved = isWishlisted(product.id);

  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] ?? product.images[0];
  const discountPct =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : null;

  return (
    <article
      className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F2EFEA] border border-[#E4DFD8]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full rf-focus-ring"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={primaryImg}
            alt={product.name}
            wrapperClassName="w-full h-full"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Single clean text status marker (no pill cluster) */}
        {(product.badge || discountPct) && (
          <span className="absolute top-3 left-3 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0B0A0A] bg-[#FAF9F7]/92 backdrop-blur-xs px-2.5 py-1 rounded-sm pointer-events-none">
            {discountPct ? `Save ${discountPct}%` : product.badge}
          </span>
        )}

        {/* Wishlist toggle button - 44px touch target */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-full bg-[#FAF9F7]/90 hover:bg-white text-[#0B0A0A] transition-colors shadow-xs rf-focus-ring cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              saved ? 'fill-[#901C20] text-[#901C20]' : 'text-[#0B0A0A]'
            }`}
          />
        </button>

        {/* Quick-Add action */}
        <div className="absolute inset-x-3 bottom-3 flex justify-end md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => addToCart(product, product.variants[0].id, 1, true)}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md bg-[#0B0A0A]/92 hover:bg-[#901C20] text-[#FAF9F7] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors shadow-sm rf-focus-ring cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Clean Product Metadata */}
      <div className="pt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5F5E5E]">
          <span className="uppercase tracking-[0.12em] truncate">{product.categoryLabel}</span>
          <div className="flex items-center gap-1.5 shrink-0" aria-label="Available finishes">
            {product.variants.slice(0, 3).map((v) => (
              <span
                key={v.id}
                title={v.label}
                className="w-2.5 h-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: v.swatchHex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="text-base font-semibold text-[#0B0A0A] hover:text-[#901C20] transition-colors line-clamp-1 rf-focus-ring rounded-xs"
        >
          {product.name}
        </Link>

        <div className="flex items-baseline gap-2.5 pt-0.5">
          <span className="font-mono-num text-[15px] font-medium text-[#0B0A0A]">
            {formatPKR(product.price)}
          </span>
          {product.oldPrice && (
            <span className="font-mono-num text-xs text-[#5F5E5E] line-through">
              {formatPKR(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
