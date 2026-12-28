import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Eye,
  MessageCircle,
  Repeat,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  PORTFOLIOS,
  PORTFOLIO_CATEGORIES,
  PageId,
  PortfolioCategory,
  PortfolioItem,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { EditorialImage } from './EditorialImage';
import { PageHeroHeader } from './PageHeroHeader';
import { RevealOnScroll } from './RevealOnScroll';

interface PortfolioSectionProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
  onNavigate: (page: PageId) => void;
}

const ITEMS_PER_PAGE = 6;

export function PortfolioSection({ onSelectPortfolio, onNavigate }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'Semua' | PortfolioCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const handleCategoryChange = (category: 'Semua' | PortfolioCategory) => {
    setActiveCategory(category);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPortfolios = useMemo(() => {
    return PORTFOLIOS.filter((item) => {
      if (activeCategory !== 'Semua' && item.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const searchableText = [
        item.mediaName,
        item.mediaDomain,
        item.tier,
        item.category,
        item.headline,
        item.articleLead,
        item.summary,
      ]
        .join(' ')
        .toLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const askMinfoExampleUrl = useMemo(() => {
    const queryText = searchQuery.trim();
    const categoryText = activeCategory !== 'Semua' ? ` (kategori ${activeCategory})` : '';
    const message = queryText
      ? `Halo Minfo, saya sedang mencari contoh publikasi di media "${queryText}"${categoryText}. Boleh minta contoh beritanya?`
      : `Halo Minfo, saya ingin meminta contoh publikasi media di Publisinfo${categoryText}.`;
    return buildWhatsAppUrl(message);
  }, [searchQuery, activeCategory]);

  const visiblePortfolios = useMemo(
    () => filteredPortfolios.slice(0, visibleCount),
    [filteredPortfolios, visibleCount]
  );

  const hasMore = visibleCount < filteredPortfolios.length;

  const marqueeReviews = useMemo(() => {
    const unique = PORTFOLIOS.filter((item) => item.clientReview.showInTestimonialList !== false);
    const repeatOrders = unique.filter((item) => item.clientReview.isRepeatOrder);
    const others = unique.filter((item) => !item.clientReview.isRepeatOrder);
    const mixed: typeof unique = [];
    const maxLen = Math.max(repeatOrders.length, others.length);
    for (let i = 0; i < maxLen; i += 1) {
      if (repeatOrders[i]) mixed.push(repeatOrders[i]);
      if (others[i]) mixed.push(others[i]);
    }
    return mixed.slice(0, 16);
  }, []);

  return (
    <div className="space-y-8 sm:space-y-10">
      <PageHeroHeader
        kicker="Portofolio Media & Testimoni Publisinfo"
        title={
          <h1
            className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Contoh Tayangan dari{' '}
            <span className="text-[#B82800] dark:text-[#FFAD66]">
              Berbagai Media
            </span>
          </h1>
        }
        description="Pilih kategori atau cari nama media yang kamu cari disini."
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('testimoni')}
            className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#141210] dark:text-white bg-white/92 dark:bg-white/14 hover:bg-white dark:hover:bg-white/24 backdrop-blur-md border border-white/80 dark:border-white/25 rounded-full transition-all whitespace-nowrap shadow-sm"
          >
            <span className="inline-flex items-center gap-0.5 text-amber-500">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>5.0</span>
            </span>
            <span>Lihat Semua Testimoni</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        }
        bottomSlot={
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            <div className="relative lg:col-span-4">
              <Search
                className="h-4 w-4 text-[#0F294D]/75 dark:text-slate-300 absolute left-3.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Cari media pilihan kamu"
                aria-label="Cari media pilihan kamu"
                className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm bg-white/95 dark:bg-[#121622]/90 border border-sky-200/90 dark:border-white/25 rounded-xl text-[#0B2242] dark:text-white placeholder:text-[#475569] dark:placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B5CC4]/40 dark:focus:ring-[#FF7A2F] transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#475569] dark:text-slate-300 hover:text-[#B82800] dark:hover:text-[#FF7A2F] transition-colors"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter portofolio berdasarkan kategori"
              className="lg:col-span-8 flex flex-wrap lg:justify-end items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'Semua'}
                onClick={() => handleCategoryChange('Semua')}
                className={`h-9 px-3.5 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
                  activeCategory === 'Semua'
                    ? 'bg-[#0B2242] dark:bg-gradient-to-r dark:from-[#E33100] dark:to-[#FF6219] text-white shadow-sm'
                    : 'bg-white/95 dark:bg-white/15 text-[#0F294D] dark:text-white hover:bg-white dark:hover:bg-white/25 border border-sky-200/90 dark:border-white/20 shadow-xs'
                }`}
              >
                Semua
              </button>
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`h-9 px-3.5 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0B2242] dark:bg-gradient-to-r dark:from-[#E33100] dark:to-[#FF6219] text-white shadow-sm'
                        : 'bg-white/95 dark:bg-white/15 text-[#0F294D] dark:text-white hover:bg-white dark:hover:bg-white/25 border border-sky-200/90 dark:border-white/20 shadow-xs'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        }
      />

      {filteredPortfolios.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visiblePortfolios.map((item) => (
          <article
            key={item.id}
            onClick={() => onSelectPortfolio(item)}
            className="group cursor-pointer flex flex-col justify-between liquid-glass-surface rounded-[24px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#E33100]/65 dark:hover:border-[#FF7A2F]/65 hover:shadow-xl"
          >
            <div>
              <div className="relative">
                <EditorialImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.mediaName}
                  fallbackSubtitle={item.headline}
                  className="w-full aspect-[16/10] border-b border-stone-200 dark:border-white/10"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-white text-[10px] font-bold tracking-wide border border-white/20">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2.5">
                    <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#E33100] dark:text-[#FF7A2F] group-hover:text-[#CC2C00] dark:group-hover:text-amber-400 transition-colors leading-tight">
                      {item.mediaName}
                    </h2>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide border ${
                        item.tier === 'Platinum'
                          ? 'bg-orange-500/12 text-[#E33100] dark:text-[#FF8A4C] border-orange-500/30'
                          : item.tier === 'Premium'
                          ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30'
                          : 'bg-slate-500/12 text-slate-700 dark:text-slate-300 border-slate-500/30'
                      }`}
                    >
                      {item.tier}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-[#57524C] dark:text-[#B8B0A8]">
                    <span>{item.mediaDomain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.publishedDate}</span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-stone-200/80 dark:border-white/10 space-y-1.5">
                  <h3 className="font-display text-sm sm:text-[15px] font-semibold text-[#141210] dark:text-[#F5F2EE] leading-snug line-clamp-2">
                    {item.headline}
                  </h3>
                  <p className="text-xs text-[#57524C] dark:text-[#A8A29E] leading-relaxed line-clamp-2">
                    {item.articleLead}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-1 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPortfolio(item);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold text-[#141210] dark:text-[#F5F2EE] liquid-glass-pill rounded-xl transition-colors whitespace-nowrap"
              >
                <Eye
                  className="h-3.5 w-3.5 text-[#E33100] dark:text-[#FF7A2F] shrink-0"
                  aria-hidden="true"
                />
                <span>Detail Portofolio</span>
              </button>
              <a
                href={item.newsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap"
              >
                <span>Buka Berita</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
        </div>
      ) : (
        <div className="liquid-glass-surface rounded-2xl p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E33100]/15 to-amber-400/20 border border-[#E33100]/25 flex items-center justify-center">
            <Search className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#141210] dark:text-[#F5F2EE]">
              Contoh media belum ditemukan
            </h2>
            <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
              Belum ada contoh yang cocok untuk{' '}
              <span className="font-bold text-[#141210] dark:text-[#F5F2EE]">
                “{searchQuery.trim()}”
              </span>
              {activeCategory !== 'Semua' ? ` di kategori ${activeCategory}` : ''}. Tenang, tim kami
              punya banyak arsip contoh lainnya yang bisa langsung dikirimkan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
            <a
              href={askMinfoExampleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl shadow-md shadow-orange-500/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tanya ke Minfo untuk contohnya</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('Semua');
                setVisibleCount(ITEMS_PER_PAGE);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-bold text-[#57524C] dark:text-[#D6D0C9] liquid-glass-pill hover:border-[#E33100]/50 dark:hover:border-[#FF7A2F]/50 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>Reset Pencarian</span>
            </button>
          </div>
        </div>
      )}

      {hasMore && (
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-extrabold text-white bg-gradient-to-r from-[#E33100] via-[#FF6219] to-amber-500 hover:from-[#CC2C00] hover:via-[#E33100] hover:to-[#FF6219] border border-white/30 rounded-2xl shadow-lg shadow-orange-500/30 ring-2 ring-orange-400/35 hover:ring-orange-400/60 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
          >
            <span>Lihat lebih banyak</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {filteredPortfolios.length > 0 && !hasMore && (
        <div className="pt-2 text-center">
          <p className="font-display text-lg sm:text-xl font-bold bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF7A2F] dark:to-amber-400 bg-clip-text text-transparent">
            Dan masih banyak lagi ++
          </p>
        </div>
      )}

      <RevealOnScroll>
        <section className="pt-6 border-t border-stone-200 dark:border-white/10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1">
              Testimoni Customer Publisinfo
            </p>
            <h2 className="font-display text-2xl font-bold text-[#141210] dark:text-[#F5F2EE]">
              Ulasan Bintang 5 dari Berbagai Pelanggan
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('testimoni')}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Lihat Semua Testimoni</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          className="marquee-wrapper marquee-mask relative overflow-hidden py-4"
          aria-label="Testimoni berjalan pelanggan Publisinfo"
        >
          <div className="flex w-max animate-marquee items-stretch gap-4">
            {[...marqueeReviews, ...marqueeReviews].map((item, idx) => (
              <button
                key={`marquee-rev-${item.id}-${idx}`}
                type="button"
                onClick={() => onNavigate('testimoni')}
                className="relative w-[300px] sm:w-[340px] text-left liquid-glass-surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-[#E33100]/65 dark:hover:border-[#FF7A2F]/65 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
              >
                {item.clientReview.isRepeatOrder && (
                  <div className="absolute -top-2.5 -right-1.5 z-10 pointer-events-none">
                    <span className="relative inline-flex items-center gap-1 pl-2 pr-2.5 py-0.5 rounded-tl-lg rounded-bl-lg rounded-tr-md rounded-br-none bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white text-[10px] sm:text-[11px] font-extrabold tracking-wide leading-tight whitespace-nowrap border border-emerald-200/80 dark:border-emerald-200/45 ring-2 ring-white/85 dark:ring-[#120F0E]/90 shadow-[0_6px_14px_-3px_rgba(16,185,129,0.5)]">
                      <Repeat className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Repeat Order</span>
                      <span
                        className="absolute top-full right-0 w-1.5 h-1.5 bg-emerald-900 dark:bg-emerald-950 [clip-path:polygon(0_0,100%_0,0_100%)]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                )}

                <div className="space-y-2.5">
                  <div
                    className={`flex items-center justify-between gap-2 ${
                      item.clientReview.isRepeatOrder ? 'pt-2' : ''
                    }`}
                  >
                    <div className="inline-flex items-center gap-0.5" aria-label="Rating 5 dari 5">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-[#E33100] dark:text-[#FF7A2F] truncate">
                      {item.category}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#141210] dark:text-[#F5F2EE] leading-relaxed line-clamp-3">
                    “{item.clientReview.quote}”
                  </p>
                </div>

                <div className="pt-2.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE] truncate">
                      {item.clientReview.clientName}
                    </div>
                    <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] truncate">
                      {item.clientReview.role} · {item.mediaName}
                    </div>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#E33100] dark:text-[#FF7A2F] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      </RevealOnScroll>
    </div>
  );
}
