import { ArrowRight, CheckCircle2, Clock, MessageCircle, XCircle, Zap } from 'lucide-react';
import { MEDIA_COMPARISONS, PageId, buildWhatsAppUrl } from '../data/publisinfoData';
import { MediaTierIcon } from './MediaTierIcon';

interface ComparisonViewProps {
  onNavigate: (page: PageId) => void;
}

export function ComparisonView({ onNavigate }: ComparisonViewProps) {
  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi mengenai perbedaan Media Regular, Platinum, dan Premium.'
  );

  return (
    <div className="space-y-10">
      <header className="pb-6 border-b border-stone-200 dark:border-white/10">
        <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-2">
          Panduan Pemilihan Kategori Media
        </div>
        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141210] dark:text-[#F5F2EE] mb-3"
          style={{ textWrap: 'balance' }}
        >
          Perbedaan{' '}
          <span className="bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent">
            Media Regular, Platinum, dan Premium.
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#57524C] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
          Pahami karakteristik masing-masing kategori sebelum memasukkan media ke keranjang agar
          hasil publikasi sesuai dengan tujuan tugas maupun promosi Anda.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {MEDIA_COMPARISONS.map((tier) => {
          const targetPage: PageId =
            tier.id === 'regular' ? 'regular' : tier.id === 'platinum' ? 'platinum' : 'premium';

          const cardTheme =
            tier.id === 'regular'
              ? 'liquid-glass-regular'
              : tier.id === 'platinum'
              ? 'liquid-glass-platinum'
              : 'liquid-glass-premium';

          const textTheme =
            tier.id === 'regular'
              ? 'text-slate-700 dark:text-slate-300'
              : tier.id === 'platinum'
              ? 'text-[#E33100] dark:text-[#FF7A2F]'
              : 'text-amber-800 dark:text-amber-300';

          const btnTheme =
            tier.id === 'regular'
              ? 'bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-800 hover:to-slate-700 text-white'
              : tier.id === 'platinum'
              ? 'bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] text-white shadow-sm shadow-orange-500/20'
              : 'bg-gradient-to-r from-amber-700 to-amber-500 hover:from-amber-800 hover:to-amber-600 text-white';

          return (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 ${cardTheme}`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <MediaTierIcon tier={tier.id} className="w-10 h-10" />
                  <div>
                    <span className={`text-xs font-bold ${textTheme}`}>{tier.subtitle}</span>
                    <h2 className="font-display text-2xl font-bold text-[#141210] dark:text-[#F5F2EE]">
                      {tier.title}
                    </h2>
                    <div className={`text-xs font-bold tabular-nums ${textTheme}`}>
                      {tier.id === 'regular'
                        ? 'Mulai dari Rp 24.000'
                        : tier.id === 'platinum'
                        ? 'Mulai dari Rp 65.000'
                        : 'Mulai dari Rp 600.000'}
                    </div>
                  </div>
                </div>

                <div className="mb-5 pb-4 border-b border-black/10 dark:border-white/10 w-full space-y-1.5">
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${textTheme}`}
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Estimasi Tayang: {tier.eta}</span>
                  </div>
                  {tier.id === 'platinum' && (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                      <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Ekspress 60 menit tersedia</span>
                    </div>
                  )}
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.points.map((point) => (
                    <li key={point.label} className="flex items-start gap-2.5 text-sm">
                      {point.positive ? (
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={
                          pColor(point.positive)
                        }
                      >
                        {point.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(targetPage)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap ${btnTheme}`}
              >
                <span>Buka Daftar {tier.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>

      <div className="pt-6 border-t border-stone-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141210] dark:text-[#F5F2EE] mb-1">
            Butuh bantuan memilih media terbaik?
          </h3>
          <p className="text-sm text-[#57524C] dark:text-[#A8A29E] max-w-xl">
            Ceritakan kebutuhan tugas atau target promosi Anda ke Minfo. Kami bantu rekomendasikan
            media terbaik dari 200+ daftar yang tersedia.
          </p>
        </div>
        <a
          href={consultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap shrink-0 shadow-md shadow-orange-500/20"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Konsultasi Sekarang</span>
        </a>
      </div>
    </div>
  );
}

function pColor(positive: boolean) {
  return positive
    ? 'text-[#141210] dark:text-[#F5F2EE] font-medium'
    : 'text-[#57524C] dark:text-[#A8A29E]';
}
