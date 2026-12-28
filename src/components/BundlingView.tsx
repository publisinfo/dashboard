import { useMemo, useState } from 'react';
import {
  Clock,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  BUNDLING_PACKAGES,
  PLATINUM_MEDIA,
  PREMIUM_MEDIA,
  REGULAR_MEDIA,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { CartItem } from '../hooks/usePublisinfoStore';
import { MediaTierIcon } from './MediaTierIcon';
import { PageHeroHeader } from './PageHeroHeader';

interface BundlingViewProps {
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onOpenCart: () => void;
}

const ALL_SELECTABLE_MEDIA = [
  ...REGULAR_MEDIA.map((m) => ({ id: m.id, name: m.name, tier: 'Regular' })),
  ...PLATINUM_MEDIA.map((m) => ({ id: m.id, name: m.name, tier: 'Platinum' })),
  ...PREMIUM_MEDIA.map((m) => ({ id: m.id, name: m.name, tier: 'Premium' })),
];

export function BundlingView({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
}: BundlingViewProps) {
  const [specialSearch, setSpecialSearch] = useState('');
  const [selectedSpecialNames, setSelectedSpecialNames] = useState<string[]>([]);
  const [specialAddedMsg, setSpecialAddedMsg] = useState(false);

  const filteredSpecialMedia = useMemo(() => {
    const q = specialSearch.trim().toLowerCase();
    if (!q) return ALL_SELECTABLE_MEDIA;
    return ALL_SELECTABLE_MEDIA.filter(
      (m) => m.name.toLowerCase().includes(q) || m.tier.toLowerCase().includes(q)
    );
  }, [specialSearch]);

  const toggleSpecialMedia = (name: string) => {
    setSelectedSpecialNames((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const isSpecialReady = selectedSpecialNames.length >= 10;

  const handleAddSpecialToCart = () => {
    if (!isSpecialReady) return;
    onAddToCart({
      id: `bundle-spesial-${Date.now()}`,
      name: `Paket Spesial (${selectedSpecialNames.length} Media Pilihan)`,
      tierLabel: 'Paket Spesial',
      tierKey: 'bundling',
      eta: 'Sesuai media pilihan',
      customMediaList: selectedSpecialNames,
    });
    setSpecialAddedMsg(true);
    setTimeout(() => setSpecialAddedMsg(false), 2200);
  };

  const specialDirectWaUrl = buildWhatsAppUrl(
    `Halo Minfo, saya tertarik dengan media Paket Spesial (${selectedSpecialNames.length} media pilihan): ${selectedSpecialNames.join(', ')}.`
  );

  return (
    <div className="space-y-8">
      <PageHeroHeader
        accentTone="platinum"
        leading={<MediaTierIcon tier="bundling" className="w-12 h-12 ring-2 ring-white/50 rounded-2xl shadow-md" />}
        kicker="Nuansa Oranye · Paket Bundling & Paket Spesial"
        title={
          <h1 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Pilihan Paket Bundling Publisinfo
          </h1>
        }
        rightSlot={
          <button
            type="button"
            onClick={onOpenCart}
            className="btn-shimmer inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-[#141210] dark:text-white bg-white/95 dark:bg-gradient-to-r dark:from-[#E33100] dark:to-[#FF6219] hover:scale-[1.02] rounded-full transition-all whitespace-nowrap shrink-0 shadow-md"
          >
            <ShoppingBag className="h-4 w-4 text-[#E33100] dark:text-white" aria-hidden="true" />
            <span>Keranjang ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BUNDLING_PACKAGES.map((pkg) => {
          const cartEntry = cart.find((c) => c.id === pkg.id);
          const qty = cartEntry?.quantity ?? 0;

          return (
            <article
              key={pkg.id}
              className="flex flex-col justify-between liquid-glass-platinum rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <MediaTierIcon tier="bundling" className="w-8 h-8" />
                    <span className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
                      {pkg.badge || 'Paket Bundling'}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#57524C] dark:text-[#A8A29E]">
                    <Clock
                      className="h-3.5 w-3.5 text-[#E33100] dark:text-[#FF7A2F]"
                      aria-hidden="true"
                    />
                    <span>{pkg.eta}</span>
                  </span>
                </div>

                <h2 className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
                  {pkg.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-3">
                  {pkg.description}
                </p>

                <div className="liquid-glass-pill rounded-xl p-3 mb-4">
                  <div className="text-[11px] font-semibold text-[#E33100] dark:text-[#FF7A2F] mb-1">
                    Media Termasuk:
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#141210] dark:text-[#F5F2EE]">
                    {pkg.mediaIncluded.join(' + ')}
                  </div>
                </div>
              </div>

              <div>
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        id: pkg.id,
                        name: `${pkg.name} (${pkg.mediaIncluded.join(' + ')})`,
                        tierLabel: 'Paket Bundling',
                        tierKey: 'bundling',
                        eta: pkg.eta,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap shadow-xs"
                  >
                    <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Tambah ke Keranjang</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2 px-3 py-1.5 liquid-glass-pill rounded-xl">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(pkg.id, -1)}
                      aria-label={`Kurangi ${pkg.name}`}
                      className="w-8 h-7 inline-flex items-center justify-center rounded-md text-[#141210] dark:text-[#F5F2EE] hover:bg-orange-50 dark:hover:bg-white/10"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
                      {qty} di Keranjang
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(pkg.id, 1)}
                      aria-label={`Tambah lagi ${pkg.name}`}
                      className="w-8 h-7 inline-flex items-center justify-center rounded-md text-[#E33100] dark:text-[#FF7A2F] hover:bg-orange-50 dark:hover:bg-white/10"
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

      <section className="pt-6 border-t border-stone-200 dark:border-white/10 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Paket Spesial (Pilih Minimal 10 Media)</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141210] dark:text-[#F5F2EE]">
              Pilih Sendiri Minimal 10 Media ke Keranjang
            </h2>
          </div>

          <div className="shrink-0 min-w-[200px]">
            <div className="font-display text-base font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
              {selectedSpecialNames.length}{' '}
              <span className="text-xs font-normal text-[#57524C] dark:text-[#A8A29E]">
                / min. 10 media
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full bg-stone-200 dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E33100] to-[#FF6219] transition-all duration-200"
                style={{ width: `${Math.min(100, (selectedSpecialNames.length / 10) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <Search
            className="h-4 w-4 text-[#57524C] dark:text-[#B8B0A8] absolute left-3.5 top-1/2 -translate-y-1/2 z-10"
            aria-hidden="true"
          />
          <input
            type="text"
            value={specialSearch}
            onChange={(e) => setSpecialSearch(e.target.value)}
            placeholder="Cari media untuk Paket Spesial..."
            aria-label="Cari media untuk Paket Spesial"
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm liquid-glass-pill rounded-xl text-[#141210] dark:text-[#F5F2EE] placeholder:text-[#57524C] dark:placeholder:text-[#B8B0A8] focus:outline-none focus:border-[#E33100] dark:focus:border-[#FF7A2F]"
          />
        </div>

        <div className="max-h-64 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5 py-1">
          {filteredSpecialMedia.map((media) => {
            const isChecked = selectedSpecialNames.includes(media.name);
            return (
              <button
                key={media.id}
                type="button"
                onClick={() => toggleSpecialMedia(media.name)}
                className={`flex items-center justify-between gap-1.5 px-3 py-2 rounded-xl text-left text-[11px] sm:text-xs transition-all ${
                  isChecked
                    ? 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white border border-white/25 font-semibold'
                    : 'liquid-glass-pill text-[#141210] dark:text-[#E7E2DC] hover:border-[#E33100] dark:hover:border-[#FF7A2F]'
                }`}
              >
                <span className="truncate">{media.name}</span>
                <span
                  className={`text-[9px] shrink-0 ${
                    isChecked ? 'text-white/95' : 'text-[#57524C] dark:text-[#B8B0A8]'
                  }`}
                >
                  {media.tier}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            disabled={!isSpecialReady}
            onClick={handleAddSpecialToCart}
            className={`flex-1 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap ${
              isSpecialReady
                ? 'bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] text-white shadow-sm shadow-orange-500/20'
                : 'bg-stone-200 dark:bg-white/10 text-stone-500 dark:text-stone-400 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {specialAddedMsg
                ? 'Masuk ke Keranjang!'
                : isSpecialReady
                ? `Tambah Paket Spesial (${selectedSpecialNames.length} Media)`
                : `Pilih ${10 - selectedSpecialNames.length} Media Lagi`}
            </span>
          </button>

          {isSpecialReady && (
            <a
              href={specialDirectWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] border border-[#E33100] dark:border-[#FF7A2F] hover:bg-orange-50 dark:hover:bg-white/5 rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Checkout WA</span>
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
