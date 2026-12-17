import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { formatPKR } from '../data/products';
import { useStore, type PopulatedCartLine } from '../context/StoreContext';
import { Logo } from '../components/Logo';
import { SafeImage } from '../components/SafeImage';

interface OrderReceipt {
  orderId: string;
  customerName: string;
  city: string;
  address: string;
  paymentMethod: string;
  items: PopulatedCartLine[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, shippingFee, total, clearCart } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Karachi');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'ibft' | 'card'>('cod');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderNum = `RF-${Math.floor(1040 + Math.random() * 8900)}`;
    setReceipt({
      orderId: orderNum,
      customerName: fullName.trim(),
      city,
      address: address.trim(),
      paymentMethod:
        paymentMethod === 'cod'
          ? 'Cash on Delivery (COD)'
          : paymentMethod === 'ibft'
            ? 'Bank Transfer (IBFT)'
            : 'Card on Site / POS',
      items: [...items],
      subtotal,
      shippingFee,
      total,
    });
    clearCart();
  };

  if (receipt) {
    return (
      <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7] min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl bg-white border border-[#E4DFD8] p-7 sm:p-10 shadow-sm"
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#E4DFD8]">
              <Logo variant="full" tone="dark" />
              <span className="font-mono-num text-xs font-semibold text-[#901C20]">
                {receipt.orderId}
              </span>
            </div>

            <div className="py-7 text-center">
              <div className="w-14 h-14 rounded-full bg-[#901C20]/10 text-[#901C20] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0A0A]">
                Order {receipt.orderId} Confirmed
              </h1>
              <p className="mt-2 text-sm text-[#5F5E5E]">
                Thank you, {receipt.customerName}. Our Karachi dispatch coordinator will confirm
                delivery timing shortly.
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF9F7] border border-[#E4DFD8] p-5 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#5F5E5E]">Deliver To</span>
                <span className="font-medium text-[#0B0A0A] text-right">
                  {receipt.address}, {receipt.city}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5F5E5E]">Payment Method</span>
                <span className="font-medium text-[#0B0A0A]">{receipt.paymentMethod}</span>
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#E4DFD8]">
              {receipt.items.map((line) => (
                <div
                  key={`${line.productId}-${line.variantId}`}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#0B0A0A]">
                      {line.product.name} × {line.quantity}
                    </p>
                    <p className="text-xs text-[#5F5E5E]">{line.variant.label}</p>
                  </div>
                  <span className="font-mono-num font-medium">{formatPKR(line.lineTotal)}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#E4DFD8] space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5F5E5E]">
                <span>Subtotal</span>
                <span className="font-mono-num">{formatPKR(receipt.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5F5E5E]">
                <span>Delivery</span>
                <span className="font-mono-num">
                  {receipt.shippingFee === 0 ? 'Free' : formatPKR(receipt.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-semibold text-[#0B0A0A]">
                <span>Total Due</span>
                <span className="font-mono-num">{formatPKR(receipt.total)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/shop"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] rounded-md rf-gradient-accent text-white text-sm font-semibold"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/"
                className="flex-1 inline-flex items-center justify-center min-h-[46px] rounded-md border border-[#E4DFD8] text-sm font-medium text-[#0B0A0A] hover:bg-[#F2EFEA]"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Checkout Header with RedFox Logo */}
        <div className="pb-6 mb-8 border-b border-[#E4DFD8] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo variant="full" tone="dark" />
            <div className="h-6 w-[1px] bg-[#E4DFD8] hidden sm:block" />
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B0A0A]">
              Client Checkout
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#5F5E5E]">
            <Lock className="w-3.5 h-3.5 text-[#901C20]" />
            Direct Studio Order Reservation
          </span>
        </div>

        {items.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <h2 className="font-display text-3xl font-semibold text-[#0B0A0A]">
              No items ready for checkout
            </h2>
            <p className="mt-2 text-sm text-[#5F5E5E]">
              Add architectural hardware or interior pieces to your bag first.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 min-h-[46px] px-6 rounded-md rf-gradient-accent text-white text-sm font-semibold"
            >
              <span>Return to Shop</span>
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            {/* Form Inputs */}
            <div className="lg:col-span-7 space-y-6">
              <section className="rounded-xl bg-white border border-[#E4DFD8] p-6 sm:p-7 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                  01. Contact &amp; Site Delivery
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="chk-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="chk-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm font-mono-num focus:outline-none focus:border-[#901C20]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="chk-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@domain.pk"
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="chk-city"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                    >
                      City
                    </label>
                    <select
                      id="chk-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                    >
                      <option value="Karachi">Karachi (Studio Express)</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Multan">Multan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="chk-address"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                  >
                    Street / Plot / DHA Phase Address
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Plot #, Street, Defence Phase 8 / Clifton"
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chk-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                  >
                    Site Supervisor / Delivery Note (Optional)
                  </label>
                  <textarea
                    id="chk-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Gate entry instructions or site contact..."
                    className="w-full p-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                  />
                </div>
              </section>

              <section className="rounded-xl bg-white border border-[#E4DFD8] p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                  02. Payment Preference
                </h2>
                <div className="space-y-2.5">
                  {[
                    {
                      id: 'cod' as const,
                      title: 'Cash on Delivery (COD)',
                      desc: 'Pay in PKR upon verified inspection at your residence or site.',
                    },
                    {
                      id: 'ibft' as const,
                      title: 'Bank Transfer (IBFT / RAAST)',
                      desc: 'RedFox corporate account details shared immediately upon order confirmation.',
                    },
                    {
                      id: 'card' as const,
                      title: 'Card on Delivery (Karachi POS)',
                      desc: 'Visa or Mastercard swipe via our courier terminal in Karachi.',
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                        paymentMethod === opt.id
                          ? 'border-[#901C20] bg-[#901C20]/5'
                          : 'border-[#E4DFD8] bg-[#FAF9F7]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === opt.id}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 accent-[#901C20]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#0B0A0A]">{opt.title}</p>
                        <p className="text-xs text-[#5F5E5E] mt-0.5">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </section>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-xl bg-white border border-[#E4DFD8] p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                Order Summary
              </h2>

              <div className="divide-y divide-[#E4DFD8] max-h-[320px] overflow-y-auto pr-1">
                {items.map((line) => (
                  <div
                    key={`${line.productId}-${line.variantId}`}
                    className="py-3 flex items-center gap-3.5"
                  >
                    <SafeImage
                      src={line.product.images[0]}
                      alt={line.product.name}
                      wrapperClassName="w-16 h-14 rounded-md border border-[#E4DFD8] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0B0A0A] truncate">
                        {line.product.name}
                      </p>
                      <p className="text-xs text-[#5F5E5E] truncate">
                        {line.variant.label} · Qty {line.quantity}
                      </p>
                    </div>
                    <span className="font-mono-num text-sm font-medium text-[#0B0A0A] shrink-0">
                      {formatPKR(line.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t border-[#E4DFD8] text-sm">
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
                <div className="flex justify-between pt-3 border-t border-[#E4DFD8] text-lg font-semibold text-[#0B0A0A]">
                  <span>Total</span>
                  <span className="font-mono-num">{formatPKR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-md rf-gradient-accent text-white text-sm font-semibold tracking-wide cursor-pointer rf-focus-ring"
              >
                Place Order ({formatPKR(total)})
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-[#5F5E5E]">
                <ShieldCheck className="w-4 h-4 text-[#901C20]" />
                <span>No online card charge required — mock studio checkout</span>
              </p>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
};
