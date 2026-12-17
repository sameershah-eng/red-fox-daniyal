import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { formatPKR, FREE_SHIPPING_THRESHOLD } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

export const CartPage: React.FC = () => {
  const {
    items,
    subtotal,
    shippingFee,
    total,
    freeShippingRemaining,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const freeProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-[#E4DFD8] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#901C20]">
              RedFox Order Review
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B0A0A] mt-2">
              Project Bag
            </h1>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium text-[#5F5E5E] hover:text-[#901C20] underline underline-offset-4 cursor-pointer"
            >
              Clear All Items
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F2EFEA] border border-[#E4DFD8] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-7 h-7 text-[#5F5E5E]" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#0B0A0A]">
              Your bag is currently empty
            </h2>
            <p className="mt-3 text-sm text-[#5F5E5E]">
              Browse solid brass hardware, stone vessels, luminaires, and Burma teak joinery for
              your project.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 min-h-[46px] px-7 rounded-md rf-gradient-accent text-white text-sm font-semibold"
            >
              <span>Explore Shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="p-4 sm:p-5 rounded-xl bg-[#F2EFEA] border border-[#E4DFD8]">
                <div className="flex items-center gap-2.5 text-sm text-[#0B0A0A]">
                  <Truck className="w-4 h-4 text-[#901C20] shrink-0" />
                  {freeShippingRemaining === 0 ? (
                    <span className="font-medium">
                      Your order qualifies for free Karachi &amp; nationwide delivery.
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="font-mono-num">
                        {formatPKR(freeShippingRemaining)}
                      </strong>{' '}
                      more to unlock complimentary delivery.
                    </span>
                  )}
                </div>
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#E4DFD8] overflow-hidden">
                  <div
                    className="h-full bg-[#901C20] transition-all duration-300"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#E4DFD8] divide-y divide-[#E4DFD8]">
                {items.map((line) => (
                  <div
                    key={`${line.productId}-${line.variantId}`}
                    className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                  >
                    <Link
                      to={`/product/${line.product.slug}`}
                      className="w-full sm:w-28 aspect-[4/3] rounded-lg overflow-hidden border border-[#E4DFD8] bg-[#F2EFEA] shrink-0"
                    >
                      <SafeImage
                        src={line.product.images[0]}
                        alt={line.product.name}
                        wrapperClassName="w-full h-full"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#5F5E5E]">
                        {line.product.categoryLabel}
                      </p>
                      <Link
                        to={`/product/${line.product.slug}`}
                        className="text-base font-semibold text-[#0B0A0A] hover:text-[#901C20] block mt-0.5"
                      >
                        {line.product.name}
                      </Link>
                      <p className="text-xs text-[#5F5E5E] mt-1 flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: line.variant.swatchHex }}
                        />
                        <span>{line.variant.label}</span>
                        <span>·</span>
                        <span className="font-mono-num">{formatPKR(line.unitPrice)} each</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5">
                      <div className="inline-flex items-center border border-[#E4DFD8] rounded-md bg-[#FAF9F7]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(line.productId, line.variantId, line.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#E4DFD8]/50 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono-num w-9 text-center text-xs font-semibold">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(line.productId, line.variantId, line.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#E4DFD8]/50 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono-num text-base font-semibold text-[#0B0A0A] min-w-[96px] text-right">
                        {formatPKR(line.lineTotal)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(line.productId, line.variantId)}
                        aria-label={`Remove ${line.product.name}`}
                        className="p-2 text-[#5F5E5E] hover:text-[#901C20] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-xl bg-white border border-[#E4DFD8] p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                Order Summary
              </h2>
              <div className="space-y-2.5 text-sm border-t border-[#E4DFD8] pt-4">
                <div className="flex justify-between text-[#5F5E5E]">
                  <span>Subtotal</span>
                  <span className="font-mono-num text-[#0B0A0A]">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#5F5E5E]">
                  <span>Delivery</span>
                  <span className="font-mono-num text-[#0B0A0A]">
                    {shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#E4DFD8] text-base font-semibold text-[#0B0A0A]">
                  <span>Total</span>
                  <span className="font-mono-num">{formatPKR(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-md rf-gradient-accent text-white text-sm font-semibold"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/shop"
                className="block text-center text-xs font-medium text-[#5F5E5E] hover:text-[#0B0A0A]"
              >
                Continue Browsing Catalog
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};
