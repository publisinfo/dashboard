import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  HeartHandshake,
  Image as ImageIcon,
  Package,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { CHARITY_EDITIONS, CharityDocItem } from '../data/publisinfoData';
import { PageHeroHeader } from './PageHeroHeader';
import { EditorialImage } from './EditorialImage';

const ROTATING_HEADLINES = [
  {
    lead: 'Berawal dari 6 Bungkus Nasi, Tumbuh Menjadi',
    accent: 'Harapan bagi Banyak Sesama.',
  },
  {
    lead: 'Setiap Berita yang Anda Terbitkan,',
    accent: 'Menyajikan Senyum di Meja Mereka.',
  },
  {
    lead: 'Bersama Teman Minfo, Langkah Kecil',
    accent: 'Menjadi Berkah yang Terus Mengalir.',
  },
  {
    lead: 'Dari Anda, Untuk Jangkau Mereka —',
    accent: 'Satu Order, Satu Kebaikan Nyata.',
  },
];

function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export function CharitySection() {
  const completedTotal = useMemo(
    () =>
      CHARITY_EDITIONS.filter((e) => e.status === 'completed').reduce(
        (sum, e) => sum + e.nominal,
        0
      ),
    []
  );

  const ongoingTotal = useMemo(
    () =>
      CHARITY_EDITIONS.filter((e) => e.status === 'ongoing').reduce(
        (sum, e) => sum + e.nominal,
        0
      ),
    []
  );

  const grandTotal = completedTotal + ongoingTotal;
  const maxMonthlyNominal = useMemo(
    () => Math.max(...CHARITY_EDITIONS.map((e) => e.nominal)),
    []
  );

  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isHeadlinePaused, setIsHeadlinePaused] = useState(false);

  const [selectedIndex, setSelectedIndex] = useState(CHARITY_EDITIONS.length - 1);
  const [animatedTotal, setAnimatedTotal] = useState(0);
  const [lightboxDocIndex, setLightboxDocIndex] = useState<number | null>(null);

  const sliderTrackRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Rotate touching headlines automatically every 4 seconds
  useEffect(() => {
    if (isHeadlinePaused) return;
    const timer = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % ROTATING_HEADLINES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isHeadlinePaused]);

  // Animate total money collected from Rp 0 -> grandTotal
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setAnimatedTotal(grandTotal);
      return;
    }

    const duration = 1800;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedTotal(grandTotal * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setAnimatedTotal(grandTotal);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [grandTotal]);

  const activeEdition = CHARITY_EDITIONS[selectedIndex] || CHARITY_EDITIONS[0];
  const activeHeadline = ROTATING_HEADLINES[headlineIndex];

  // Auto-center active month pill inside horizontal slider when changed
  useEffect(() => {
    const el = pillRefs.current[selectedIndex];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [selectedIndex]);

  // Close or navigate lightbox with keyboard
  useEffect(() => {
    if (lightboxDocIndex === null) return;
    const totalDocs = activeEdition.documentation.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxDocIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxDocIndex((prev) => (prev === null ? null : (prev + 1) % totalDocs));
      } else if (e.key === 'ArrowLeft') {
        setLightboxDocIndex((prev) =>
          prev === null ? null : (prev - 1 + totalDocs) % totalDocs
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxDocIndex, activeEdition.documentation.length]);

  const goPrevMonth = () => {
    setSelectedIndex((prev) => Math.max(0, prev - 1));
    setLightboxDocIndex(null);
  };

  const goNextMonth = () => {
    setSelectedIndex((prev) => Math.min(CHARITY_EDITIONS.length - 1, prev + 1));
    setLightboxDocIndex(null);
  };

  const activeLightboxDoc: CharityDocItem | null =
    lightboxDocIndex !== null ? activeEdition.documentation[lightboxDocIndex] ?? null : null;

  return (
    <div className="space-y-10">
      <div
        onMouseEnter={() => setIsHeadlinePaused(true)}
        onMouseLeave={() => setIsHeadlinePaused(false)}
      >
        <PageHeroHeader
          kicker={
            <span className="inline-flex flex-wrap items-center gap-2">
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Program Amal Rutin · Publisinfo Berbagi</span>
              <span aria-hidden="true" className="text-[#0A4DA2]/45 dark:text-white/70">·</span>
              <span className="inline-flex items-center gap-1 text-[#08203E] dark:text-white">
                <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Berdiri Sejak Maret 2026</span>
              </span>
            </span>
          }
          title={
            <div className="min-h-[4.8rem] sm:min-h-[5.4rem] lg:min-h-[6rem] flex items-start">
              <h1
                key={headlineIndex}
                className="animate-headline-swap font-sans text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {activeHeadline.lead}{' '}
                <span className="text-[#B82800] dark:text-[#FFAD66]">
                  {activeHeadline.accent}
                </span>
              </h1>
            </div>
          }
          description={
            <>
              Sejak Publisinfo berdiri pada <strong className="text-[#08203E] dark:text-white">Maret 2026</strong>,
              setiap berita yang Anda percayakan tidak hanya berhenti di layar pembaca — ia ikut
              menghadirkan sepiring makanan hangat dan paket sembako bagi saudara kita yang
              membutuhkan. Semakin banyak{' '}
              <strong className="text-[#B82800] dark:text-[#FFAD66]">“Teman Minfo”</strong> yang
              memesan di Publisinfo, semakin besar pula nominal kebaikan yang terus terkumpul dan
              kami salurkan setiap bulan.
            </>
          }
          bottomSlot={
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Pilih headline inspirasi Publisinfo Berbagi"
            >
              {ROTATING_HEADLINES.map((item, idx) => {
                const isActive = idx === headlineIndex;
                return (
                  <button
                    key={item.lead}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan headline ${idx + 1}`}
                    onClick={() => setHeadlineIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-9 bg-[#0B4DA2] dark:bg-white shadow-sm'
                        : 'w-2.5 bg-[#0B4DA2]/30 hover:bg-[#0B4DA2]/60 dark:bg-white/55 dark:hover:bg-white/85'
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-[11px] font-semibold text-[#0D325E] dark:text-white/95 dark:drop-shadow-[0_1px_3px_rgba(7,22,46,0.45)]">
                {isHeadlinePaused ? 'Dijeda' : 'Berganti tiap 4 detik'}
              </span>
            </div>
          }
        />
      </div>

      <div
        role="note"
        className="flex items-start sm:items-center gap-3 rounded-2xl bg-amber-50/95 dark:bg-amber-950/55 border border-amber-300/90 dark:border-amber-500/40 px-4 sm:px-5 py-3.5 text-amber-950 dark:text-amber-100 shadow-sm"
      >
        <Clock
          className="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300 mt-0.5 sm:mt-0"
          aria-hidden="true"
        />
        <p className="text-xs sm:text-sm font-semibold leading-relaxed">
          Halaman ini masih dalam tahap pengembangan. Dokumentasi akan segera ditampilkan.
        </p>
      </div>

      <section
        aria-label="Total dana kebaikan terkumpul sejak Maret 2026"
        className="relative overflow-hidden liquid-glass-panel rounded-3xl p-6 sm:p-8 border border-orange-200/80 dark:border-orange-500/25 shadow-lg shadow-orange-500/5"
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-[#FF6219]/20 via-amber-400/15 to-transparent dark:from-[#FF6219]/20 dark:via-orange-600/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-gradient-to-tr from-emerald-400/15 to-transparent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#57524C] dark:text-[#A8A29E]">
                <Heart
                  className="h-3.5 w-3.5 text-rose-500 fill-rose-500 shrink-0"
                  aria-hidden="true"
                />
                <span>Total Dana Kebaikan Terkumpul (Maret – Desember 2026)</span>
              </div>

              <div
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#E33100] via-[#FF6219] to-amber-500 dark:from-[#FF7A2F] dark:via-amber-400 dark:to-orange-300 bg-clip-text text-transparent tabular-nums"
                aria-live="polite"
              >
                {formatRupiah(animatedTotal)}+
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#57524C] dark:text-[#A8A29E] flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-bold">
                  <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Terus bertambah</span>
                </span>
                <span>
                  beriringan dengan setiap order dari{' '}
                  <strong className="text-[#141210] dark:text-[#F5F2EE]">Teman Minfo</strong> di
                  Publisinfo.
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 shrink-0">
              <div className="liquid-glass-surface rounded-2xl px-4 py-3">
                <div className="text-[11px] font-semibold text-[#57524C] dark:text-[#A8A29E]">
                  Sudah Tersalurkan
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums mt-0.5">
                  {formatRupiah(completedTotal)}+
                </div>
                <div className="text-[10px] text-[#57524C] dark:text-[#A8A29E]">
                  Maret – November 2026
                </div>
              </div>

              <div className="liquid-glass-surface rounded-2xl px-4 py-3 border-emerald-300/70 dark:border-emerald-500/35">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Desember (On Going)</span>
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                  ± {formatRupiah(ongoingTotal)}
                </div>
                <div className="text-[10px] text-[#57524C] dark:text-[#A8A29E]">
                  Estimasi dana berjalan
                </div>
              </div>

              <div className="liquid-glass-surface rounded-2xl px-4 py-3">
                <div className="text-[11px] font-semibold text-[#57524C] dark:text-[#A8A29E]">
                  Paket Tersalurkan
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-[#E33100] dark:text-[#FF7A2F] tabular-nums mt-0.5">
                  107+ Paket
                </div>
                <div className="text-[10px] text-[#57524C] dark:text-[#A8A29E]">
                  107+ penerima langsung
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-black/10 dark:border-white/10">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE]">
                Grafik Pertumbuhan Kebaikan Bulanan (Klik batang bulan untuk membuka dokumentasi)
              </div>
              <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] hidden sm:block">
                Maret – Desember 2026
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Grafik pertumbuhan kegiatan amal bulanan Maret hingga Desember 2026"
              className="grid grid-cols-5 sm:grid-cols-10 gap-2 items-end pt-2"
            >
              {CHARITY_EDITIONS.map((edition, idx) => {
                const isActive = idx === selectedIndex;
                const isOngoing = edition.status === 'ongoing';
                const heightPercent = Math.max(
                  14,
                  Math.round((edition.nominal / maxMonthlyNominal) * 100)
                );

                return (
                  <button
                    key={edition.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedIndex(idx);
                      setLightboxDocIndex(null);
                    }}
                    className="group flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] rounded-lg p-1"
                  >
                    <span
                      className={`text-[10px] font-bold tabular-nums transition-colors ${
                        isActive
                          ? isOngoing
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-[#E33100] dark:text-[#FF7A2F]'
                          : 'text-[#57524C] dark:text-[#A8A29E]'
                      }`}
                    >
                      {edition.nominal >= 1000000
                        ? `±1Jt`
                        : `${Math.round(edition.nominal / 1000)}rb`}
                    </span>
                    <div className="w-full h-24 sm:h-28 flex items-end justify-center rounded-lg bg-black/[0.03] dark:bg-white/[0.04] p-1">
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={`w-full rounded-md transition-all duration-300 ${
                          isOngoing
                            ? isActive
                              ? 'bg-gradient-to-t from-emerald-600 to-teal-400 shadow-md shadow-emerald-500/35'
                              : 'bg-gradient-to-t from-emerald-500/75 to-teal-400/70 group-hover:from-emerald-600 group-hover:to-teal-400'
                            : isActive
                            ? 'bg-gradient-to-t from-[#E33100] via-[#FF6219] to-amber-400 shadow-md shadow-orange-500/35'
                            : 'bg-gradient-to-t from-[#E33100]/65 to-amber-400/65 group-hover:from-[#E33100] group-hover:to-amber-400'
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-bold transition-colors ${
                        isActive
                          ? 'text-[#141210] dark:text-white'
                          : 'text-[#57524C] dark:text-[#A8A29E]'
                      }`}
                    >
                      {edition.shortPeriod}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5" aria-label="Slider dan hasil dokumentasi kegiatan amal bulanan">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-1">
              Dokumentasi Kegiatan Bulanan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] dark:text-[#F5F2EE]">
              Geser Bulan untuk Melihat Dokumentasi
            </h2>
          </div>

          <a
            href="https://www.instagram.com/publisinfo.idn?cnvx=MWgzbzVuM2F3anFsbQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Lihat arsip di @publisinfo.idn</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="liquid-glass-surface rounded-2xl p-2 sm:p-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            disabled={selectedIndex === 0}
            aria-label="Bulan sebelumnya"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#141210] dark:text-[#F5F2EE] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 transition-all"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            ref={sliderTrackRef}
            role="tablist"
            aria-label="Slider pilihan bulan dokumentasi amal"
            className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1 px-0.5"
          >
            {CHARITY_EDITIONS.map((edition, idx) => {
              const isActive = idx === selectedIndex;
              const isOngoing = edition.status === 'ongoing';

              return (
                <button
                  key={`slider-${edition.id}`}
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedIndex(idx);
                    setLightboxDocIndex(null);
                  }}
                  className={`snap-center shrink-0 px-4 py-2.5 rounded-xl text-left transition-all duration-200 border flex flex-col gap-0.5 min-w-[128px] sm:min-w-[144px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${
                    isActive
                      ? isOngoing
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-white/30 shadow-md shadow-emerald-500/25'
                        : 'bg-gradient-to-r from-[#E33100] to-[#FF6219] text-white border-white/30 shadow-md shadow-orange-500/25'
                      : 'liquid-glass-pill border-transparent hover:border-[#E33100]/50 dark:hover:border-[#FF7A2F]/50 text-[#141210] dark:text-[#F5F2EE]'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2 text-xs font-extrabold whitespace-nowrap">
                    <span>{edition.period}</span>
                    {isOngoing && (
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          isActive ? 'bg-white animate-pulse' : 'bg-emerald-500 animate-pulse'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span
                    className={`text-[11px] font-semibold tabular-nums whitespace-nowrap ${
                      isActive
                        ? 'text-white/90'
                        : isOngoing
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-[#E33100] dark:text-[#FF7A2F]'
                    }`}
                  >
                    {edition.nominalLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNextMonth}
            disabled={selectedIndex === CHARITY_EDITIONS.length - 1}
            aria-label="Bulan berikutnya"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#141210] dark:text-[#F5F2EE] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 transition-all"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <article
          key={activeEdition.id}
          className="animate-page-enter liquid-glass-panel rounded-3xl p-5 sm:p-7 border border-orange-200/70 dark:border-white/15 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 border-b border-black/10 dark:border-white/10">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-[#E33100] dark:text-[#FF7A2F]">
                  Edisi {activeEdition.period}
                </span>
                <span aria-hidden="true" className="text-stone-300 dark:text-white/25">
                  ·
                </span>
                {activeEdition.status === 'ongoing' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100/90 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold border border-emerald-300/60 dark:border-emerald-500/35">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span>On Going</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100/90 dark:bg-orange-500/20 text-[#E33100] dark:text-[#FF7A2F] text-[11px] font-bold">
                    <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Terlaksana</span>
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] dark:text-[#F5F2EE] leading-snug">
                {activeEdition.title}
              </h3>

              <p className="text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
                {activeEdition.summary}
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col lg:items-end justify-between gap-3 shrink-0">
              <div
                className={`font-display text-2xl sm:text-3xl font-extrabold tabular-nums ${
                  activeEdition.status === 'ongoing'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'bg-gradient-to-r from-[#E33100] to-amber-500 dark:from-[#FF7A2F] dark:to-amber-300 bg-clip-text text-transparent'
                }`}
              >
                {activeEdition.nominalLabel}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#57524C] dark:text-[#A8A29E]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#141210] dark:text-[#F5F2EE]">
                  <Package className="h-3.5 w-3.5 text-[#E33100] dark:text-[#FF7A2F]" aria-hidden="true" />
                  <span>{activeEdition.packageSummary}</span>
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524C] dark:text-[#A8A29E]">
                <Users className="h-3.5 w-3.5 text-[#E33100] dark:text-[#FF7A2F]" aria-hidden="true" />
                <span>{activeEdition.beneficiaries}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#141210] dark:text-[#F5F2EE]">
                <Camera className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F]" aria-hidden="true" />
                <span>Galeri Hasil Dokumentasi — {activeEdition.period}</span>
              </div>
              <span className="text-[11px] text-[#57524C] dark:text-[#A8A29E]">
                Klik kartu dokumentasi untuk memperbesar tampilan
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeEdition.documentation.map((doc, idx) => {
                const isOngoing = activeEdition.status === 'ongoing';
                const accentGradient = isOngoing
                  ? 'from-emerald-600/15 via-teal-500/10 to-amber-400/10 dark:from-emerald-500/20 dark:via-teal-500/10 dark:to-transparent'
                  : idx === 0
                  ? 'from-[#E33100]/15 via-orange-400/10 to-amber-300/15 dark:from-[#E33100]/25 dark:via-orange-500/10 dark:to-transparent'
                  : idx === 1
                  ? 'from-amber-500/15 via-orange-400/10 to-rose-400/10 dark:from-amber-500/20 dark:via-orange-500/10 dark:to-transparent'
                  : 'from-rose-500/12 via-orange-400/10 to-amber-300/15 dark:from-rose-500/20 dark:via-orange-500/10 dark:to-transparent';

                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setLightboxDocIndex(idx)}
                    className="group text-left liquid-glass-surface rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E33100]/65 dark:hover:border-[#FF7A2F]/65 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
                  >
                    {doc.imageSrc ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/10 dark:border-white/10">
                        <img
                          src={doc.imageSrc}
                          alt={doc.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg bg-black/65 backdrop-blur-md text-white text-[10px] font-bold">
                          {doc.tag}
                        </span>
                      </div>
                    ) : (
                      <div
                        className={`relative aspect-[4/3] w-full bg-gradient-to-br ${accentGradient} border-b border-black/10 dark:border-white/10 p-4 flex flex-col justify-between overflow-hidden`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                              isOngoing
                                ? 'bg-emerald-600/90 text-white'
                                : 'bg-[#E33100]/90 text-white'
                            }`}
                          >
                            {doc.tag}
                          </span>
                          <span className="text-[10px] font-bold tabular-nums text-[#57524C] dark:text-[#A8A29E]">
                            0{idx + 1} / 0{activeEdition.documentation.length}
                          </span>
                        </div>

                        <div className="flex flex-col items-center justify-center text-center gap-2 py-2">
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-110 ${
                              isOngoing
                                ? 'bg-emerald-100/90 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300'
                                : 'bg-white/85 dark:bg-white/10 text-[#E33100] dark:text-[#FF7A2F]'
                            }`}
                          >
                            {isOngoing && idx === 0 ? (
                              <Clock className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <ImageIcon className="h-5 w-5" aria-hidden="true" />
                            )}
                          </div>
                          <span className="text-[11px] font-bold text-[#141210] dark:text-[#F5F2EE]">
                            {isOngoing ? 'Dokumentasi Segera Hadir' : `Foto Dokumentasi ${activeEdition.shortPeriod}`}
                          </span>
                        </div>

                        <div className="text-[10px] font-semibold text-[#57524C] dark:text-[#A8A29E] text-center truncate">
                          @publisinfo.idn · {activeEdition.period}
                        </div>
                      </div>
                    )}

                    <div className="p-4 space-y-1">
                      <div className="font-display text-sm font-bold text-[#141210] dark:text-[#F5F2EE] group-hover:text-[#E33100] dark:group-hover:text-[#FF7A2F] transition-colors leading-snug">
                        {doc.caption}
                      </div>
                      <p className="text-xs text-[#57524C] dark:text-[#A8A29E] leading-relaxed line-clamp-2">
                        {doc.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#57524C] dark:text-[#A8A29E]">
              Menampilkan edisi <strong className="text-[#141210] dark:text-[#F5F2EE]">{activeEdition.period}</strong> ({selectedIndex + 1} dari {CHARITY_EDITIONS.length} bulan sejak berdiri)
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevMonth}
                disabled={selectedIndex === 0}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold liquid-glass-pill text-[#141210] dark:text-[#F5F2EE] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#E33100]/60 dark:hover:border-[#FF7A2F]/60 transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bulan Lalu</span>
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                disabled={selectedIndex === CHARITY_EDITIONS.length - 1}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] disabled:opacity-35 disabled:cursor-not-allowed hover:from-[#CC2C00] hover:to-[#E33100] transition-all"
              >
                <span>Bulan Berikutnya</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-4 border-t border-stone-200 dark:border-white/10">
        <div className="lg:col-span-5">
          <EditorialImage
            src="./src/assets/images/charity_program_berbagi_1797555771100.jpg"
            alt="Ilustrasi kebersamaan program amal rutin Publisinfo Berbagi"
            fallbackTitle="Publisinfo Berbagi"
            fallbackSubtitle="Penyaluran rutin bulanan sejak Maret 2026"
            className="w-full aspect-[16/10] rounded-2xl border border-stone-200 dark:border-white/10"
          />
        </div>
        <div className="lg:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Terima Kasih, Teman Minfo!</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141210] dark:text-[#F5F2EE] leading-snug">
            Setiap Pesanan Anda Ikut Menggerakkan Kebaikan Ini.
          </h3>
          <p className="text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
            Dari 6 bungkus nasi di bulan Maret 2026 hingga terus tumbuh menjadi paket sembako
            bulanan hari ini — semua ini terwujud berkat kepercayaan Anda. Ikuti pembaruan foto dan
            video penyaluran setiap bulan di akun Instagram resmi{' '}
            <strong className="text-[#141210] dark:text-[#F5F2EE]">@publisinfo.idn</strong>.
          </p>
        </div>
      </div>

      {activeLightboxDoc && lightboxDocIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="charity-lightbox-title"
          onClick={() => setLightboxDocIndex(null)}
        >
          <div
            className="w-full max-w-xl liquid-glass-panel rounded-3xl border border-white/85 dark:border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-stone-300/55 dark:border-white/10">
              <div>
                <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F]">
                  {activeEdition.period} · {activeLightboxDoc.tag}
                </div>
                <h4
                  id="charity-lightbox-title"
                  className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE]"
                >
                  {activeLightboxDoc.caption}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxDocIndex(null)}
                aria-label="Tutup tampilan dokumentasi"
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:text-[#141210] dark:hover:text-white shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {activeLightboxDoc.imageSrc ? (
                <img
                  src={activeLightboxDoc.imageSrc}
                  alt={activeLightboxDoc.imageAlt}
                  className="w-full aspect-[4/3] object-cover rounded-2xl border border-stone-200 dark:border-white/10"
                />
              ) : (
                <div className="w-full aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#E33100]/12 via-orange-400/10 to-amber-300/15 dark:from-[#E33100]/20 dark:via-orange-500/10 dark:to-transparent border border-orange-200/70 dark:border-white/10 flex flex-col items-center justify-center text-center p-6 gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-white/85 dark:bg-white/10 flex items-center justify-center text-[#E33100] dark:text-[#FF7A2F] shadow-sm">
                    <Camera className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="font-display text-lg font-bold text-[#141210] dark:text-[#F5F2EE]">
                    {activeEdition.status === 'ongoing'
                      ? 'Dokumentasi Akan Diperbarui'
                      : `Ruang Foto Dokumentasi ${activeEdition.period}`}
                  </div>
                  <p className="text-xs text-[#57524C] dark:text-[#A8A29E] max-w-sm leading-relaxed">
                    {activeEdition.packageSummary} · {activeEdition.beneficiaries} (
                    {activeEdition.nominalLabel}). Dokumentasi resmi juga dapat dilihat di Instagram{' '}
                    <strong className="text-[#141210] dark:text-[#F5F2EE]">@publisinfo.idn</strong>.
                  </p>
                </div>
              )}

              <p className="text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
                {activeLightboxDoc.detail}
              </p>

              <div className="pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxDocIndex(
                        (lightboxDocIndex - 1 + activeEdition.documentation.length) %
                          activeEdition.documentation.length
                      )
                    }
                    className="w-9 h-9 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#141210] dark:text-[#F5F2EE]"
                    aria-label="Dokumentasi sebelumnya"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxDocIndex(
                        (lightboxDocIndex + 1) % activeEdition.documentation.length
                      )
                    }
                    className="w-9 h-9 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#141210] dark:text-[#F5F2EE]"
                    aria-label="Dokumentasi berikutnya"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs font-bold tabular-nums text-[#57524C] dark:text-[#A8A29E] ml-1">
                    {lightboxDocIndex + 1} / {activeEdition.documentation.length}
                  </span>
                </div>

                <a
                  href="https://www.instagram.com/publisinfo.idn?cnvx=MWgzbzVuM2F3anFsbQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] rounded-xl whitespace-nowrap"
                >
                  <span>Buka @publisinfo.idn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
