import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatPKR } from '../data/products';
import { SafeImage } from '../components/SafeImage';

const LIVING_LANGUAGES = [
  {
    title: 'Transitional Living',
    subtitle: 'Balanced Form & Light',
    copy: 'A transitional living room incorporates classical architectural warmth and crisp contemporary lines together—neither too formal nor overly elaborate, but an effortless equilibrium.',
    image: '/assets/aistudio/622592407_18065414954265063_4629993097693203826_n_df0be36d.jpg',
    to: '/shop?category=joinery-interiors',
  },
  {
    title: 'Craftsman Heritage',
    subtitle: 'Solid Timber & Hand-Finished Brass',
    copy: 'Craftsman living spaces anchor on seasoned hardwood slabs, handmade joinery, exposed stone textures, and warm brass luminaires that gain character over decades.',
    image: '/assets/aistudio/625049827_18333544852301211_561411751990443230_n_2488e431.jpg',
    to: '/shop?category=lighting',
  },
  {
    title: 'Coastal Modernism',
    subtitle: 'DHA Phase 8 Turnkey Standard',
    copy: 'Engineered for Karachi sea breeze—monolithic travertine stone, marine-grade hardware, and slatted Burma teak screens engineered for high daylight and passive cooling.',
    image: '/assets/aistudio/625002875_1215632294040436_3550991210791481813_n_0dc40136.jpg',
    to: '/shop?category=hardware',
  },
];

export const CollectionsPage: React.FC = () => {
  return (
    <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-12 border-b border-[#E4DFD8]">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#901C20]">
            RedFox Design Languages
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B0A0A] mt-2 leading-[1.08]">
            Curated Architectural Collections
          </h1>
          <p className="mt-4 text-base text-[#5F5E5E] leading-relaxed">
            Explore our four product divisions alongside the signature interior aesthetics developed
            by RedFox Engineers &amp; Contractors across Karachi.
          </p>
        </div>

        {/* Division Showcase */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const sample = PRODUCTS.filter((p) => p.category === cat.id);
            const lowestPrice = Math.min(...sample.map((p) => p.price));

            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-xl overflow-hidden bg-white border border-[#E4DFD8] flex flex-col"
              >
                <Link to={`/shop?category=${cat.id}`} className="aspect-[16/10] block overflow-hidden">
                  <SafeImage
                    src={cat.image}
                    alt={cat.title}
                    wrapperClassName="w-full h-full"
                    className="transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5F5E5E]">
                      <span className="uppercase tracking-[0.14em] text-[#901C20] font-semibold">
                        {cat.countLabel}
                      </span>
                      <span className="font-mono-num">From {formatPKR(lowestPrice)}</span>
                    </div>
                    <h2 className="font-display text-3xl font-semibold text-[#0B0A0A] mt-2">
                      {cat.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#5F5E5E] leading-relaxed">{cat.subtitle}</p>
                  </div>

                  <Link
                    to={`/shop?category=${cat.id}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B0A0A] hover:text-[#901C20] transition-colors w-fit"
                  >
                    <span>Explore {cat.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Living Trends & Architectural Aesthetics */}
        <div className="mt-20 pt-16 border-t border-[#E4DFD8]">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#901C20]">
            Interior Moods
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0A0A] mt-2">
            Signature RedFox Living Directions
          </h2>

          <div className="mt-10 space-y-10">
            {LIVING_LANGUAGES.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E4DFD8] rounded-xl overflow-hidden"
              >
                <div
                  className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[360px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    wrapperClassName="w-full h-full"
                  />
                </div>
                <div className="lg:col-span-6 p-6 sm:p-10">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#901C20] font-semibold">
                    {item.subtitle}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0A0A] mt-2">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-[#5F5E5E] leading-relaxed">
                    {item.copy}
                  </p>
                  <Link
                    to={item.to}
                    className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md rf-gradient-accent text-white text-sm font-medium"
                  >
                    <span>Shop This Aesthetic</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
