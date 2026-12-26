import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  GitCompareArrows,
  HeartHandshake,
  Layers,
  MessageCircle,
  Repeat,
  Share2,
  ShieldCheck,
  Star,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  ADVANTAGES,
  BUNDLING_PACKAGES,
  ESTIMASI_TAYANG,
  HERO_METRICS,
  MEDIA_COMPARISONS,
  PLATINUM_MEDIA,
  PORTFOLIOS,
  PREMIUM_MEDIA,
  PageId,
  REGULAR_MEDIA,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { MediaTierIcon } from './MediaTierIcon';

interface HomeLandingViewProps {
  onNavigate: (page: PageId) => void;
}

const MARQUEE_MEDIA_PARTNERS = [
  'Kompas.com',
  'Tribunnews.com',
  'Republika.co.id',
  'Kontan.co.id',
  'Liputan6.com',
  'Suara.com',
  'Tempo.co',
  'Antara News',
  'Sindonews.com',
  'Merdeka.com',
  'JawaPos.com',
  'Kumparan.com',
  'IDN Times',
  'Kompasiana',
  'Jatengku.com',
  'Newsfeed.id',
];

const HERO_SWIPE_PHRASES = ['Pasti Aman.', 'Pasti Cepat.', 'No Debat.'] as const;

