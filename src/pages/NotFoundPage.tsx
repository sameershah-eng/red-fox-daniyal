import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Logo } from '../components/Logo';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="pt-28 pb-24 min-h-[75vh] bg-[#FAF9F7] flex items-center justify-center px-4">
      <div className="max-w-lg text-center flex flex-col items-center">
        <Logo variant="full" tone="dark" className="mb-8" />
        <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.22em] text-[#901C20]">
          Error 404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B0A0A] mt-2">
          Page Not Drawn Yet
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5F5E5E]">
          The blueprint or product route you requested isn&apos;t in our index. Return to the main
          studio showcase or browse all architectural fixtures.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-md rf-gradient-accent text-white text-sm font-semibold"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center min-h-[46px] px-6 rounded-md border border-[#E4DFD8] bg-white text-sm font-medium text-[#0B0A0A] hover:bg-[#F2EFEA]"
          >
            <span>Browse Shop</span>
          </Link>
        </div>
      </div>
    </main>
  );
};
