import {
  ArrowRight,
  CheckCircle2,
  Clock,
  GitCompareArrows,
  MessageCircle,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BUNDLING_PACKAGES,
  PLATINUM_MEDIA,
  PREMIUM_MEDIA,
  PageId,
  REGULAR_MEDIA,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { MediaTierIcon } from './MediaTierIcon';

interface SelectMediaTransitionViewProps {
  onNavigate: (page: PageId) => void;
}

export function SelectMediaTransitionView({ onNavigate }: SelectMediaTransitionViewProps) {
  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi memilih kategori media yang tepat di Publisinfo.'
  );

  const options: {
    pageId: PageId;
    tier: 'regular' | 'platinum' | 'premium' | 'bundling';
    title: string;
    startingPrice?: string;
    eta: string;
    countLabel: string;
    points: { label: string; positive: boolean }[];
    recommended?: boolean;
    cardStyle: string;
    accentText: string;
    ctaLabel: string;
    ctaStyle: string;
  }[] = [
    {
      pageId: 'platinum',
      tier: 'platinum',
      title: 'Media Platinum',
      startingPrice: 'Mulai dari Rp 65.000',
      eta: 'Rata-rata 1 - 8 jam (Maks 1x24 jam)',
      countLabel: `${PLATINUM_MEDIA.length} Media`,
      recommended: true,
      points: [
        { label: 'Cocok untuk tugas & promosi', positive: true },
        { label: 'Media massa/berita resmi', positive: true },
        { label: 'Seleksi redaksi & editor', positive: true },
        { label: 'Cantumkan nama penulis & opsi Ekspress 60 Menit', positive: true },
      ],
      cardStyle:
        'liquid-glass-platinum hover:shadow-2xl hover:shadow-orange-500/20',
      accentText: 'text-[#E33100] dark:text-[#FF7A2F]',
      ctaLabel: 'Pilih Media Platinum',
      ctaStyle:
        'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 hover:from-[#CC2C00] hover:to-[#E33100] text-white shadow-sm shadow-orange-500/20',
    },
    {
      pageId: 'regular',
      tier: 'regular',
      title: 'Media Regular',
      startingPrice: 'Mulai dari Rp 24.000',
      eta: '5 - 24 jam (Ekspress < 60 Menit tersedia)',
      countLabel: `${REGULAR_MEDIA.length} Pilihan`,
      points: [
        { label: 'Bisa untuk tugas · Opsi Ekspress < 60m', positive: true },
        { label: 'Platform blogger (bukan media berita)', positive: false },
        { label: 'Tidak cocok untuk promosi', positive: false },
        { label: 'Tanpa nama penulis & seleksi redaksi/editor', positive: false },
      ],
      cardStyle:
        'liquid-glass-regular hover:shadow-xl hover:shadow-slate-500/15',
      accentText: 'text-slate-700 dark:text-slate-300',
      ctaLabel: 'Pilih Media Regular',
      ctaStyle:
        'bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-800 hover:to-slate-700 text-white',
    },
    {
      pageId: 'premium',
      tier: 'premium',
      title: 'Media Premium',
      startingPrice: 'Mulai dari Rp 600.000',
      eta: '1 - 5 Hari Kerja',
      countLabel: `${PREMIUM_MEDIA.length} Media`,
      points: [
        { label: 'Media nasional ternama (Tribun, Kontan, dll.)', positive: true },
        { label: 'Cocok untuk promosi & tugas', positive: true },
        { label: 'Seleksi redaksi & editor ketat', positive: true },
        { label: 'Tidak bisa cantumkan nama penulis', positive: false },
      ],
      cardStyle:
        'liquid-glass-premium hover:shadow-xl hover:shadow-amber-500/15',
      accentText: 'text-amber-800 dark:text-amber-300',
      ctaLabel: 'Pilih Media Premium',
      ctaStyle:
        'bg-gradient-to-r from-amber-700 to-amber-500 hover:from-amber-800 hover:to-amber-600 text-white',
    },
    {
      pageId: 'bundling',
      tier: 'bundling',
      title: 'Paket Bundling & Spesial',
      eta: 'Mulai < 60 Menit',
      countLabel: `${BUNDLING_PACKAGES.length + 1} Paket`,
      points: [
        { label: 'Lebih hemat publikasi multi-media sekaligus', positive: true },
        { label: 'Tersedia Paket Murah, Solid, Viral & Mahasiswa', positive: true },
        { label: 'Paket Spesial bebas pilih min. 10 media', positive: true },
        { label: 'Estimasi tayang mulai < 60 menit', positive: true },
      ],
      cardStyle:
        'liquid-glass-surface border-orange-300/65 dark:border-orange-500/35 hover:border-[#E33100] dark:hover:border-[#FF7A2F] hover:shadow-xl hover:shadow-orange-500/10',
      accentText: 'text-[#E33100] dark:text-[#FF7A2F]',
      ctaLabel: 'Pilih Paket Bundling',
      ctaStyle:
        'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 hover:from-[#CC2C00] hover:to-[#E33100] text-white',
    },
  ];

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-stone-200 dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-2">
            Pilih Kategori Media
          </div>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141210] dark:text-[#F5F2EE] mb-2.5"
            style={{ textWrap: 'balance' }}
          >
            Ingin Publikasi di{' '}
            <span className="bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent">
              Kategori Media Mana?
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#57524C] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
            Silakan pilih kategori media sesuai target publikasi Anda untuk langsung melihat daftar
            medianya dan memasukkannya ke keranjang.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('perbedaan')}
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap shrink-0"
        >
          <GitCompareArrows className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Lihat Perbedaan Lengkap</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {options.map((item) => (
          <button
            key={item.pageId}
            type="button"
            onClick={() => onNavigate(item.pageId)}
            className={`group text-left rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${item.cardStyle}`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="inline-flex items-center gap-3">
                  <MediaTierIcon tier={item.tier} className="w-10 h-10" />
                  <div>
                    <div className={`text-xs font-bold ${item.accentText}`}>{item.countLabel}</div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141210] dark:text-[#F5F2EE]">
                      {item.title}
                    </h2>
                  </div>
                </div>

                {item.recommended && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#E33100] to-[#FF6219] text-white text-[11px] font-bold tracking-wide shrink-0 shadow-xs">
                    <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Rekomendasi</span>
                  </span>
                )}
              </div>

              {item.startingPrice && (
                <div className={`text-sm font-bold tabular-nums mb-3 ${item.accentText}`}>
                  {item.startingPrice}
                </div>
              )}

              <ul className="space-y-1.5 text-xs sm:text-[13px] mb-4">
                {item.points.map((point) => (
                  <li key={point.label} className="flex items-start gap-2">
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
                        point.positive
                          ? 'text-[#141210] dark:text-[#F5F2EE] font-medium'
                          : 'text-[#57524C] dark:text-[#A8A29E]'
                      }
                    >
                      {point.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141210] dark:text-[#F5F2EE]">
                  <Clock className={`h-3.5 w-3.5 shrink-0 ${item.accentText}`} aria-hidden="true" />
                  <span>Estimasi: {item.eta}</span>
                </div>
                {item.tier === 'platinum' && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                    <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Ekspress 60 menit tersedia</span>
                  </div>
                )}
              </div>

              <div
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap ${item.ctaStyle}`}
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="pt-5 border-t border-stone-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E]">
          Masih butuh arahan memilih media yang paling sesuai dengan tujuan Anda?
        </p>
        <a
          href={consultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#141210] dark:text-[#F5F2EE] border border-stone-300 dark:border-white/20 hover:border-[#E33100] dark:hover:border-[#FF7A2F] rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle
            className="h-4 w-4 shrink-0 text-[#E33100] dark:text-[#FF7A2F]"
            aria-hidden="true"
          />
          <span>Konsultasi Sekarang</span>
        </a>
      </div>
    </div>
  );
}
