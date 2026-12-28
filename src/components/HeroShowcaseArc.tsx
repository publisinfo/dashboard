import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  HeartHandshake,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import {
  PLATINUM_MEDIA,
  PREMIUM_MEDIA,
  PageId,
} from '../data/publisinfoData';

interface HeroShowcaseArcProps {
  onNavigate: (page: PageId) => void;
  pointerOffset: { x: number; y: number };
}

interface ArcCardItem {
  id: string;
  target: PageId;
  kicker: string;
  title: string;
  subtitle: string;
  metric: string;
  variant: 'light' | 'dark' | 'accent' | 'photo' | 'sky' | 'gold';
  autoRotate?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}

const ARC_CARDS: ArcCardItem[] = [
  {
    id: 'arc-testimoni',
    target: 'testimoni',
    kicker: 'Testimoni',
    title: 'Kepuasan Bintang 5.0',
    subtitle: 'Dipercaya & banyak Repeat Order',
    metric: '5.0 / 5',
    variant: 'sky',
    autoRotate: true,
  },
  {
    id: 'arc-platinum',
    target: 'platinum',
    kicker: 'Paling Rekomen',
    title: 'Media Platinum',
    subtitle: `${PLATINUM_MEDIA.length} portal · Cantumkan penulis`,
    metric: 'Rp 65rb+',
    variant: 'accent',
    autoRotate: true,
  },
  {
    id: 'arc-klien',
    target: 'portofolio',
    kicker: 'Kepercayaan Klien',
    title: 'Melayani 1000++ Klien',
    subtitle: 'Mahasiswa, UMKM, figur publik & korporasi',
    metric: '1000++',
    variant: 'dark',
    autoRotate: true,
  },
  {
    id: 'arc-premium',
    target: 'premium',
    kicker: 'Media Premium',
    title: 'Media Massa Ternama',
    subtitle: `${PREMIUM_MEDIA.length} pilihan · Tribun, Kontan, dll.`,
    metric: 'Rp 600rb+',
    variant: 'gold',
    autoRotate: false,
  },
  {
    id: 'arc-charity',
    target: 'charity',
    kicker: 'Publisinfo Berbagi',
    title: 'Amal Rutin Tiap Bulan',
    subtitle: 'Sejak Maret 2026 bersama Teman Minfo',
    metric: 'Rutin',
    variant: 'photo',
    autoRotate: false,
    imageSrc: './src/assets/images/charity_program_berbagi_1797555771100.jpg',
    imageAlt: 'Dokumentasi kegiatan berbagi rutin Publisinfo setiap bulan',
  },
  {
    id: 'arc-regular',
    target: 'regular',
    kicker: 'Media Regular',
    title: 'Kompasiana & Ekspress',
    subtitle: 'Opsi terbit cepat < 60 menit',
    metric: 'Rp 24rb+',
    variant: 'light',
    autoRotate: false,
  },
];

const AUTO_ROTATE_INDICES = ARC_CARDS.map((card, idx) => (card.autoRotate ? idx : -1)).filter(
  (idx) => idx !== -1
);

function getRelativeOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function HeroShowcaseArc({ onNavigate, pointerOffset }: HeroShowcaseArcProps) {
  const [activeIndex, setActiveIndex] = useState(1); // Start centered on Media Platinum
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 640);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    // Only auto-rotate while viewing one of the 3 spotlight cards (never jump to Regular/Premium/Amal)
    if (paused || !AUTO_ROTATE_INDICES.includes(activeIndex)) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const pos = AUTO_ROTATE_INDICES.indexOf(prev);
        if (pos === -1) return prev;
        return AUTO_ROTATE_INDICES[(pos + 1) % AUTO_ROTATE_INDICES.length];
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + ARC_CARDS.length) % ARC_CARDS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % ARC_CARDS.length);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
  };

  const renderCardIcon = (id: string) => {
    const cls = 'h-4 w-4 shrink-0 text-white';
    if (id === 'arc-platinum') return <ShieldCheck className={cls} aria-hidden="true" />;
    if (id === 'arc-testimoni') return <Star className={`${cls} fill-amber-300 text-amber-300`} aria-hidden="true" />;
    if (id === 'arc-klien') return <Users className={cls} aria-hidden="true" />;
    if (id === 'arc-premium') return <Crown className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />;
    if (id === 'arc-charity') return <HeartHandshake className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />;
    return <Zap className="h-4 w-4 shrink-0 text-[#E33100]" aria-hidden="true" />;
  };

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      role="region"
      aria-label="Galeri interaktif layanan dan keunggulan Publisinfo"
    >
      <div
        className="relative mx-auto h-[230px] sm:h-[260px] flex items-center justify-center overflow-hidden sm:overflow-visible"
        style={{ perspective: '1200px' }}
      >
        {ARC_CARDS.map((card, index) => {
          const offset = getRelativeOffset(index, activeIndex, ARC_CARDS.length);
          const abs = Math.abs(offset);
          if (abs > 2 && !isMobile) return null;
          if (abs > 1 && isMobile) return null;

          const xStep = isMobile ? 168 : 196;
          const translateX = offset * xStep + pointerOffset.x * (10 - abs * 2);
          const translateY = abs * abs * (isMobile ? 12 : 11) + pointerOffset.y * 6;
          const translateZ = -abs * 75;
          const rotateY = offset * (isMobile ? -20 : -18);
          const rotateZ = offset * (isMobile ? -1.5 : -1.2);
          const scale = abs === 0 ? 1.04 : abs === 1 ? 0.9 : 0.78;
          const opacity = abs === 0 ? 1 : abs === 1 ? (isMobile ? 0.72 : 0.92) : 0.68;
          const zIndex = 30 - abs * 8;

          const surfaceClass =
            card.variant === 'accent'
              ? 'bg-gradient-to-br from-[#D93800] via-[#C12A00] to-[#961E00] text-white border border-white/35 shadow-[0_24px_48px_-14px_rgba(193,42,0,0.6)]'
              : card.variant === 'dark'
              ? 'bg-gradient-to-br from-[#1C1A19] via-[#111010] to-[#070708] text-white border border-white/22 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.72)]'
              : card.variant === 'gold'
              ? 'bg-gradient-to-br from-[#5A3A06] via-[#3A2404] to-[#1D1202] text-white border border-amber-300/40 shadow-[0_24px_48px_-14px_rgba(120,70,8,0.52)]'
              : card.variant === 'sky'
              ? 'bg-gradient-to-br from-[#1D5BBF] via-[#1E469A] to-[#1E3372] text-white border border-white/35 shadow-[0_24px_48px_-14px_rgba(30,70,154,0.55)]'
              : card.variant === 'photo'
              ? 'bg-[#141210] text-white border border-white/35 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.52)]'
              : 'bg-white text-[#141210] border border-sky-200/90 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.28)]';

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                if (offset === 0) {
                  onNavigate(card.target);
                } else {
                  setActiveIndex(index);
                }
              }}
              aria-label={
                offset === 0 ? `Buka ${card.title}` : `Tampilkan kartu ${card.title}`
              }
              className={`hero-arc-card group absolute w-[188px] sm:w-[214px] h-[196px] sm:h-[214px] rounded-[24px] p-4 sm:p-5 text-left flex flex-col justify-between overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${surfaceClass} ${
                abs === 0 ? 'ring-1 ring-white/45' : ''
              }`}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
            >
              {card.variant === 'photo' && card.imageSrc && (
                <>
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt || card.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/48 to-black/22"
                    aria-hidden="true"
                  />
                </>
              )}

              {card.variant === 'accent' && (
                <div
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-amber-300/35 blur-2xl"
                  aria-hidden="true"
                />
              )}

              {card.variant === 'dark' && (
                <div
                  className="pointer-events-none absolute -bottom-12 -right-8 w-32 h-32 rounded-full bg-amber-500/20 blur-2xl"
                  aria-hidden="true"
                />
              )}

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-xl ${
                    card.variant === 'light'
                      ? 'bg-orange-500/12 border border-orange-500/20'
                      : 'bg-white/18 backdrop-blur-md border border-white/25'
                  }`}
                >
                  {renderCardIcon(card.id)}
                </span>
                <span
                  className={`text-[11px] font-bold tracking-wide truncate ${
                    card.variant === 'light' ? 'text-[#3F3A36]' : 'text-white/95'
                  }`}
                >
                  {card.kicker}
                </span>
              </div>

              <div className="relative z-10 space-y-1.5">
                {card.id === 'arc-testimoni' ? (
                  <div
                    className="flex items-center gap-1 py-0.5"
                    aria-label="Rating 5 dari 5 bintang"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-5 w-5 sm:h-6 sm:w-6 fill-[#FFE066] text-[#FFE066] drop-shadow-[0_1px_4px_rgba(7,22,46,0.4)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    className={`font-sans text-2xl sm:text-[26px] font-extrabold tracking-tight leading-none tabular-nums ${
                      card.variant === 'light' ? 'text-[#0F172A]' : 'text-white'
                    }`}
                  >
                    {card.metric}
                  </div>
                )}
                <div
                  className={`font-sans text-xs sm:text-[13px] font-bold leading-snug ${
                    card.variant === 'light' ? 'text-[#0F172A]' : 'text-white'
                  }`}
                >
                  {card.title}
                </div>
                <div className="flex items-center justify-between gap-1.5 pt-0.5">
                  <span
                    className={`text-[11px] font-medium leading-tight line-clamp-1 ${
                      card.variant === 'light' ? 'text-[#3F3A36]' : 'text-white/90'
                    }`}
                  >
                    {card.subtitle}
                  </span>
                  {offset === 0 && (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden="true" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Kartu sebelumnya"
          className="w-8 h-8 rounded-full bg-white text-[#0B2242] hover:bg-sky-50 border border-sky-200/90 shadow-sm inline-flex items-center justify-center transition-all duration-150 hover:scale-105"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#0A2750]/55 backdrop-blur-md border border-sky-200/90 dark:border-white/25 shadow-sm" role="tablist" aria-label="Pilih sorotan">
          {ARC_CARDS.map((card, idx) => (
            <span key={`dot-wrap-${card.id}`} className="inline-flex items-center gap-1.5">
              {idx === 3 && (
                <span
                  aria-hidden="true"
                  className="w-px h-3 mx-0.5 bg-[#0B4DA2]/25 dark:bg-white/25"
                />
              )}
              <button
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Sorotan ${card.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-6 bg-[#0B4DA2] dark:bg-[#FFE46B]'
                    : card.autoRotate
                    ? 'w-1.5 bg-[#0B4DA2]/35 hover:bg-[#0B4DA2]/65 dark:bg-white/60 dark:hover:bg-white/90'
                    : 'w-1.5 bg-slate-400/55 hover:bg-[#0B4DA2]/60 dark:bg-white/35 dark:hover:bg-white/75'
                }`}
              />
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Kartu berikutnya"
          className="w-8 h-8 rounded-full bg-white text-[#0B2242] hover:bg-sky-50 border border-sky-200/90 shadow-sm inline-flex items-center justify-center transition-all duration-150 hover:scale-105"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
