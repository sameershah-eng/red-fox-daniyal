import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Compass, Hammer, ShieldCheck } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';

const PILLARS = [
  {
    icon: Building2,
    title: 'Turnkey Civil Contracting',
    desc: 'From grey structure RCC engineering to finishing execution on residential plots across DHA Phase 6, 7, 8 and Clifton.',
  },
  {
    icon: Compass,
    title: 'Architectural & Interior Design',
    desc: 'Spatial planning, daylight orientation, and custom living aesthetics spanning Coastal, Craftsman, and Transitional moods.',
  },
  {
    icon: Hammer,
    title: 'In-House Steel & Timber Fabrication',
    desc: 'Our Korangi workshop mills Burma teak wall louvers, solid slab furniture, and TIG-welded structural steel brackets.',
  },
  {
    icon: ShieldCheck,
    title: 'Coastal-Grade Specification',
    desc: 'Every brass lever, PVD mixer, and courtyard bollard is selected specifically to resist Karachi sea-air salinity.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 border-b border-[#E4DFD8]">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#901C20]">
              About RedFox · Karachi
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B0A0A] mt-3 leading-[1.08] text-balance">
              Precision Engineering, Built Into Every Room.
            </h1>
            <p className="mt-5 text-base text-[#5F5E5E] leading-relaxed">
              Founded in Karachi as an integrated engineering and contracting practice, RedFox
              approaches residential architecture from first principles—structural integrity first,
              refined tactile materials second.
            </p>
            <p className="mt-4 text-base text-[#5F5E5E] leading-relaxed">
              Our online hardware and interior storefront makes the exact architectural fixtures
              specified on flagship residences like Abdali 51 in Defence Phase 8 accessible to
              homeowners, builders, and interior studios nationwide.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-md rf-gradient-accent text-white text-sm font-semibold"
              >
                <span>Explore Studio Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-md border border-[#E4DFD8] bg-white text-sm font-medium text-[#0B0A0A] hover:bg-[#F2EFEA]"
              >
                <span>Schedule Site Consultation</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#E4DFD8] aspect-[16/10]">
              <SafeImage
                src="/assets/aistudio/625002875_1215632294040436_3550991210791481813_n_0dc40136.jpg"
                alt="RedFox Abdali 51 Project in Defence Phase 8 Karachi"
                wrapperClassName="w-full h-full"
              />
            </div>
          </div>
        </div>

        <div className="pt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-white border border-[#E4DFD8] flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#901C20]/10 text-[#901C20] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#0B0A0A]">
                  {item.title}
                </h2>
                <p className="text-sm text-[#5F5E5E] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};
