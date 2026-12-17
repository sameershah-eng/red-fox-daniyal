import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  actionLabel,
  actionTo,
  align = 'left',
  tone = 'dark',
}) => {
  const isLight = tone === 'light';

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === 'center'
          ? 'items-center text-center mx-auto max-w-2xl'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={align === 'center' ? '' : 'max-w-2xl'}>
        {kicker && (
          <p
            className={`text-xs font-medium tracking-[0.18em] uppercase mb-2.5 ${
              isLight ? 'text-[#FAF9F7]/70' : 'text-[#901C20]'
            }`}
          >
            {kicker}
          </p>
        )}
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-balance ${
            isLight ? 'text-[#FAF9F7]' : 'text-[#0B0A0A]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isLight ? 'text-[#FAF9F7]/75' : 'text-[#5F5E5E]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className={`inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 group rf-focus-ring rounded-sm py-1 ${
            isLight
              ? 'text-[#FAF9F7] hover:text-[#FAF9F7]/80'
              : 'text-[#0B0A0A] hover:text-[#901C20]'
          } transition-colors`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
};
