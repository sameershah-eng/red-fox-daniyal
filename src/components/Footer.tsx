import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0A0A] text-[#FAF9F7] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block py-1 rf-focus-ring rounded-sm">
              <Logo variant="full" tone="light" />
            </Link>
            <p className="text-sm text-[#FAF9F7]/70 leading-relaxed max-w-sm">
              Engineers, Architects &amp; Turnkey Contractors based in Karachi. Crafting enduring
              residential architecture alongside precision hardware, stone, lighting, and joinery.
            </p>
            <div className="space-y-2 text-xs text-[#FAF9F7]/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C93B3F] shrink-0 mt-0.5" />
                <span>Abdali 51 Commercial, Defence Phase 8, Karachi</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C93B3F] shrink-0" />
                <span className="font-mono-num">+92 300 824 5100</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C93B3F] shrink-0" />
                <span>studio@redfox.com.pk</span>
              </p>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F7]/50 mb-4">
              Shop Divisions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/shop"
                  className="text-[#FAF9F7]/80 hover:text-white transition-colors"
                >
                  All Products
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.id}`}
                    className="text-[#FAF9F7]/80 hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F7]/50 mb-4">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/collections"
                  className="text-[#FAF9F7]/80 hover:text-white transition-colors"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#FAF9F7]/80 hover:text-white transition-colors"
                >
                  About RedFox
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#FAF9F7]/80 hover:text-white transition-colors"
                >
                  Contact &amp; Quotes
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-[#FAF9F7]/80 hover:text-white transition-colors"
                >
                  Project Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Dispatch */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F7]/50 mb-4">
                Connect
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="RedFox on Instagram"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#FAF9F7]/80 hover:text-white hover:border-[#901C20] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="RedFox on LinkedIn"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#FAF9F7]/80 hover:text-white hover:border-[#901C20] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
              <p className="mt-4 text-xs text-[#FAF9F7]/60 leading-relaxed">
                Karachi Studio Open Mon–Sat, 10:00 AM – 7:30 PM PKT. Site visits by appointment.
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#FAF9F7]/45 mb-2">
                Accepted Payments
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#FAF9F7]/75">
                <span className="px-2.5 py-1 rounded border border-white/15">COD Karachi</span>
                <span className="px-2.5 py-1 rounded border border-white/15">IBFT Transfer</span>
                <span className="px-2.5 py-1 rounded border border-white/15">Visa / Master</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF9F7]/55">
          <p>&copy; {new Date().getFullYear()} RedFox Engineers &amp; Contractors. All rights reserved.</p>
          <p>redfox.com.pk · Karachi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
};
