import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/products';
import { Logo } from './Logo';
import { SafeImage } from './SafeImage';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '14%']);
  const spotlightProduct = PRODUCTS[0];

  const headlineLines = ['Architecture Built', 'For Living Detail.'];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0B0A0A] text-[#FAF9F7] flex flex-col justify-end pt-24 pb-10 sm:pb-14 lg:pb-16"
    >
      {/* Parallax Architectural Photography */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -top-6 -bottom-12 pointer-events-none"
      >
        <img
          src="/src/assets/images/hero_karachi_villa_1797526182689.jpg"
          alt="Contemporary travertine and Burma teak residence engineered by RedFox in Karachi"
          className="w-full h-full object-cover object-[62%_center] sm:object-center"
        />
        <div className="absolute inset-0 rf-hero-scrim" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0A0A] via-transparent to-[#0B0A0A]/45"
        />
      </motion.div>

      {/* Subtle Low-Opacity RedFox Icon Emblem */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-28 right-10 lg:right-14 opacity-15 pointer-events-none select-none"
      >
        <Logo variant="icon" tone="light" className="!h-24 lg:!h-28" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Headline & CTAs */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-xs font-medium tracking-[0.22em] uppercase text-[#FAF9F7]/75 mb-4"
            >
              RedFox Engineers &amp; Contractors · DHA Phase 8, Karachi
            </motion.p>

            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.03] tracking-tight text-balance">
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${i === 1 ? 'text-[#E7A1A3]' : 'text-[#FAF9F7]'}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-5 text-sm sm:text-base lg:text-lg text-[#FAF9F7]/80 max-w-xl leading-relaxed"
            >
              From turnkey coastal residences to forged brass levers, Ziarat alabaster luminaires,
              and Burma teak joinery—built to endure Karachi&apos;s climate.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md rf-gradient-accent text-white text-sm font-semibold tracking-wide shadow-lg shadow-[#901C20]/25 transition-transform active:scale-[0.98] whitespace-nowrap rf-focus-ring"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/collections"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md border border-white/30 bg-white/5 hover:bg-white/12 text-[#FAF9F7] text-sm font-medium tracking-wide backdrop-blur-xs transition-colors whitespace-nowrap rf-focus-ring"
              >
                <span>Explore Collection</span>
              </Link>
            </motion.div>

            {/* Clean Trust Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-[#FAF9F7]/75"
            >
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C93B3F]" />
                <span>Free Delivery Above Rs. 5,000</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#C93B3F]" />
                <span>14-Day Site Exchange</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C93B3F]" />
                <span>10-Year Brass &amp; Steel Guarantee</span>
              </span>
            </motion.div>
          </div>

          {/* Right: Floating Featured Studio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="hidden lg:block lg:col-span-4"
          >
            <Link
              to={`/product/${spotlightProduct.slug}`}
              className="group block rounded-xl bg-[#161414]/88 backdrop-blur-md border border-white/15 p-3.5 hover:border-[#901C20]/80 transition-colors shadow-2xl rf-focus-ring"
            >
              <div className="flex items-center gap-4">
                <SafeImage
                  src={spotlightProduct.images[0]}
                  alt={spotlightProduct.name}
                  wrapperClassName="w-24 h-20 rounded-lg shrink-0 border border-white/10"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#E7A1A3]">
                    Featured Spec
                  </p>
                  <p className="text-sm font-semibold text-white truncate mt-0.5">
                    {spotlightProduct.name}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-mono-num text-sm font-medium text-white/90">
                      {formatPKR(spotlightProduct.price)}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="hidden sm:flex items-center gap-3 mt-10 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F7]/65"
        >
          <span className="block w-8 h-[1px] bg-white/40" />
          <span>Scroll to explore architectural collections</span>
        </motion.div>
      </div>
    </section>
  );
};
