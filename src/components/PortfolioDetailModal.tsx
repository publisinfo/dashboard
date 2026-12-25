import { useEffect } from 'react';
import { ArrowUpRight, Clock, MessageCircle, Repeat, Star, X } from 'lucide-react';
import { PortfolioItem, buildWhatsAppUrl } from '../data/publisinfoData';
import { EditorialImage } from './EditorialImage';

interface PortfolioDetailModalProps {
  portfolio: PortfolioItem | null;
  onClose: () => void;
}

export function PortfolioDetailModal({ portfolio, onClose }: PortfolioDetailModalProps) {
  useEffect(() => {
    if (!portfolio) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [portfolio, onClose]);

  if (!portfolio) return null;

  const orderMediaUrl = buildWhatsAppUrl(
    `Halo Minfo, saya tertarik dengan media ${portfolio.mediaName} seperti pada contoh portofolio "${portfolio.headline}".`
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto liquid-glass-panel rounded-3xl border border-white/85 dark:border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 liquid-glass-panel flex items-start justify-between gap-4 px-6 py-5 border-b border-stone-300/55 dark:border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57524C] dark:text-[#A8A29E] mb-1.5">
              <span className="px-2 py-0.5 rounded-md bg-orange-100/90 dark:bg-orange-500/20 text-[#E33100] dark:text-[#FF7A2F] font-bold">
                {portfolio.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#E33100] dark:text-[#FF7A2F]">
                {portfolio.mediaName}
              </span>
              <span aria-hidden="true">·</span>
              <span>Media {portfolio.tier}</span>
              <span aria-hidden="true">·</span>
              <span>{portfolio.publishedDate}</span>
            </div>
            <h3
              id="portfolio-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#141210] dark:text-[#F5F2EE] leading-snug"
            >
              {portfolio.headline}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail portofolio"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:text-[#141210] dark:hover:text-white transition-colors shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {portfolio.imageSrc && (
            <EditorialImage
              src={portfolio.imageSrc}
              alt={portfolio.imageAlt}
              fallbackTitle={portfolio.mediaName}
              fallbackSubtitle={portfolio.headline}
              className="w-full aspect-[16/9] rounded-xl border border-stone-200 dark:border-white/10"
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-stone-200 dark:border-white/10">
            <div>
              <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] mb-0.5">
                Portal Media
              </div>
              <div className="text-sm font-bold text-[#141210] dark:text-[#F5F2EE]">
                {portfolio.mediaDomain}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] mb-0.5">
                Waktu Tayang Aktual
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{portfolio.turnaroundActual}</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] mb-0.5">
                Jangkauan Pembaca
              </div>
              <div className="text-sm font-bold text-[#141210] dark:text-[#F5F2EE]">
                {portfolio.reachMetric}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#141210] dark:text-[#F5F2EE] mb-2">
              Cuplikan Teras Berita
            </h4>
            <p className="text-sm text-[#141210] dark:text-[#E7E2DC] leading-relaxed pl-4 border-l-2 border-[#E33100] dark:border-[#FF7A2F]">
              {portfolio.articleLead}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#141210] dark:text-[#F5F2EE] mb-2">
              Pendampingan Redaksi Publisinfo
            </h4>
            <p className="text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
              {portfolio.summary}
            </p>
          </div>

          <div className="border-t border-stone-200 dark:border-white/10 pt-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <h4 className="font-display text-sm font-bold text-[#141210] dark:text-[#F5F2EE]">
                  Ulasan Klien Terkait
                </h4>
                {portfolio.clientReview.isRepeatOrder && (
                  <span className="inline-flex items-center gap-1 pl-2 pr-2.5 py-0.5 rounded-tl-lg rounded-bl-lg rounded-tr-md rounded-br-sm bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white text-[10px] font-extrabold tracking-wide leading-tight whitespace-nowrap shadow-xs">
                    <Repeat className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Repeat Order</span>
                  </span>
                )}
              </div>
              <div
                className="inline-flex items-center gap-0.5"
                aria-label={`Rating ${portfolio.clientReview.rating} dari 5 bintang`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <blockquote className="text-sm text-[#141210] dark:text-[#F5F2EE] leading-relaxed mb-2">
              “{portfolio.clientReview.quote}”
            </blockquote>
            <p className="text-xs text-[#57524C] dark:text-[#A8A29E] mb-2">
              <span className="font-semibold text-[#E33100] dark:text-[#FF7A2F]">Hasil nyata: </span>
              {portfolio.clientReview.outcome}
            </p>
            <div className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE]">
              {portfolio.clientReview.clientName}{' '}
              <span className="font-normal text-[#57524C] dark:text-[#A8A29E]">
                — {portfolio.clientReview.role}, {portfolio.clientReview.company}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200 dark:border-white/10 flex flex-col sm:flex-row gap-3">
            <a
              href={portfolio.newsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#141210] dark:text-[#F5F2EE] liquid-glass-pill hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>Buka Berita Asli</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={orderMediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap shadow-md shadow-orange-500/20"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Pesan Media Ini via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
