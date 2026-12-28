import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  LayoutGrid,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { MediaCatalogItem, MediaTier, PageId, buildWhatsAppUrl } from '../data/publisinfoData';
import { CartItem } from '../hooks/usePublisinfoStore';
import { MediaTierIcon } from './MediaTierIcon';
import { PageHeroHeader } from './PageHeroHeader';

interface MediaCatalogViewProps {
  tier: Exclude<MediaTier, 'bundling'>;
  title: string;
  etaBanner: string;
  items: MediaCatalogItem[];
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onSetExpressAddon: (id: string, selected: boolean) => void;
  onOpenCart: () => void;
  onNavigate: (page: PageId) => void;
}

export function MediaCatalogView({
  tier,
  title,
  etaBanner,
  items,
  cart,
  onAddToCart,
  onUpdateQuantity,
  onSetExpressAddon,
  onOpenCart,
  onNavigate,
}: MediaCatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<
    'all' | 'bestseller' | 'express' | 'komersial' | 'umum'
  >('all');
  const [pendingExpressAddons, setPendingExpressAddons] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
        if (!matchesSearch) return false;
        if (filterMode === 'bestseller') return Boolean(item.isBestSeller);
        if (filterMode === 'express') return Boolean(item.expressUnder60Min);
        if (filterMode === 'komersial') return Boolean(item.isNA);
        if (filterMode === 'umum') return !item.isNA;
        return true;
      })
      .sort((a, b) => {
        const bestSellerDiff = Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller));
        if (bestSellerDiff !== 0) return bestSellerDiff;
        return a.name.localeCompare(b.name, 'id', { sensitivity: 'base' });
      });
  }, [items, searchQuery, filterMode]);

  const bestSellerCount = items.filter((i) => i.isBestSeller).length;
  const expressCount = items.filter((i) => i.expressUnder60Min).length;
  const naCount = items.filter((i) => i.isNA).length;

  const tierLabel =
    tier === 'regular'
      ? 'Media Regular'
      : tier === 'platinum'
      ? 'Media Platinum'
      : 'Media Premium';

  const tierAccentText =
    tier === 'regular'
      ? 'text-slate-700 dark:text-slate-300'
      : tier === 'platinum'
      ? 'text-[#E33100] dark:text-[#FF7A2F]'
      : 'text-amber-700 dark:text-amber-300';

  const activeButtonTheme =
    tier === 'regular'
      ? 'bg-slate-700 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-500 text-white'
      : tier === 'platinum'
      ? 'bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] text-white'
      : 'bg-gradient-to-r from-amber-700 to-amber-500 hover:from-amber-800 hover:to-amber-600 text-white';

  const startingPriceLabel =
    tier === 'regular'
      ? 'Mulai dari Rp 24.000'
      : tier === 'platinum'
      ? 'Mulai dari Rp 65.000'
      : 'Mulai dari Rp 600.000';

  const totalCartItems = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="space-y-6">
      <PageHeroHeader
        accentTone={tier}
        leading={<MediaTierIcon tier={tier} className="w-12 h-12 ring-2 ring-white/50 rounded-2xl shadow-md" />}
        kicker={`${tierLabel} · Estimasi: ${etaBanner}`}
        title={
          <h1 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
        }
        description={
          <span
            className={`font-bold tabular-nums ${
              tier === 'regular'
                ? 'text-[#0F172A] dark:text-white'
                : tier === 'platinum'
                ? 'text-[#2E0F03] dark:text-white'
                : 'text-[#2D1A02] dark:text-white'
            }`}
          >
            {startingPriceLabel}
          </span>
        }
        rightSlot={
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('perbedaan')}
              className="px-4 py-2.5 text-xs font-bold text-[#141210] dark:text-white bg-white/90 dark:bg-white/14 hover:bg-white dark:hover:bg-white/24 backdrop-blur-md border border-white/75 dark:border-white/25 rounded-full transition-colors whitespace-nowrap shadow-sm"
            >
              Perbedaan Media
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className={`btn-shimmer inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-full transition-all whitespace-nowrap shadow-md ${activeButtonTheme}`}
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Keranjang ({totalCartItems})</span>
            </button>
          </div>
        }
      />

      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search
              className="h-4 w-4 text-[#57524C] dark:text-[#B8B0A8] absolute left-3.5 top-1/2 -translate-y-1/2 z-10"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Cari nama media (${items.length} pilihan)...`}
              aria-label={`Cari media ${tierLabel}`}
              className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm liquid-glass-pill rounded-xl text-[#141210] dark:text-[#F5F2EE] placeholder:text-[#57524C] dark:placeholder:text-[#B8B0A8] focus:outline-none focus:border-[#E33100] dark:focus:border-[#FF7A2F]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                filterMode === 'all'
                  ? `${activeButtonTheme} border border-white/20`
                  : 'liquid-glass-pill text-[#44403C] dark:text-[#C4BDB5] hover:text-[#141210] dark:hover:text-white'
              }`}
            >
              Semua ({items.length})
            </button>
            {bestSellerCount > 0 && (
              <button
                type="button"
                onClick={() => setFilterMode('bestseller')}
                className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                  filterMode === 'bestseller'
                    ? 'bg-emerald-600 text-white border border-white/20 shadow-xs'
                    : 'liquid-glass-pill border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:border-emerald-500'
                }`}
              >
                <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Paling Laku ({bestSellerCount})</span>
              </button>
            )}
            {expressCount > 0 && (
              <button
                type="button"
                onClick={() => setFilterMode('express')}
                className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                  filterMode === 'express'
                    ? 'bg-sky-600 text-white border border-white/20'
                    : 'liquid-glass-express text-sky-700 dark:text-sky-300'
                }`}
              >
                <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  {tier === 'platinum'
                    ? `Add-on Ekspress (${expressCount})`
                    : `Ekspress <60m (${expressCount})`}
                </span>
              </button>
            )}
            {naCount > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => setFilterMode('komersial')}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                    filterMode === 'komersial'
                      ? `${activeButtonTheme} border border-white/20`
                      : 'liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:text-[#141210] dark:hover:text-white'
                  }`}
                >
                  Komersial ({naCount})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('umum')}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                    filterMode === 'umum'
                      ? `${activeButtonTheme} border border-white/20`
                      : 'liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:text-[#141210] dark:hover:text-white'
                  }`}
                >
                  Umum ({items.length - naCount})
                </button>
              </>
            )}
          </div>
        </div>

        {naCount > 0 && (
          <p className="text-[11px] sm:text-xs font-medium text-[#57524C] dark:text-[#A8A29E]">
            Keterangan: <strong className="text-[#141210] dark:text-[#F5F2EE]">Non Akademik (NA)</strong> atau{' '}
            <strong className="text-[#141210] dark:text-[#F5F2EE]">Khusus Komersial</strong>
          </p>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="py-10 text-center text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E]">
          Tidak ada media yang cocok dengan <strong className="text-[#141210] dark:text-white">“{searchQuery}”</strong>.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-x-2.5 gap-y-4 sm:gap-x-3.5 sm:gap-y-4 pt-1.5">
          {filteredItems.map((item) => {
            const cartEntry = cart.find((c) => c.id === item.id);
            const qty = cartEntry?.quantity ?? 0;

            const isExpressAddonChecked = item.supportsExpressAddon
              ? cartEntry
                ? Boolean(cartEntry.expressAddonSelected)
                : Boolean(pendingExpressAddons[item.id])
              : false;

            const effectiveEta = isExpressAddonChecked ? 'Ekspress < 60 menit' : item.eta;

            const isBlueBg = item.expressStyle === 'blue-bg';
            const isBlueBorder = item.expressStyle === 'blue-border';

            let cardClasses =
              'liquid-glass-surface border-orange-200/80 dark:border-orange-500/25 hover:border-[#E33100] dark:hover:border-[#FF7A2F]';
            if (isBlueBg) {
              cardClasses = 'liquid-glass-express';
            } else if (isBlueBorder && isExpressAddonChecked) {
              cardClasses = 'liquid-glass-express';
            } else if (isBlueBorder) {
              cardClasses =
                'liquid-glass-surface !border-2 !border-sky-400/80 dark:!border-sky-400/65';
            } else if (tier === 'regular') {
              cardClasses = 'liquid-glass-regular hover:border-slate-500 dark:hover:border-slate-400';
            } else if (tier === 'premium') {
              cardClasses = 'liquid-glass-premium hover:border-amber-500 dark:hover:border-amber-400';
            }

            const handleToggleExpressAddon = (checked: boolean) => {
              setPendingExpressAddons((prev) => ({ ...prev, [item.id]: checked }));
              if (cartEntry) {
                onSetExpressAddon(item.id, checked);
              }
            };

            return (
              <article
                key={item.id}
                className={`relative flex flex-col justify-between rounded-xl px-2.5 pb-2.5 pt-3 sm:px-3.5 sm:pb-3.5 sm:pt-3.5 transition-all duration-150 ${cardClasses}`}
              >
                {item.isBestSeller && (
                  <div className="absolute -top-2.5 -right-1.5 z-10 pointer-events-none">
                    <span className="relative inline-flex items-center gap-1 pl-2 pr-2.5 py-0.5 rounded-tl-lg rounded-bl-lg rounded-tr-md rounded-br-none bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white text-[10px] sm:text-[11px] font-extrabold tracking-wide leading-tight whitespace-nowrap border border-emerald-200/80 dark:border-emerald-200/45 ring-2 ring-white/85 dark:ring-[#120F0E]/90 shadow-[0_6px_14px_-3px_rgba(16,185,129,0.5)]">
                      <Flame
                        className="h-3 w-3 shrink-0 fill-amber-200 text-amber-100"
                        aria-hidden="true"
                      />
                      <span>Paling Laku</span>
                      <span
                        className="absolute top-full right-0 w-1.5 h-1.5 bg-emerald-900 dark:bg-emerald-950 [clip-path:polygon(0_0,100%_0,0_100%)]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <MediaTierIcon tier={tier} className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
                    <div
                      className={`flex items-center justify-end gap-1 min-w-0 ${
                        item.isBestSeller ? 'pt-2' : ''
                      }`}
                    >
                      {item.expressStyle === 'blue-bg' && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300 leading-none">
                          <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>&lt;60m</span>
                        </span>
                      )}
                      {item.supportsExpressAddon && (
                        <span
                          className={`inline-flex items-center gap-0.5 text-[10px] font-bold leading-none ${
                            isExpressAddonChecked
                              ? 'text-sky-700 dark:text-sky-300'
                              : 'text-sky-600 dark:text-sky-400'
                          }`}
                        >
                          <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{isExpressAddonChecked ? 'Ekspress' : 'Add-on'}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-xs sm:text-sm font-bold text-[#141210] dark:text-[#F5F2EE] leading-snug break-words line-clamp-2">
                      {item.name}
                    </h2>
                    <div className="mt-1 flex items-center gap-1 text-[10px] sm:text-[11px] text-[#57524C] dark:text-[#A8A29E]">
                      <Clock
                        className={`h-3 w-3 shrink-0 ${
                          isExpressAddonChecked || isBlueBg
                            ? 'text-sky-600 dark:text-sky-400'
                            : tier === 'regular'
                            ? 'text-slate-700 dark:text-slate-200'
                            : tier === 'premium'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-[#E33100] dark:text-[#FF7A2F]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{effectiveEta}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-black/5 dark:border-white/10 space-y-2">
                  {item.supportsExpressAddon && (
                    <label className="flex items-center gap-1.5 cursor-pointer select-none rounded-md bg-sky-50/80 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-500/40 px-2 py-1 text-[10px] sm:text-[11px] font-semibold text-sky-900 dark:text-sky-200">
                      <input
                        type="checkbox"
                        checked={isExpressAddonChecked}
                        onChange={(e) => handleToggleExpressAddon(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-sky-400 text-sky-600 focus:ring-sky-500 accent-sky-600 shrink-0"
                      />
                      <span className="truncate">Ekspress 60 Menit</span>
                    </label>
                  )}

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          id: item.id,
                          name: item.name,
                          tierLabel,
                          tierKey: tier,
                          eta: effectiveEta,
                          expressUnder60Min: item.expressUnder60Min,
                          supportsExpressAddon: item.supportsExpressAddon,
                          expressAddonSelected: item.supportsExpressAddon
                            ? isExpressAddonChecked
                            : undefined,
                        })
                      }
                      aria-label={`Tambah ${item.name} ke keranjang`}
                      className={`w-full inline-flex items-center justify-center gap-1 h-8 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${activeButtonTheme}`}
                    >
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Tambah</span>
                    </button>
                  ) : (
                    <div className="flex items-center justify-between gap-1 h-8 px-1 liquid-glass-pill rounded-lg">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Kurangi ${item.name}`}
                        className="w-7 h-6 inline-flex items-center justify-center rounded-md text-[#141210] dark:text-[#F5F2EE] hover:bg-orange-50 dark:hover:bg-white/10 transition-colors"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Tambah lagi ${item.name}`}
                        className="w-7 h-6 inline-flex items-center justify-center rounded-md text-[#E33100] dark:text-[#FF7A2F] hover:bg-orange-50 dark:hover:bg-white/10 transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {tier === 'regular' && (
        <section className="pt-6 border-t border-stone-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-[#141210] dark:text-[#F5F2EE]">
              <CheckCircle2
                className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F] shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>Mau pakai nama penulis untuk tugas kamu?</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-[#141210] dark:text-[#F5F2EE]">
              <CheckCircle2
                className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F] shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>Mau ada redaksi dan editor yang seleksi tugas kamu?</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('platinum')}
            className="group inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-md shadow-orange-500/20"
          >
            <span>Pindah ke Media Platinum</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </section>
      )}

      {(tier === 'platinum' || tier === 'premium') && (
        <section className="pt-6 border-t border-stone-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('pilih-media')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-[#141210] dark:text-[#F5F2EE] liquid-glass-pill hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 rounded-xl transition-all whitespace-nowrap"
          >
            <LayoutGrid
              className="h-4 w-4 shrink-0 text-[#E33100] dark:text-[#FF7A2F]"
              aria-hidden="true"
            />
            <span>Lihat kategori lainnya</span>
          </button>

          <a
            href={buildWhatsAppUrl(
              `Halo Minfo, saya sedang mencari media di kategori ${tierLabel} yang belum ada di daftar website.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600 border border-white/25 rounded-xl transition-all duration-200 whitespace-nowrap shadow-md shadow-emerald-500/25"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tanya ke Admin kalau gak ada disini</span>
          </a>
        </section>
      )}
    </div>
  );
}
