import { Package } from 'lucide-react';

interface MediaTierIconProps {
  tier: 'regular' | 'platinum' | 'premium' | 'bundling';
  className?: string;
}

export function MediaTierIcon({ tier, className = 'w-8 h-8' }: MediaTierIconProps) {
  if (tier === 'regular') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-lg bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z" />
          <path d="M17 8h2a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2h-3" />
          <path d="M7.5 8.5h6" strokeLinecap="round" />
          <path d="M7.5 12h6" strokeLinecap="round" />
          <path d="M7.5 15.5h4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (tier === 'platinum') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-950/70 border border-[#E33100]/40 dark:border-[#FF6219]/50 text-[#E33100] dark:text-[#FF7A2F] shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" strokeLinecap="round" />
          <path d="M4 5v13a2 2 0 0 0 2 2h6" strokeLinecap="round" />
          <path d="M7.5 8.5h5" strokeLinecap="round" />
          <path d="M7.5 12h3.5" strokeLinecap="round" />
          <circle cx="17" cy="16.5" r="4.5" fill="#E33100" stroke="#E33100" />
          <path d="m15 16.5 1.3 1.3 2.5-2.6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  if (tier === 'premium') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950/70 border border-amber-500/60 dark:border-amber-500/50 text-amber-800 dark:text-amber-300 shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 6a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v5" strokeLinecap="round" />
          <path d="M4 6v12a2 2 0 0 0 2 2h5.5" strokeLinecap="round" />
          <path d="M7 9.5h4.5" strokeLinecap="round" />
          <path d="M7 13h3" strokeLinecap="round" />
          <path
            d="m19 2.5.8 1.6 1.7.25-1.25 1.2.3 1.7L19 6.4l-1.55.85.3-1.7-1.25-1.2 1.7-.25L19 2.5Z"
            fill="#D97706"
            stroke="#D97706"
            strokeWidth="1"
          />
          <circle cx="17" cy="17" r="4.2" fill="#B45309" stroke="#B45309" />
          <path d="m15.1 17 1.2 1.2 2.4-2.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-950/70 border border-[#E33100]/40 dark:border-[#FF6219]/50 text-[#E33100] dark:text-[#FF7A2F] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <Package className="w-4 h-4" />
    </div>
  );
}
