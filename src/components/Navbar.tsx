import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ChevronDown, Heart, Search, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import { SafeImage } from './SafeImage';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop', hasMega: true },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { itemCount, wishlist, openCart, openSearch, cartPulseKey } = useStore();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const hasDarkHero = location.pathname === '/';

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (!mobileOpen) {
      if (latest > 140 && latest > prev + 4) {
        setHidden(true);
        setMegaOpen(false);
      } else if (latest < prev - 4 || latest <= 80) {
        setHidden(false);
      }
    }
  });

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setHidden(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparent = hasDarkHero && !scrolled && !mobileOpen && !megaOpen;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? 'bg-transparent text-[#FAF9F7]'
            : 'bg-[#FAF9F7]/92 text-[#0B0A0A] backdrop-blur-md border-b border-[#E4DFD8] shadow-[0_4px_24px_rgba(11,10,10,0.06)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[76px] flex items-center justify-between gap-4">
          {/* Left: RedFox Brand Mark */}
          <Link
            to="/"
            aria-label="RedFox Home"
            className="flex items-center py-2 pr-2 shrink-0 rf-focus-ring rounded-sm"
          >
            <Logo variant="full" tone={isTransparent ? 'light' : 'dark'} />
          </Link>

          {/* Center: Single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isShopMega = Boolean(item.hasMega);
              return (
                <div
                  key={item.to}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    if (isShopMega) setMegaOpen(true);
                    else setMegaOpen(false);
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `relative py-2 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-200 rf-focus-ring rounded-xs ${
                        isActive
                          ? isTransparent
                            ? 'text-white font-semibold'
                            : 'text-[#901C20] font-semibold'
                          : isTransparent
                            ? 'text-[#FAF9F7]/85 hover:text-white'
                            : 'text-[#0B0A0A]/80 hover:text-[#901C20]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isShopMega && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              megaOpen ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                        {isActive && (
                          <motion.span
                            layoutId="rf-nav-underline"
                            className={`absolute bottom-0 inset-x-0 h-[2px] ${
                              isTransparent ? 'bg-white' : 'bg-[#901C20]'
                            }`}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </div>
              );
            })}
          </nav>

          {/* Right: Search, Wishlist, Cart + Mobile Menu Trigger */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className={`w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors rf-focus-ring cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF9F7] hover:bg-white/10'
                  : 'text-[#0B0A0A] hover:bg-[#F2EFEA]'
              }`}
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <Link
              to="/shop?wishlist=1"
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className={`relative w-11 h-11 hidden sm:inline-flex items-center justify-center rounded-full transition-colors rf-focus-ring ${
                isTransparent
                  ? 'text-[#FAF9F7] hover:bg-white/10'
                  : 'text-[#0B0A0A] hover:bg-[#F2EFEA]'
              }`}
            >
              <Heart className="w-[19px] h-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#901C20]" />
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${itemCount} items`}
              className={`relative w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors rf-focus-ring cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF9F7] hover:bg-white/10'
                  : 'text-[#0B0A0A] hover:bg-[#F2EFEA]'
              }`}
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              <AnimatePresence mode="popLayout">
                {itemCount > 0 && (
                  <motion.span
                    key={`${cartPulseKey}-${itemCount}`}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: [1.3, 0.92, 1], opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-mono-num absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#901C20] text-white text-[10px] font-semibold flex items-center justify-center leading-none"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Morphing Hamburger Button (Mobile) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden w-11 h-11 inline-flex flex-col items-center justify-center gap-1.5 rounded-full transition-colors rf-focus-ring cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF9F7] hover:bg-white/10'
                  : 'text-[#0B0A0A] hover:bg-[#F2EFEA]'
              }`}
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="block w-5 h-[1.75px] bg-current rounded-full"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="block w-5 h-[1.75px] bg-current rounded-full"
              />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu for Shop */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block border-t border-[#E4DFD8] bg-[#FAF9F7]/98 backdrop-blur-lg shadow-xl text-[#0B0A0A]"
            >
              <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
                <div className="col-span-3 flex flex-col justify-between pr-4 border-r border-[#E4DFD8]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#901C20]">
                      Curated Divisions
                    </p>
                    <h3 className="font-display text-2xl font-semibold mt-2 text-[#0B0A0A]">
                      Engineered for Karachi Homes
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5F5E5E]">
                      Coastal-grade brass hardware, carved stone basins, alabaster luminaires, and
                      seasoned Burma teak joinery.
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    className="mt-6 inline-flex items-center justify-center px-4 py-2.5 rounded-md rf-gradient-accent text-white text-xs font-medium tracking-wide whitespace-nowrap w-fit"
                  >
                    Browse All 16 Pieces
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-4 gap-5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      className="group block rounded-md overflow-hidden rf-focus-ring"
                    >
                      <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E4DFD8] bg-[#F2EFEA]">
                        <SafeImage
                          src={cat.image}
                          alt={cat.title}
                          wrapperClassName="w-full h-full"
                          className="transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2.5 text-sm font-semibold text-[#0B0A0A] group-hover:text-[#901C20] transition-colors">
                        {cat.title}
                      </p>
                      <p className="text-xs text-[#5F5E5E] mt-0.5 line-clamp-1">{cat.countLabel}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 lg:hidden bg-[#0B0A0A] text-[#FAF9F7] pt-20 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="pt-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#FAF9F7]/50 mb-4">
                Navigation
              </p>
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx + 0.08, duration: 0.25 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 min-h-[52px] font-display text-3xl font-medium transition-colors ${
                          isActive ? 'text-[#C93B3F]' : 'text-[#FAF9F7] hover:text-[#FAF9F7]/75'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-sans tracking-widest text-white/40">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Link
                  to="/shop?wishlist=1"
                  className="flex items-center justify-center gap-2 min-h-[46px] rounded-md border border-white/15 text-sm text-[#FAF9F7] hover:border-white/40 transition-colors"
                >
                  <Heart className="w-4 h-4 text-[#C93B3F]" />
                  <span>Wishlist ({wishlist.length})</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openSearch();
                  }}
                  className="flex items-center justify-center gap-2 min-h-[46px] rounded-md border border-white/15 text-sm text-[#FAF9F7] hover:border-white/40 transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-white/55">RedFox Studio · DHA Phase 8, Karachi</p>
                <p className="text-xs font-mono-num text-white/80 mt-0.5">+92 300 824 5100</p>
              </div>
              <Logo variant="icon" tone="light" className="!h-9" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