export function HomeLandingView({ onNavigate }: HomeLandingViewProps) {
  const [swipeState, setSwipeState] = useState<{ current: number; prev: number | null }>({
    current: 0,
    prev: null,
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSwipeState((s) => ({
        current: (s.current + 1) % HERO_SWIPE_PHRASES.length,
        prev: s.current,
      }));
    }, 1200);
    return () => window.clearInterval(interval);
  }, []);

  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi pilihan media yang tepat di Publisinfo.'
  );

  const categoryCards: {
    pageId: PageId;
    tier: 'regular' | 'platinum' | 'premium' | 'bundling';
    title: string;
    startingPrice?: string;
    subtitle: string;
    eta: string;
    countLabel: string;
    highlight?: string;
    cardStyle: string;
    accentText: string;
  }[] = [
    {
      pageId: 'platinum',
      tier: 'platinum',
      title: 'Media Platinum',
      startingPrice: 'Mulai dari Rp 65.000',
      subtitle: 'Cocok untuk promosi & tugas, seleksi redaksi & editor, cantumkan nama penulis.',
      eta: 'Rata-rata 1-8 jam (Maks 1x24 jam)',
      countLabel: `${PLATINUM_MEDIA.length} Media`,
      highlight: 'Paling Rekomen',
      cardStyle:
        'liquid-glass-platinum hover:shadow-xl hover:shadow-orange-500/20',
      accentText: 'text-[#E33100] dark:text-[#FF7A2F]',
    },
    {
      pageId: 'regular',
      tier: 'regular',
      title: 'Media Regular',
      startingPrice: 'Mulai dari Rp 24.000',
      subtitle: 'Kompasiana & Kompasiana Ekspress (terbit < 60 menit bertanda biru).',
      eta: '5 - 24 jam',
      countLabel: `${REGULAR_MEDIA.length} Pilihan`,
      cardStyle:
        'liquid-glass-regular hover:shadow-xl hover:shadow-slate-500/10',
      accentText: 'text-slate-700 dark:text-slate-300',
    },
    {
      pageId: 'premium',
      tier: 'premium',
      title: 'Media Premium',
      startingPrice: 'Mulai dari Rp 600.000',
      subtitle: 'Media massa nasional ternama seperti Tribunnews, Kontan, Republika, Suara, dll.',
      eta: '1 - 5 Hari Kerja',
      countLabel: `${PREMIUM_MEDIA.length} Media`,
      cardStyle:
        'liquid-glass-premium hover:shadow-xl hover:shadow-amber-500/15',
      accentText: 'text-amber-800 dark:text-amber-300',
    },
    {
      pageId: 'bundling',
      tier: 'bundling',
      title: 'Paket Bundling & Spesial',
      subtitle: 'Paket Murah, Solid, Viral, Mahasiswa, hingga Paket Spesial pilih min. 10 media.',
      eta: 'Mulai < 60 Menit',
      countLabel: `${BUNDLING_PACKAGES.length + 1} Paket`,
      cardStyle:
        'liquid-glass-surface border-orange-300/65 dark:border-orange-500/35 hover:border-[#E33100] dark:hover:border-[#FF7A2F] hover:shadow-xl hover:shadow-orange-500/10',
      accentText: 'text-[#E33100] dark:text-[#FF7A2F]',
    },
  ];

  return (
    <div className="space-y-16">
      <section className="relative pt-2 sm:pt-4">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-[#FF6219]/15 via-amber-400/10 to-transparent dark:from-[#FF6219]/20 dark:via-orange-600/10 blur-3xl animate-ambient-float"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h1
                className="font-sans font-extrabold tracking-tight leading-[0.98] bg-gradient-to-r from-[#E33100] via-[#FF6219] to-amber-500 dark:from-[#FF6219] dark:via-[#FF8C42] dark:to-amber-400 bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(2.65rem, 5.4vw, 4.5rem)' }}
              >
                Publisinfo
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#57524C] dark:text-[#A8A29E] tracking-wide">
                Dari Anda, Untuk Jangkau Mereka.
              </p>
            </div>

            <p
              className="font-sans font-normal tracking-tight text-[#141210] dark:text-[#F5F2EE] leading-[1.28]"
              style={{ fontSize: 'clamp(1.35rem, 2.7vw, 2.25rem)', textWrap: 'balance' }}
            >
              Publikasi di{' '}
              <span className="text-[#E33100] dark:text-[#FF7A2F]">
                200+ Media Nasional &amp; Lokal,
              </span>{' '}
              <span
                className="relative inline-grid align-bottom overflow-hidden py-0.5 pr-1 -my-0.5"
                aria-live="polite"
              >
                <span
                  className="col-start-1 row-start-1 invisible whitespace-nowrap font-bold"
                  aria-hidden="true"
                >
                  Pasti Cepat.
                </span>
                {swipeState.prev !== null && (
                  <span
                    key={`exit-${swipeState.prev}-${swipeState.current}`}
                    aria-hidden="true"
                    className="col-start-1 row-start-1 whitespace-nowrap font-bold bg-gradient-to-r from-[#E33100] via-[#FF6219] to-amber-500 dark:from-[#FF7A2F] dark:to-amber-300 bg-clip-text text-transparent animate-phrase-swipe-out pointer-events-none"
                  >
                    {HERO_SWIPE_PHRASES[swipeState.prev]}
                  </span>
                )}
                <span
                  key={`enter-${swipeState.current}`}
                  className="col-start-1 row-start-1 whitespace-nowrap font-bold bg-gradient-to-r from-[#E33100] via-[#FF6219] to-amber-500 dark:from-[#FF7A2F] dark:to-amber-300 bg-clip-text text-transparent animate-phrase-swipe-in"
                >
                  {HERO_SWIPE_PHRASES[swipeState.current]}
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-0 pt-1 text-sm sm:text-[15px]">
            <div className="inline-flex items-center gap-2 sm:pr-5">
              <ShieldCheck
                className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F] shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold text-[#141210] dark:text-[#F5F2EE]">
                Ditangani Profesional
              </span>
            </div>

            <div className="inline-flex items-center gap-2 sm:px-5 sm:border-l sm:border-stone-200 dark:sm:border-white/15">
              <Zap
                className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F] shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF7A2F] dark:to-amber-400 bg-clip-text text-transparent">
                Fast Response
              </span>
            </div>

            <div className="inline-flex items-center gap-2 sm:pl-5 sm:border-l sm:border-stone-200 dark:sm:border-white/15">
              <Clock
                className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[#57524C] dark:text-[#A8A29E]">
                Jam buka:{' '}
                <strong className="font-semibold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
                  06:00 - 22:00 WIB
                </strong>
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('pilih-media')}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 hover:from-[#CC2C00] hover:to-[#E33100] border border-white/25 rounded-2xl transition-all duration-200 whitespace-nowrap shadow-lg shadow-orange-500/25 hover:-translate-y-0.5"
              >
                <span>Pilih Media Sekarang</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-[#141210] dark:text-[#F5F2EE] liquid-glass-pill hover:border-[#E33100]/50 dark:hover:border-[#FF7A2F]/50 rounded-2xl transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#E33100] dark:text-[#FF7A2F]"
                  aria-hidden="true"
                />
                <span>Konsultasi Sekarang</span>
              </a>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('portofolio')}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-blue-700 dark:text-blue-300 bg-white/75 dark:bg-blue-950/35 hover:bg-blue-50 dark:hover:bg-blue-900/45 border-[1.5px] border-blue-600 dark:border-blue-400 rounded-xl transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 shadow-xs shadow-blue-500/10"
              >
                <Layers
                  className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>Lihat Contoh Disini</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-10 py-6 border-y border-stone-300/45 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_METRICS.map((m) => (
            <div key={m.label}>
              <div className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#141210] to-[#E33100] dark:from-white dark:to-[#FF8547] bg-clip-text text-transparent tabular-nums">
                {m.value}
              </div>
              <div className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div
          className="marquee-wrapper marquee-mask relative overflow-hidden py-4 border-b border-stone-300/45 dark:border-white/10"
          aria-label="Daftar jaringan media mitra Publisinfo"
        >
          <div className="flex w-max animate-marquee items-center gap-8 text-xs sm:text-sm font-semibold tracking-wide text-[#57524C] dark:text-[#A8A29E]">
            {[...MARQUEE_MEDIA_PARTNERS, ...MARQUEE_MEDIA_PARTNERS].map((name, idx) => (
              <span key={`${name}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className="hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors">
                  {name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-orange-400/70 dark:text-orange-500/50 text-[10px]"
                >
                  ◆
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1.5">
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
              <span>Informasi Perbedaan Media</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] dark:text-[#F5F2EE] tracking-tight">
              Apa Bedanya Setiap Media?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('perbedaan')}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Buka Halaman Perbedaan</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {MEDIA_COMPARISONS.map((tier) => {
            const targetPage: PageId =
              tier.id === 'regular' ? 'regular' : tier.id === 'platinum' ? 'platinum' : 'premium';

            const tierCardTheme =
              tier.id === 'regular'
                ? 'liquid-glass-regular'
                : tier.id === 'platinum'
                ? 'liquid-glass-platinum'
                : 'liquid-glass-premium';

            const tierTextTheme =
              tier.id === 'regular'
                ? 'text-slate-700 dark:text-slate-300'
                : tier.id === 'platinum'
                ? 'text-[#E33100] dark:text-[#FF7A2F]'
                : 'text-amber-800 dark:text-amber-300';

            const tierBtnTheme =
              tier.id === 'regular'
                ? 'bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-800 hover:to-slate-700 text-white'
                : tier.id === 'platinum'
                ? 'bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] text-white shadow-sm shadow-orange-500/20'
                : 'bg-gradient-to-r from-amber-700 to-amber-500 hover:from-amber-800 hover:to-amber-600 text-white';

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 ${tierCardTheme}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <MediaTierIcon tier={tier.id} className="w-10 h-10" />
                    <div>
                      <div className={`text-xs font-bold ${tierTextTheme}`}>{tier.subtitle}</div>
                      <h3 className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE]">
                        {tier.title}
                      </h3>
                      <div className={`text-xs font-bold tabular-nums ${tierTextTheme}`}>
                        {tier.id === 'regular'
                          ? 'Mulai dari Rp 24.000'
                          : tier.id === 'platinum'
                          ? 'Mulai dari Rp 65.000'
                          : 'Mulai dari Rp 600.000'}
                      </div>
                    </div>
                  </div>

                  <div className="pb-3 mb-3 border-b border-black/10 dark:border-white/10 space-y-1.5">
                    <div className="text-xs font-semibold text-[#57524C] dark:text-[#A8A29E] flex items-center gap-1.5">
                      <Clock className={`h-3.5 w-3.5 shrink-0 ${tierTextTheme}`} aria-hidden="true" />
                      <span>Estimasi: {tier.eta}</span>
                    </div>
                    {tier.id === 'platinum' && (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                        <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Ekspress 60 menit tersedia</span>
                      </div>
                    )}
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm mb-5">
                    {tier.points.map((p) => (
                      <li key={p.label} className="flex items-start gap-2">
                        {p.positive ? (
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
                            p.positive
                              ? 'text-[#141210] dark:text-[#F5F2EE] font-medium'
                              : 'text-[#57524C] dark:text-[#A8A29E]'
                          }
                        >
                          {p.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(targetPage)}
                  className={`group w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${tierBtnTheme}`}
                >
                  <span>Pilih {tier.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200 dark:border-white/10">
          <p className="text-xs sm:text-sm font-medium text-[#57524C] dark:text-[#A8A29E]">
            Masih ragu menentukan kategori yang sesuai dengan kebutuhan Anda?
          </p>
          <a
            href={consultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-sm shadow-orange-500/20"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi Sekarang</span>
          </a>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1.5">
            Daftar Media &amp; Estimasi Tayang
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] dark:text-[#F5F2EE] tracking-tight">
            Pilih Kategori Media untuk Dimasukkan ke Keranjang
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {categoryCards.map((card) => (
            <button
              key={card.pageId}
              type="button"
              onClick={() => onNavigate(card.pageId)}
              className={`group text-left rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${card.cardStyle}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-2.5">
                    <MediaTierIcon tier={card.tier} className="w-9 h-9" />
                    <span className={`text-xs font-bold ${card.accentText}`}>
                      {card.countLabel}
                    </span>
                  </div>
                  {card.highlight && (
                    <span className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
                      {card.highlight}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-[#141210] dark:text-[#F5F2EE] mb-1">
                  {card.title}
                </h3>
                {card.startingPrice && (
                  <div
                    className={`text-xs sm:text-sm font-bold tabular-nums mb-1.5 ${card.accentText}`}
                  >
                    {card.startingPrice}
                  </div>
                )}
                <p className="text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
                  {card.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#141210] dark:text-[#F5F2EE]">
                    <Clock className={`h-3.5 w-3.5 ${card.accentText}`} aria-hidden="true" />
                    <span>Estimasi: {card.eta}</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold whitespace-nowrap ${card.accentText}`}
                  >
                    <span>Pilih Media</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                {card.tier === 'platinum' && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                    <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Ekspress 60 menit tersedia</span>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="py-5 border-y border-stone-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ESTIMASI_TAYANG.map((est) => (
            <div key={est.tier} className="flex items-start gap-3">
              <Clock
                className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE]">
                  {est.tier}
                </div>
                <div className="text-xs font-semibold text-[#E33100] dark:text-[#FF7A2F] tabular-nums">
                  {est.eta}
                </div>
                <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E]">
                  {est.highlight}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1.5">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Keunggulan Publisinfo</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] dark:text-[#F5F2EE] tracking-tight">
              5 Kelebihan yang Langsung Anda Dapatkan
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('kelebihan')}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap"
          >
            <span>Lihat Detail Keunggulan</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="border-y border-stone-200 dark:border-white/10 divide-y divide-stone-200 dark:divide-white/10">
          {ADVANTAGES.map((adv) => (
            <button
              key={adv.number}
              type="button"
              onClick={() => onNavigate('kelebihan')}
              className="group w-full text-left py-4 sm:py-5 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl hover:bg-orange-50/60 dark:hover:bg-white/[0.03] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <span className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent tabular-nums shrink-0 w-8">
                  {adv.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#141210] dark:text-[#F5F2EE] group-hover:text-[#E33100] dark:group-hover:text-[#FF7A2F] transition-colors">
                    {adv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] mt-0.5 leading-relaxed">
                    {adv.summary}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] whitespace-nowrap shrink-0 pl-12 sm:pl-0">
                <span>Pelajari</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>Testimoni Pelanggan · Rating 5.0</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] dark:text-[#F5F2EE] tracking-tight">
              Kata Mereka Tentang Publisinfo
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('testimoni')}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap"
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
          aria-label="Testimoni berjalan customer Publisinfo"
        >
          <div className="flex w-max animate-marquee items-stretch gap-4">
            {(() => {
              const unique = PORTFOLIOS.filter(
                (item) => item.clientReview.showInTestimonialList !== false
              );
              const repeatOrders = unique.filter((item) => item.clientReview.isRepeatOrder);
              const others = unique.filter((item) => !item.clientReview.isRepeatOrder);
              const mixed: typeof unique = [];
              const maxLen = Math.max(repeatOrders.length, others.length);
              for (let i = 0; i < maxLen; i += 1) {
                if (repeatOrders[i]) mixed.push(repeatOrders[i]);
                if (others[i]) mixed.push(others[i]);
              }
              const sliced = mixed.slice(0, 16);
              return [...sliced, ...sliced];
            })().map((item, idx) => (
              <button
                key={`home-testi-${item.id}-${idx}`}
                type="button"
                onClick={() => onNavigate('testimoni')}
                className="relative w-[290px] sm:w-[330px] text-left liquid-glass-surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-[#E33100]/65 dark:hover:border-[#FF7A2F]/65 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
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
                    <div className="inline-flex items-center gap-0.5" aria-label="Rating 5 bintang">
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

      <section className="border-y border-stone-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-white/10">
        <button
          type="button"
          onClick={() => onNavigate('portofolio')}
          className="group text-left py-6 md:pr-6 hover:bg-orange-50/40 dark:hover:bg-white/[0.02] transition-colors flex flex-col justify-between"
        >
          <div>
            <Layers
              className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F] mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
              Portofolio &amp; Testimoni
            </h3>
            <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
              Lihat berbagai contoh berita asli untuk Tugas Kuliah, Personal Branding, Promosi
              Bisnis/UMKM, dan Perusahaan lengkap dengan link berita &amp; ulasan.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
            <span>Buka Portofolio &amp; Ulasan</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('charity')}
          className="group text-left py-6 md:px-6 hover:bg-orange-50/40 dark:hover:bg-white/[0.02] transition-colors flex flex-col justify-between"
        >
          <div>
            <HeartHandshake
              className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F] mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
              Program Amal Rutin
            </h3>
            <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
              Berdiri sejak Maret 2026 — setiap order Teman Minfo turut menghadirkan paket makanan
              hangat dan sembako rutin setiap bulan bagi yang membutuhkan.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
            <span>Lihat Kegiatan Amal</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('kontak')}
          className="group text-left py-6 md:pl-6 hover:bg-orange-50/40 dark:hover:bg-white/[0.02] transition-colors flex flex-col justify-between"
        >
          <div>
            <Share2
              className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F] mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
              Sosial Media &amp; Kontak
            </h3>
            <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
              Ikuti Instagram &amp; TikTok resmi <strong className="text-[#141210] dark:text-[#F5F2EE]">@publisinfo.idn</strong> serta hubungi WhatsApp Business Publisinfo.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
            <span>Lihat Semua Sosial Media</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </button>
      </section>
    </div>
  );
}
