import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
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
import { HeroShowcaseArc } from './HeroShowcaseArc';
import { RevealOnScroll } from './RevealOnScroll';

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

const AVATAR_MONOGRAMS = [
  { initials: 'AR', bg: 'from-orange-500 to-amber-400' },
  { initials: 'DN', bg: 'from-sky-500 to-indigo-500' },
  { initials: 'RK', bg: 'from-emerald-500 to-teal-500' },
  { initials: 'SM', bg: 'from-rose-500 to-orange-500' },
];

export function HomeLandingView({ onNavigate }: HomeLandingViewProps) {
  const [swipeState, setSwipeState] = useState<{ current: number; prev: number | null }>({
    current: 0,
    prev: null,
  });
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSwipeState((s) => ({
        current: (s.current + 1) % HERO_SWIPE_PHRASES.length,
        prev: s.current,
      }));
    }, 1200);
    return () => window.clearInterval(interval);
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
  };

  const handleHeroPointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi pilihan media yang tepat di Publisinfo.'
  );

  const featuredTestimonial = useMemo(() => {
    return (
      PORTFOLIOS.find(
        (item) => item.clientReview.showInTestimonialList !== false && item.clientReview.isRepeatOrder
      ) ?? PORTFOLIOS[0]
    );
  }, []);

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
      cardStyle: 'liquid-glass-platinum hover:shadow-xl hover:shadow-orange-500/20',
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
      cardStyle: 'liquid-glass-regular hover:shadow-xl hover:shadow-slate-500/10',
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
      cardStyle: 'liquid-glass-premium hover:shadow-xl hover:shadow-amber-500/15',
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
    <div className="space-y-14 sm:space-y-16">
      {/* Exploratory Atmospheric Hero Stage */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden hero-sky-canvas shadow-[0_26px_64px_-28px_rgba(14,72,138,0.28)] dark:shadow-[0_32px_80px_-28px_rgba(15,23,42,0.52)] border border-sky-200/85 dark:border-white/15 px-4 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-6 sm:pb-8"
      >
        {/* Atmospheric drifting horizon & cloud light layers */}
        <div
          className="pointer-events-none absolute inset-0 hero-horizon-glow transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${pointerOffset.x * -14}px, ${pointerOffset.y * -10}px, 0)`,
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 dark:bg-gradient-to-b dark:from-black/28 dark:via-transparent dark:to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-12 -left-20 w-[460px] h-[250px] rounded-full bg-white/65 dark:bg-sky-300/12 blur-3xl animate-cloud-slow"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[26%] -right-24 w-[520px] h-[280px] rounded-full bg-white/80 dark:bg-orange-400/16 blur-3xl animate-cloud-mid"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 left-[8%] w-[520px] h-[230px] rounded-full bg-white/85 dark:bg-sky-400/10 blur-3xl animate-cloud-slow"
          aria-hidden="true"
        />
        {/* Fluffy white billowing horizon cloud bank SVG silhouette */}
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-36 sm:h-48 opacity-85 dark:opacity-18"
          style={{
            transform: `translate3d(${pointerOffset.x * -8}px, 0, 0)`,
            transition: 'transform 320ms ease-out',
          }}
        >
          <defs>
            <linearGradient id="cloudGradBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.45)" />
            </linearGradient>
          </defs>
          <path
            d="M0,165 C140,110 260,145 390,108 C520,72 650,122 790,90 C940,56 1080,106 1200,82 L1200,220 L0,220 Z"
            fill="url(#cloudGradBack)"
          />
          <path
            d="M0,185 C180,140 310,172 490,138 C660,105 820,158 1010,128 C1110,112 1165,134 1200,126 L1200,220 L0,220 Z"
            fill="rgba(255,255,255,0.92)"
          />
        </svg>

        {/* Grid-Aligned Centered Hero Content */}
        <div className="relative z-20 grid justify-items-center text-center max-w-4xl mx-auto gap-5 sm:gap-6">
          {/* Row 1: Compact Social Proof Ribbon */}
          <button
            type="button"
            onClick={() => onNavigate('testimoni')}
            className="group inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white/95 dark:bg-white/15 hover:bg-white dark:hover:bg-white/24 backdrop-blur-md border border-sky-200/90 dark:border-white/25 shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B4DA2]"
          >
            <span className="flex -space-x-1.5" aria-hidden="true">
              {AVATAR_MONOGRAMS.map((av) => (
                <span
                  key={av.initials}
                  className={`w-5 h-5 rounded-full bg-gradient-to-br ${av.bg} text-[8px] font-extrabold text-white inline-flex items-center justify-center ring-[1.5px] ring-white dark:ring-[#152238]`}
                >
                  {av.initials}
                </span>
              ))}
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-bold text-[#0B2242] dark:text-white whitespace-nowrap">
              Dipercaya Teman Minfo · Rating 5.0
            </span>
            <ArrowRight
              className="h-3 w-3 text-[#E33100] dark:text-amber-300 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
              aria-hidden="true"
            />
          </button>

          {/* Row 2: Brand Wordmark & Value Proposition Lockup */}
          <div className="grid justify-items-center gap-3 sm:gap-3.5">
            <div className="grid justify-items-center gap-1.5">
              <h1
                className="font-sans font-extrabold tracking-tight leading-[0.98] text-[#08203E] dark:text-white dark:drop-shadow-[0_3px_18px_rgba(7,22,46,0.48)]"
                style={{ fontSize: 'clamp(2.75rem, 5.8vw, 4.75rem)' }}
              >
                Publisinfo
              </h1>
              <p className="text-xs sm:text-sm font-bold text-[#0D325E] dark:text-white tracking-wide dark:drop-shadow-[0_1px_6px_rgba(7,22,46,0.42)]">
                Dari Anda, Untuk Jangkau Mereka.
              </p>
            </div>

            <p
              className="font-sans font-normal tracking-tight text-[#102A43] dark:text-white leading-[1.32] max-w-3xl mx-auto dark:drop-shadow-[0_2px_10px_rgba(7,22,46,0.45)]"
              style={{ fontSize: 'clamp(1.2rem, 2.55vw, 2.05rem)', textWrap: 'balance' }}
            >
              Publikasi di{' '}
              <span className="font-semibold text-[#B82800] dark:text-[#FFAD66]">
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
                    className="col-start-1 row-start-1 whitespace-nowrap font-bold text-[#B82800] dark:text-[#FFAD66] dark:drop-shadow-[0_2px_8px_rgba(7,22,46,0.48)] animate-phrase-swipe-out pointer-events-none"
                  >
                    {HERO_SWIPE_PHRASES[swipeState.prev]}
                  </span>
                )}
                <span
                  key={`enter-${swipeState.current}`}
                  className="col-start-1 row-start-1 whitespace-nowrap font-bold text-[#B82800] dark:text-[#FFAD66] dark:drop-shadow-[0_2px_8px_rgba(7,22,46,0.48)] animate-phrase-swipe-in"
                >
                  {HERO_SWIPE_PHRASES[swipeState.current]}
                </span>
              </span>
            </p>
          </div>

          {/* Row 3: Service Signals aligned cleanly in an equal 3-column grid (no background box) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 w-full max-w-2xl gap-2 sm:gap-0 sm:divide-x sm:divide-[#0B2A4D]/22 dark:sm:divide-white/25 text-xs sm:text-sm text-[#0B2A4D] dark:text-white dark:drop-shadow-[0_1px_6px_rgba(7,22,46,0.55)]">
            <div className="inline-flex items-center justify-center gap-1.5 font-semibold px-3">
              <ShieldCheck className="h-4 w-4 text-[#0B5CC4] dark:text-[#FFAD66] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Ditangani Profesional</span>
            </div>
            <div className="inline-flex items-center justify-center gap-1.5 font-semibold px-3">
              <Zap className="h-4 w-4 text-[#0B5CC4] dark:text-[#FFAD66] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Fast Response</span>
            </div>
            <div className="inline-flex items-center justify-center gap-1.5 font-medium px-3">
              <Clock className="h-4 w-4 text-[#0B5CC4] dark:text-[#FFAD66] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">
                Jam buka: <strong className="font-bold tabular-nums text-[#08203E] dark:text-white">06:00 - 22:00 WIB</strong>
              </span>
            </div>
          </div>

          {/* Row 4: Proportional CTA buttons hugging text length + compact portfolio link */}
          <div className="grid justify-items-center gap-3 pt-1">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('pilih-media')}
                className="btn-shimmer group h-11 sm:h-12 inline-flex items-center justify-center gap-2.5 pl-5 pr-2 text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] hover:scale-[1.02] rounded-full transition-all duration-200 whitespace-nowrap shadow-[0_14px_28px_-10px_rgba(227,49,0,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]/60"
              >
                <span>Pilih Media Sekarang</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#E33100] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:rotate-12">
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 sm:h-12 inline-flex items-center justify-center gap-2 px-5 text-sm font-bold text-[#0B2242] dark:text-white bg-white/95 hover:bg-white dark:bg-white/16 dark:hover:bg-white/26 backdrop-blur-md border border-sky-200/95 dark:border-white/45 rounded-full transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 shadow-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#E33100] dark:text-[#FFAD66]" aria-hidden="true" />
                <span>Konsultasi Sekarang</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('portofolio')}
              className="group inline-flex items-center justify-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#0B4DA2] dark:text-blue-200 bg-white/92 dark:bg-blue-950/65 hover:bg-white dark:hover:bg-blue-900/80 border-[1.5px] border-[#0B5CC4] dark:border-blue-400 rounded-xl transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 shadow-sm"
            >
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#0B5CC4] dark:text-blue-300" aria-hidden="true" />
              <span>Lihat Contoh Disini</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#0B5CC4] dark:text-blue-300 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* 3D Curved Floating Card Showcase Arc (Inspired by Reference 2) */}
        <div className="relative z-20 mt-7 sm:mt-9">
          <HeroShowcaseArc onNavigate={onNavigate} pointerOffset={pointerOffset} />
        </div>

        {/* Floating Frosted Horizon Stats Dock (Inspired by Reference 1) */}
        <div className="relative z-20 mt-6 sm:mt-8 max-w-4xl mx-auto frosted-stat-dock rounded-[26px] sm:rounded-full px-5 py-4 sm:px-8 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 lg:gap-0 lg:divide-x lg:divide-slate-900/12 dark:lg:divide-white/15">
            {HERO_METRICS.map((m, idx) => (
              <div key={m.label} className="text-center lg:px-4">
                <div className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white tabular-nums">
                  {m.value}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#334155] dark:text-slate-300 mt-0.5 leading-snug">
                  {m.label}
                </div>
                {idx === 3 && (
                  <div className="text-[10px] font-medium text-[#57524C] dark:text-slate-400 mt-0.5">
                    *S&amp;K berlaku
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Media Partners Marquee Strip directly beneath Hero */}
      <div
        className="marquee-wrapper marquee-mask relative overflow-hidden -mt-6 py-4 border-y border-stone-200/80 dark:border-white/10"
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

      {/* Expressive Statement + Asymmetric Bento Grid (Inspired by Reference 2) */}
      <RevealOnScroll className="space-y-8 sm:space-y-10">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] tracking-wide">
            Tentang Publisinfo
          </div>
          <h2
            className="font-display font-bold tracking-tight text-[#141210] dark:text-[#F5F2EE] leading-[1.2]"
            style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.5rem)', textWrap: 'balance' }}
          >
            Jasa publikasi media yang{' '}
            <span className="inline-flex items-center justify-center align-middle w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-md shadow-sky-500/30 mx-0.5 animate-float-gentle">
              <Zap className="h-4 w-4" aria-hidden="true" />
            </span>{' '}
            pasti cepat,{' '}
            <span className="inline-flex items-center justify-center align-middle w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#FF6A1A] to-amber-400 text-white shadow-md shadow-orange-500/30 mx-0.5">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>{' '}
            pasti aman,{' '}
            <span className="text-[#57524C] dark:text-[#B8B0A8]">pasti tenang.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {/* Bento 1: Photo-backed metric card */}
          <button
            type="button"
            onClick={() => onNavigate('pilih-media')}
            className="group relative min-h-[290px] rounded-[28px] overflow-hidden text-left border border-white/60 dark:border-white/12 shadow-lg transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            <img
              src="./src/assets/images/hero_publisinfo_newsroom_1797555771282.jpg"
              alt="Tim redaksi dan ruang kerja publikasi media Publisinfo"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25"
              aria-hidden="true"
            />
            <div className="relative z-10 h-full p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="font-sans text-sm font-extrabold tracking-tight text-white drop-shadow">
                  Publisinfo
                </span>
                <span className="w-9 h-9 rounded-full bg-white/92 text-[#141210] inline-flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="rounded-2xl bg-white/95 dark:bg-[#141210]/92 backdrop-blur-md p-4 border border-white/80 dark:border-white/15 shadow-lg">
                <div className="font-sans text-3xl font-extrabold tracking-tight text-[#141210] dark:text-white tabular-nums">
                  200+
                </div>
                <p className="text-xs font-medium text-[#57524C] dark:text-[#A8A29E] mt-1 leading-snug">
                  Pilihan media nasional &amp; lokal siap tayang sesuai kebutuhan Anda.
                </p>
              </div>
            </div>
          </button>

          {/* Bento 2: Clean Editorial Testimonial Card */}
          <button
            type="button"
            onClick={() => onNavigate('testimoni')}
            className="group min-h-[290px] rounded-[28px] p-6 text-left liquid-glass-surface border border-stone-200/80 dark:border-white/12 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#E33100]/55 dark:hover:border-[#FF7A2F]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            <div>
              <div className="text-xs font-semibold text-[#57524C] dark:text-[#A8A29E]">
                Kepuasan &amp; kepercayaan klien
              </div>
              <div className="font-sans text-4xl font-extrabold tracking-tight text-[#141210] dark:text-white tabular-nums mt-1">
                100%
              </div>
              <div className="inline-flex items-center gap-0.5 mt-2" aria-label="Rating 5 bintang">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-stone-200/80 dark:border-white/10">
              <div className="flex items-center justify-between gap-2">
                <div className="flex -space-x-2" aria-hidden="true">
                  {AVATAR_MONOGRAMS.slice(0, 3).map((av) => (
                    <span
                      key={`bento-${av.initials}`}
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${av.bg} text-[10px] font-extrabold text-white inline-flex items-center justify-center ring-2 ring-white dark:ring-[#181513]`}
                    >
                      {av.initials}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                  <Repeat className="h-3 w-3" aria-hidden="true" />
                  <span>Repeat Order</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#3F3A36] dark:text-[#E7E2DC] leading-relaxed line-clamp-3">
                “{featuredTestimonial.clientReview.quote}”
              </p>
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#E33100] dark:text-[#FF7A2F]">
                <span className="truncate text-[#57524C] dark:text-[#A8A29E] font-medium">
                  {featuredTestimonial.clientReview.clientName} · {featuredTestimonial.mediaName}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          </button>

          {/* Bento 3: Bold Accent Split (Rich Orange Top + Deep Obsidian Bottom) */}
          <div className="flex flex-col gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => onNavigate('regular')}
              className="group flex-1 rounded-[28px] p-6 text-left bg-gradient-to-br from-[#D93800] via-[#C42B00] to-[#9E2000] text-white border border-white/25 shadow-[0_20px_42px_-16px_rgba(196,43,0,0.5)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white/95">Publikasi Kilat</span>
                <Zap className="h-5 w-5 text-[#FFE46B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </div>
              <div className="pt-4">
                <div className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums leading-none">
                  &lt; 60 Menit
                </div>
                <p className="text-xs font-medium text-white/95 mt-2 leading-relaxed">
                  Tersedia opsi ekspress untuk deadline tugas, rilis dadakan, atau liputan mendesak.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('charity')}
              className="group rounded-[24px] px-6 py-5 text-left bg-[#141210] dark:bg-white/[0.08] hover:bg-[#1E1A18] dark:hover:bg-white/[0.13] text-white border border-white/15 flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A2F]"
            >
              <div>
                <div className="text-[11px] font-semibold text-white/90">Publisinfo Berbagi</div>
                <div className="font-sans text-base font-bold text-white flex items-center gap-1.5">
                  <HeartHandshake className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>Rutin Berbagi</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-sans text-lg font-extrabold text-[#FFE46B] tabular-nums">
                  Mar 2026
                </div>
                <div className="text-[11px] font-medium text-white/90 inline-flex items-center gap-1">
                  <span>Lihat kisah</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </RevealOnScroll>

      {/* Perbedaan Media Section */}
      <RevealOnScroll className="space-y-6">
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
                className={`flex flex-col justify-between rounded-[24px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${tierCardTheme}`}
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
                  className={`btn-shimmer group w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${tierBtnTheme}`}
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
            className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-sm shadow-orange-500/20"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi Sekarang</span>
          </a>
        </div>
      </RevealOnScroll>

      {/* Kategori Media Section */}
      <RevealOnScroll className="space-y-6">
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
              className={`group text-left rounded-[24px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${card.cardStyle}`}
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
      </RevealOnScroll>

      {/* 5 Kelebihan Editorial List */}
      <RevealOnScroll className="space-y-5">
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
              className="group w-full text-left py-4 sm:py-5 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-2xl hover:bg-gradient-to-r hover:from-orange-500/8 hover:to-transparent dark:hover:from-white/[0.05] transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <span className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent tabular-nums shrink-0 w-8 transition-transform duration-200 group-hover:scale-110">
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
      </RevealOnScroll>

      {/* Testimoni Marquee Section */}
      <RevealOnScroll className="space-y-5">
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
            {[...marqueeReviews, ...marqueeReviews].map((item, idx) => (
              <button
                key={`home-testi-${item.id}-${idx}`}
                type="button"
                onClick={() => onNavigate('testimoni')}
                className="relative w-[290px] sm:w-[330px] text-left liquid-glass-surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-[#E33100]/65 dark:hover:border-[#FF7A2F]/65 hover:-translate-y-0.5 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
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
      </RevealOnScroll>

      {/* Bottom 3-Column Feature Navigation Strip */}
      <RevealOnScroll>
        <section className="border-y border-stone-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-white/10">
          <button
            type="button"
            onClick={() => onNavigate('portofolio')}
            className="group text-left py-6 md:pr-6 hover:bg-orange-50/40 dark:hover:bg-white/[0.02] transition-colors flex flex-col justify-between"
          >
            <div>
              <Layers
                className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F] mb-3 transition-transform duration-200 group-hover:scale-110"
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
                className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F] mb-3 transition-transform duration-200 group-hover:scale-110"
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
                className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F] mb-3 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
                Sosial Media &amp; Kontak
              </h3>
              <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
                Terhubung langsung bersama tim Minfo melalui Instagram, TikTok, email redaksi, atau
                WhatsApp Business resmi Publisinfo.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
              <span>Buka Kontak Resmi</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>
        </section>
      </RevealOnScroll>
    </div>
  );
}
