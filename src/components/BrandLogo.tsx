import React from 'react';
import { ASSETS } from '../data/assets';

interface BrandLogoProps {
  variant?: 'on-light' | 'on-dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-12 h-12',
};

/**
 * Shared Evolution Careers brand mark using the official logo asset
 * with preserved aspect ratio and adaptive contrast framing.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'on-light',
  size = 'md',
  showWordmark = true,
  showTagline = false,
  className = '',
}) => {
  const isDark = variant === 'on-dark';
  const frameClass = isDark
    ? 'bg-white rounded-full p-1 shadow-sm ring-1 ring-white/25'
    : 'bg-white rounded-full p-0.5 ring-1 ring-slate-200/80';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <span
        className={`${SIZE_CLASSES[size]} aspect-square shrink-0 overflow-hidden flex items-center justify-center ${frameClass}`}
      >
        <img
          src={ASSETS.brandLogo}
          alt="Evolution Careers logo"
          className="w-full h-full object-contain"
        />
      </span>

      {showWordmark && (
        <span className="flex flex-col text-left">
          <span
            className={`font-extrabold tracking-tight whitespace-nowrap leading-none ${
              size === 'lg' ? 'text-lg' : 'text-lg sm:text-xl'
            } ${isDark ? 'text-white' : 'text-[#131b2e]'}`}
          >
            EVOLUTION{' '}
            <span className={isDark ? 'text-[#f95721]' : 'text-[#cc4900]'}>CAREERS</span>
          </span>
          {showTagline && (
            <span
              className={`text-[10px] font-bold tracking-wider mt-1 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              SKILLS TODAY. BETTER TOMORROW.
            </span>
          )}
        </span>
      )}
    </span>
  );
};
