import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { formatPKR, FREE_SHIPPING_THRESHOLD } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';
import { Logo } from './Logo';

export const CartDrawer: React.FC = () => {
  const {
    items,
    itemCount,
    subtotal,
    shippingFee,
    total,
    freeShippingRemaining,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  const freeProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#0B0A0A]/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-in Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full sm:w-[440px] h-full bg-[#FAF9F7] text-[#0B0A0A] flex flex-col shadow-2xl border-l border-[#E4DFD8]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#E4DFD8] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Logo variant="icon" tone="dark" className="!h-7" />
                <div>
                  <h2 className="font-display text-xl font-semibold leading-none">
                    Project Bag
                  </h2>
                  <p className="font-mono-num text-xs text-[#5F5E5E] mt-1">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-[#F2EFEA] transition-colors rf-focus-ring cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {items.length > 0 && (
              <div className="px-5 py-3 bg-[#F2EFEA] border-b border-[#E4DFD8]">
                <div className="flex items-center gap-2 text-xs text-[#0B0A0A]">
                  <Truck className="w-4 h-4 text-[#901C20] shrink-0" />
                  {freeShippingRemaining === 0 ? (
                    <span className="font-medium">
                      Complimentary Karachi &amp; Nationwide dispatch unlocked.
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="font-mono-num font-semibold">
                        {formatPKR(freeShippingRemaining)}
                      </strong>{' '}
                      more for free delivery.
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#E4DFD8] overflow-hidden">
                  <div
                    className="h-full bg-[#901C20] transition-all duration-300"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Item List */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#F2EFEA] border border-[#E4DFD8] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#5F5E5E]" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                    Your project bag is empty
                  </h3>
                  <p className="mt-2 text-sm text-[#5F5E5E] max-w-xs">
                    Explore solid brass hardware, stone vessels, and bespoke joinery crafted for
                    modern Pakistani architecture.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-md rf-gradient-accent text-white text-sm font-medium"
                  >
                    <span>Explore Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4DFD8]">
                  {items.map((line) => (
                    <li
                      key={`${line.productId}-${line.variantId}`}
                      className="py-4 flex gap-4"
                    >
                      <Link
                        to={`/product/${line.product.slug}`}
                        onClick={closeCart}
                        className="w-20 h-20 rounded-md overflow-hidden border border-[#E4DFD8] bg-[#F2EFEA] shrink-0"
                      >
                        <SafeImage
                          src={line.product.images[0]}
                          alt={line.product.name}
                          wrapperClassName="w-full h-full"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to={`/product/${line.product.slug}`}
                              onClick={closeCart}
                              className="text-sm font-semibold text-[#0B0A0A] hover:text-[#901C20] line-clamp-1"
                            >
                              {line.product.name}
                            </Link>
                            <p className="text-xs text-[#5F5E5E] mt-0.5 flex items-center gap-1.5">
                              <span
                                className="inline-block w-2.5 h-2.5 rounded-full border border-black/15"
                                style={{ backgroundColor: line.variant.swatchHex }}
                              />
                              <span className="truncate">{line.variant.label}</span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(line.productId, line.variantId)}
                            aria-label={`Remove ${line.product.name}`}
                            className="p-1.5 text-[#5F5E5E] hover:text-[#901C20] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#E4DFD8] rounded-md bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(line.productId, line.variantId, line.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#0B0A0A] hover:bg-[#F2EFEA] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono-num w-8 text-center text-xs font-medium">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(line.productId, line.variantId, line.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#0B0A0A] hover:bg-[#F2EFEA] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono-num text-sm font-semibold text-[#0B0A0A]">
                            {formatPKR(line.lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#E4DFD8] bg-white space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5F5E5E]">
                    <span>Subtotal</span>
                    <span className="font-mono-num text-[#0B0A0A]">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5F5E5E]">
                    <span>Delivery</span>
                    <span className="font-mono-num text-[#0B0A0A]">
                      {shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E4DFD8] text-base font-semibold text-[#0B0A0A]">
                    <span>Estimated Total</span>
                    <span className="font-mono-num">{formatPKR(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-md border border-[#E4DFD8] text-sm font-medium text-[#0B0A0A] hover:bg-[#F2EFEA] transition-colors whitespace-nowrap"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-md rf-gradient-accent text-white text-sm font-medium transition-opacity whitespace-nowrap"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
