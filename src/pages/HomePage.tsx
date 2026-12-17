import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Quote } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  STUDIO_GALLERY,
  TESTIMONIALS,
} from '../data/products';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { Logo } from '../components/Logo';

export const HomePage: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const bestSellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = dir === 'left' ? -360 : 360;
    carouselRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main className="bg-[#FAF9F7] text-[#0B0A0A]">
      <Hero />

      {/* 1. Asymmetric Editorial Category Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <SectionHeading
          kicker="Architectural Divisions"
          title="Crafted Elements for Built Environments"
          subtitle="Every hinge, luminaire, stone vessel, and timber louver is specified by our Karachi engineering practice for coastal longevity."
          actionLabel="View Full Catalog"
          actionTo="/shop"
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {CATEGORIES.map((cat, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7 aspect-[16/10]'
                : idx === 1
                  ? 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full'
                  : idx === 2
                    ? 'md:col-span-5 aspect-[4/3]'
                    : 'md:col-span-7 aspect-[16/10]';

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${spanClass} relative rounded-xl overflow-hidden group border border-[#E4DFD8] bg-[#161414] min-h-[240px]`}
              >
                <Link
                  to={`/shop?category=${cat.id}`}
                  className="block w-full h-full rf-focus-ring"
                >
                  <SafeImage
                    src={cat.image}
                    alt={cat.title}
                    wrapperClassName="w-full h-full"
                    className="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A0A]/88 via-[#0B0A0A]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4 text-[#FAF9F7]">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#E7A1A3]">
                        {cat.countLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                        {cat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#FAF9F7]/75 mt-1 max-w-md line-clamp-1">
                        {cat.subtitle}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0 group-hover:bg-[#901C20] transition-colors">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2. Featured / New Arrivals Carousel */}
      <section className="border-y border-[#E4DFD8] bg-[#F2EFEA]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              kicker="Studio Specification"
              title="Featured & New Arrivals"
              subtitle="Ready-to-dispatch architectural fixtures stocked at our DHA Phase 8 studio."
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll featured products left"
                className="w-11 h-11 rounded-full border border-[#E4DFD8] bg-white hover:border-[#0B0A0A] flex items-center justify-center transition-colors rf-focus-ring cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll featured products right"
                className="w-11 h-11 rounded-full border border-[#E4DFD8] bg-white hover:border-[#0B0A0A] flex items-center justify-center transition-colors rf-focus-ring cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="w-[270px] sm:w-[310px] lg:w-[330px] shrink-0 snap-start"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Gradient Promo Banner with Subtle RedFox Brand Mark Pattern */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl rf-gradient-accent text-[#FAF9F7] p-8 sm:p-12 lg:p-16 shadow-xl"
        >
          {/* Subtle Repeating RedFox Icon Pattern */}
          <div
            aria-hidden="true"
            className="absolute -right-6 -bottom-6 flex items-center gap-6 opacity-10 pointer-events-none select-none rotate-[-10deg]"
          >
            <Logo variant="icon" tone="light" className="!h-32 sm:!h-44" />
            <Logo variant="icon" tone="light" className="!h-24 hidden sm:block" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/75">
              Architects &amp; Builders Program · Karachi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3 leading-[1.1] text-balance">
              Full-House Hardware &amp; Fixture Packages
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
              Building a 100 to 1,000 sq. yd. residence in DHA or Clifton? Lock in direct studio
              pricing across mortise levers, bathroom mixers, and custom Burma teak paneling with
              dedicated site scheduling.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-md bg-[#FAF9F7] text-[#0B0A0A] hover:bg-white text-sm font-semibold whitespace-nowrap transition-colors rf-focus-ring"
              >
                <span>Request Project BOQ</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-white/35 text-white hover:bg-white/10 text-sm font-medium whitespace-nowrap transition-colors rf-focus-ring"
              >
                <span>Shop Individual Pieces</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. Best Sellers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <SectionHeading
          kicker="Client Favorites"
          title="Most Specified Across Karachi"
          subtitle="Proven on-site across residential elevations and interior fit-outs."
          actionLabel="Shop All Best Sellers"
          actionTo="/shop?sort=rating"
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Brand Story Split Section (Featuring Abdali 51 DHA Phase 8 Project) */}
      <section className="bg-[#0B0A0A] text-[#FAF9F7] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/10 min-h-[300px]"
          >
            <SafeImage
              src="/assets/aistudio/625002875_1215632294040436_3550991210791481813_n_0dc40136.jpg"
              alt="Abdali 51 — 100 Sq Yards Residence in Defence Phase 8 by RedFox"
              wrapperClassName="w-full h-full lg:min-h-[440px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E7A1A3]">
              Engineering Meets Materiality
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3 leading-[1.1] text-balance">
              Born on Karachi Construction Sites. Refined in the Studio.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#FAF9F7]/75 leading-relaxed">
              From landmark turnkey builds like Abdali 51 in Defence Phase 8 to custom craftsman
              and transitional living spaces, RedFox bridges civil contracting with curated
              architectural fixtures. We refuse fragile decorative hardware—every piece in our
              storefront is tested against salt air, daily load, and real Pakistani site conditions.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-5 pt-6 border-t border-white/12">
              <div>
                <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-white">48+</p>
                <p className="text-xs text-[#FAF9F7]/65 mt-1">DHA &amp; Clifton Builds</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-white">
                  10 Yr
                </p>
                <p className="text-xs text-[#FAF9F7]/65 mt-1">Mechanical Hardware Cover</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-white">
                  48 Hr
                </p>
                <p className="text-xs text-[#FAF9F7]/65 mt-1">Karachi Studio Dispatch</p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E7A1A3] transition-colors rf-focus-ring rounded-xs"
              >
                <span>Read the RedFox Studio Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <SectionHeading
          kicker="Field Proof"
          title="Trusted by Homeowners & Principal Architects"
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-white border border-[#E4DFD8]"
            >
              <div>
                <Quote className="w-5 h-5 text-[#901C20] mb-4" />
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#0B0A0A]/85">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 pt-5 border-t border-[#E4DFD8]">
                <p className="text-sm font-semibold text-[#0B0A0A]">{item.name}</p>
                <p className="text-xs text-[#5F5E5E] mt-0.5">
                  {item.role} · {item.location}
                </p>
                <p className="font-mono-num text-[11px] font-medium text-[#901C20] mt-2">
                  {item.projectMetric}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* 7. Studio & Project Gallery */}
      <section className="border-t border-[#E4DFD8] bg-[#F2EFEA]/55 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="@redfox.pk · Built & Styled"
            title="Inside Our Karachi Residences"
            actionLabel="Explore Collections"
            actionTo="/collections"
          />

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STUDIO_GALLERY.map((shot) => (
              <Link
                key={shot.id}
                to="/collections"
                className="group relative aspect-square rounded-xl overflow-hidden border border-[#E4DFD8] bg-[#161414]"
              >
                <SafeImage
                  src={shot.image}
                  alt={shot.caption}
                  wrapperClassName="w-full h-full"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A0A]/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#E7A1A3]">
                    {shot.tag}
                  </p>
                  <p className="text-xs sm:text-sm font-medium mt-0.5 line-clamp-2">
                    {shot.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter / Trade Dispatch Signup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="rounded-2xl bg-white border border-[#E4DFD8] p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#901C20]">
              Studio Dispatch
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-2 text-[#0B0A0A]">
              Receive Architectural Release Notes &amp; Trade Price Sheets
            </h2>
            <p className="mt-2 text-sm text-[#5F5E5E]">
              Seasonal hardware drops, Burma teak timber batches, and Karachi open-house tours.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-lg bg-[#F2EFEA] border border-[#E4DFD8] text-sm font-medium text-[#0B0A0A]">
              <Check className="w-4 h-4 text-[#901C20]" />
              <span>You&apos;re subscribed to RedFox Studio updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[400px]"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.pk"
                className="flex-1 min-h-[46px] px-4 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm text-[#0B0A0A] placeholder:text-[#5F5E5E]/70 focus:outline-none focus:border-[#901C20]"
              />
              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-md rf-gradient-accent text-white text-sm font-semibold whitespace-nowrap cursor-pointer rf-focus-ring"
              >
                Join List
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};
