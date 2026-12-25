import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Eye, MessageCircle, Repeat, Star } from 'lucide-react';
import {
  PORTFOLIOS,
  PORTFOLIO_CATEGORIES,
  PageId,
  PortfolioCategory,
  PortfolioItem,
  buildWhatsAppUrl,
} from '../data/publisinfoData';

interface TestimonialsViewProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
  onNavigate: (page: PageId) => void;
}

const ITEMS_PER_PAGE = 6;

export function TestimonialsView({ onSelectPortfolio, onNavigate }: TestimonialsViewProps) {
  const [activeCategory, setActiveCategory] = useState<'Semua' | PortfolioCategory>('Semua');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const handleCategoryChange = (category: 'Semua' | PortfolioCategory) => {
    setActiveCategory(category);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const uniqueTestimonialItems = useMemo(
    () => PORTFOLIOS.filter((item) => item.clientReview.showInTestimonialList !== false),
    []
  );

  const filteredReviews = useMemo(() => {
    const base =
      activeCategory === 'Semua'
        ? uniqueTestimonialItems
        : uniqueTestimonialItems.filter((item) => item.category === activeCategory);

    return [
      ...base.filter(
        (item) =>
          item.id.startsWith('tk-nasionalisme-kelas') ||
          item.id.startsWith('tk-jatengku-mangrove') ||
          item.id.startsWith('tk-edisikini-hongtang') ||
          item.id.startsWith('tk-nasionalisme-nakes') ||
          item.id.startsWith('tk-leluasa') ||
          item.id.startsWith('tk-jatengku-zakat')
      ),
      ...base.filter(
        (item) =>
          !item.id.startsWith('tk-nasionalisme-kelas') &&
          !item.id.startsWith('tk-jatengku-mangrove') &&
          !item.id.startsWith('tk-edisikini-hongtang') &&
          !item.id.startsWith('tk-nasionalisme-nakes') &&
          !item.id.startsWith('tk-leluasa') &&
          !item.id.startsWith('tk-jatengku-zakat')
      ),
    ];
  }, [activeCategory, uniqueTestimonialItems]);

  const visibleReviews = useMemo(
    () => filteredReviews.slice(0, visibleCount),
    [filteredReviews, visibleCount]
  );

  const hasMore = visibleCount < filteredReviews.length;

  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya sudah melihat testimoni customer Publisinfo dan tertarik konsultasi publikasi media.'
  );

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-stone-200 dark:border-white/10 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-2">
              Testimoni Customer Publisinfo
            </div>
            <h1
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141210] dark:text-[#F5F2EE] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Kepuasan Pelanggan dengan{' '}
              <span className="bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent">
                Rating Bintang 5 Penuh.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#57524C] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
              Seluruh ulasan nyata dari mahasiswa, figur publik, pemilik UMKM, hingga tim komunikasi
              perusahaan yang telah menerbitkan berita bersama Publisinfo.
            </p>
          </div>

          <div className="liquid-glass-surface rounded-2xl px-4 py-3 flex items-center gap-3 shrink-0 self-start lg:self-auto">
            <div>
              <div className="flex items-center gap-1" aria-label="Rata-rata rating 5 dari 5 bintang">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="text-xs font-semibold text-[#57524C] dark:text-[#A8A29E] mt-1">
                Ulasan Pelanggan Terverifikasi
              </div>
            </div>
            <div className="pl-3 border-l border-black/10 dark:border-white/10 font-display text-2xl font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
              5.0
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter testimoni berdasarkan kategori pelanggan"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'Semua'}
            onClick={() => handleCategoryChange('Semua')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
              activeCategory === 'Semua'
                ? 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white border border-white/25 shadow-sm'
                : 'liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:border-[#E33100] dark:hover:border-[#FF7A2F]'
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
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white border border-white/25 shadow-sm'
                    : 'liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:border-[#E33100] dark:hover:border-[#FF7A2F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-5 sm:gap-5 pt-2">
        {visibleReviews.map((item) => (
          <article
            key={`full-review-${item.id}`}
            className="relative flex flex-col justify-between liquid-glass-surface rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E33100]/55 dark:hover:border-[#FF7A2F]/55"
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

            <div>
              <div
                className={`flex items-center justify-between gap-2 mb-3 ${
                  item.clientReview.isRepeatOrder ? 'pt-2' : ''
                }`}
              >
                <div
                  className="inline-flex items-center gap-0.5"
                  aria-label="Rating 5 dari 5 bintang"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1.5 text-xs font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
                    5.0
                  </span>
                </div>

                <span className="px-2 py-0.5 rounded-md bg-orange-100/85 dark:bg-orange-500/20 text-[#E33100] dark:text-[#FF7A2F] text-[10px] font-bold">
                  {item.category}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-[#57524C] dark:text-[#A8A29E] mb-2.5">
                <span className="font-bold text-[#E33100] dark:text-[#FF7A2F]">
                  {item.mediaName} · {item.tier}
                </span>
                <span className="tabular-nums">{item.turnaroundActual}</span>
              </div>

              <blockquote className="text-sm text-[#141210] dark:text-[#F5F2EE] leading-relaxed mb-3">
                “{item.clientReview.quote}”
              </blockquote>

              <p className="text-xs text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
                <strong className="text-[#141210] dark:text-[#F5F2EE]">Hasil: </strong>
                {item.clientReview.outcome}
              </p>
            </div>

            <div className="pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#141210] dark:text-[#F5F2EE] truncate">
                  {item.clientReview.clientName}
                </div>
                <div className="text-xs text-[#57524C] dark:text-[#A8A29E] truncate">
                  {item.clientReview.role}, {item.clientReview.company}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPortfolio(item)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] liquid-glass-pill hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Lihat Berita</span>
              </button>
            </div>
          </article>
        ))}
      </div>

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

      <div className="pt-2 text-center">
        <p className="font-display text-lg sm:text-xl font-bold bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF7A2F] dark:to-amber-400 bg-clip-text text-transparent">
          Dan masih banyak lagi ++
        </p>
      </div>

      <section className="pt-6 border-t border-stone-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#141210] dark:text-[#F5F2EE]">
            Siap menerbitkan berita Anda berikutnya?
          </h2>
          <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] mt-1">
            Lihat contoh berita lengkap di Portofolio atau konsultasikan media terbaik ke Minfo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('portofolio')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#141210] dark:text-[#F5F2EE] liquid-glass-pill hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 rounded-xl transition-colors whitespace-nowrap"
          >
            <span>Buka Portofolio</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
          <a
            href={consultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap shadow-sm shadow-orange-500/20"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi Sekarang</span>
          </a>
        </div>
      </section>
    </div>
  );
}
