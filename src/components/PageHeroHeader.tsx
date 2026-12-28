import { ReactNode } from 'react';

interface PageHeroHeaderProps {
  kicker?: ReactNode;
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  rightSlot?: ReactNode;
  bottomSlot?: ReactNode;
  accentTone?: 'sky' | 'regular' | 'platinum' | 'premium';
  className?: string;
}

export function PageHeroHeader({
  kicker,
  leading,
  title,
  description,
  rightSlot,
  bottomSlot,
  accentTone = 'sky',
  className = '',
}: PageHeroHeaderProps) {
  const kickerClass =
    accentTone === 'regular'
      ? 'text-slate-700 dark:text-slate-300'
      : accentTone === 'platinum'
      ? 'text-[#B82800] dark:text-[#FF9B5C]'
      : accentTone === 'premium'
      ? 'text-amber-900 dark:text-amber-300'
      : 'text-[#0A4DA2] dark:text-[#FFAD66]';

  const titleClass =
    accentTone === 'regular'
      ? 'text-[#0F172A] dark:text-white'
      : accentTone === 'platinum'
      ? 'text-[#2E0F03] dark:text-white'
      : accentTone === 'premium'
      ? 'text-[#2D1A02] dark:text-white'
      : 'text-[#08203E] dark:text-white';

  const descClass =
    accentTone === 'regular'
      ? 'text-slate-700 dark:text-slate-200'
      : accentTone === 'platinum'
      ? 'text-[#5C240E] dark:text-orange-100'
      : accentTone === 'premium'
      ? 'text-[#5A3A06] dark:text-amber-100'
      : 'text-[#16365A] dark:text-slate-100';

  return (
    <header className={`relative pt-2 sm:pt-4 pb-4 sm:pb-6 ${className}`}>
      <div className="relative z-10 grid grid-cols-1 gap-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          <div
            className={`flex items-start gap-3.5 sm:gap-4 min-w-0 ${
              rightSlot ? 'lg:col-span-8' : 'lg:col-span-12'
            }`}
          >
            {leading && <div className="shrink-0 mt-0.5">{leading}</div>}
            <div className="min-w-0 space-y-2">
              {kicker && (
                <div className={`text-xs font-bold tracking-wide dark:drop-shadow-[0_1px_4px_rgba(7,22,46,0.5)] ${kickerClass}`}>
                  {kicker}
                </div>
              )}
              <div className={`dark:drop-shadow-[0_2px_10px_rgba(7,22,46,0.42)] ${titleClass}`}>
                {title}
              </div>
              {description && (
                <div className={`text-sm sm:text-[15px] font-medium max-w-2xl leading-relaxed dark:drop-shadow-[0_1px_4px_rgba(7,22,46,0.38)] ${descClass}`}>
                  {description}
                </div>
              )}
            </div>
          </div>

          {rightSlot && (
            <div className="lg:col-span-4 lg:justify-self-end w-full lg:w-auto flex flex-wrap lg:justify-end items-center gap-2.5">
              {rightSlot}
            </div>
          )}
        </div>

        {bottomSlot && <div className="pt-1">{bottomSlot}</div>}
      </div>
    </header>
  );
}
