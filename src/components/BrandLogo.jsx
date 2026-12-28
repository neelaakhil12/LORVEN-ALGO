import React from 'react';

/**
 * Official LORVEN ALGO TRADING logo with the signature candlestick "V" emblem.
 */
export function BrandLogo({ dark = false, compact = false, className = '' }) {
  const textColor = dark ? 'text-white' : 'text-[#0a1b12]';
  const subColor = dark ? 'text-emerald-200/80' : 'text-[#1c3526]';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className={`flex items-center font-extrabold tracking-tight leading-none ${compact ? 'text-xl' : 'text-2xl'} ${textColor}`}>
        <span>LOR</span>
        {/* Candlestick V mark */}
        <svg
          viewBox="0 0 28 26"
          className={`${compact ? 'w-5 h-5' : 'w-6 h-6'} mx-[1px] -mt-0.5`}
          fill="none"
          aria-hidden="true"
        >
          <rect x="3" y="8" width="4" height="10" rx="1.2" fill="#22c55e" />
          <line x1="5" y1="4" x2="5" y2="21" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="11" y="12" width="4" height="10" rx="1.2" fill="#4ade80" />
          <line x1="13" y1="8" x2="13" y2="24" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="19" y="4" width="4.5" height="12" rx="1.2" fill="#16a34a" />
          <line x1="21.25" y1="1" x2="21.25" y2="19" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span>EN</span>
      </div>
      <span
        className={`font-semibold tracking-[0.26em] uppercase ${
          compact ? 'text-[8px] mt-0.5' : 'text-[9.5px] mt-1'
        } ${subColor}`}
      >
        ALGO TRADING
      </span>
    </div>
  );
}

/**
 * Dhan Broker circular emblem (ध) matching the reference screenshots.
 */
export function DhanBadge({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-7 h-7 text-sm',
    md: 'w-10 h-10 text-lg',
    lg: 'w-12 h-12 text-2xl',
  };
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-700 text-white font-bold shadow-md shadow-emerald-600/25 shrink-0 ${sizes[size]} ${className}`}
    >
      ध
    </div>
  );
}
