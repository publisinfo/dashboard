import { useState } from 'react';
import {
  Award,
  ChevronDown,
  GitCompareArrows,
  HeartHandshake,
  Home,
  Layers,
  ListFilter,
  MessageCircle,
  PanelLeftClose,
  Share2,
  Star,
  X,
} from 'lucide-react';
import {
  BUNDLING_PACKAGES,
  PLATINUM_MEDIA,
  PREMIUM_MEDIA,
  PageId,
  REGULAR_MEDIA,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { MediaTierIcon } from './MediaTierIcon';

interface SidebarPanelProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  desktopOpen: boolean;
  onCloseDesktop: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const MEDIA_DROPDOWN_PAGES: PageId[] = ['regular', 'platinum', 'premium', 'bundling'];

export function SidebarPanel({
  activePage,
  onNavigate,
  desktopOpen,
  onCloseDesktop,
  mobileOpen,
  onCloseMobile,
}: SidebarPanelProps) {
  const [mediaDropdownOpen, setMediaDropdownOpen] = useState(true);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onCloseMobile();
  };

  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi mengenai pilihan media di Publisinfo.'
  );

  const isMediaChildActive = MEDIA_DROPDOWN_PAGES.includes(activePage);

  const mediaDropdownItems: {
    id: PageId;
    label: string;
    count: string;
    tier: 'regular' | 'platinum' | 'premium' | 'bundling';
    activeBg: string;
  }[] = [
    {
      id: 'platinum',
      label: 'Media Platinum',
      count: `${PLATINUM_MEDIA.length}`,
      tier: 'platinum',
      activeBg: 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white shadow-sm',
    },
    {
      id: 'regular',
      label: 'Media Regular',
      count: `${REGULAR_MEDIA.length}`,
      tier: 'regular',
      activeBg: 'bg-gradient-to-r from-slate-700/95 to-slate-600/95 text-white shadow-sm',
    },
    {
      id: 'premium',
      label: 'Media Premium',
      count: `${PREMIUM_MEDIA.length}`,
      tier: 'premium',
      activeBg: 'bg-gradient-to-r from-amber-700/95 to-amber-500/95 text-white shadow-sm',
    },
    {
      id: 'bundling',
      label: 'Paket Bundling',
      count: `${BUNDLING_PACKAGES.length + 1}`,
      tier: 'bundling',
      activeBg: 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white shadow-sm',
    },
  ];

  const primaryBtnClass = (isActive: boolean) =>
    `w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs sm:text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${
      isActive
        ? 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white shadow-md shadow-orange-500/20 border border-white/20'
        : 'text-[#3F3A36] dark:text-[#D6D0C9] hover:bg-white/60 dark:hover:bg-white/[0.07] hover:text-[#E33100] dark:hover:text-[#FF7A2F]'
    }`;

  const sidebarContent = (
    <div className="flex flex-col min-h-full justify-between p-4">
      <div>
        <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-stone-300/45 dark:border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="./assets/aistudio/PNG_LOGO_2_2bef9bd2.png"
              alt="Ikon Megafon Publisinfo"
              className="h-8 w-8 object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display text-sm font-bold text-[#141210] dark:text-[#F5F2EE] truncate">
                Publisinfo
              </div>
              <div className="text-[11px] font-semibold text-[#E33100] dark:text-[#FF7A2F] truncate">
                200+ Media Tersedia
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseDesktop}
            aria-label="Sembunyikan sidebar"
            title="Sembunyikan Sidebar"
            className="hidden lg:inline-flex w-8 h-8 items-center justify-center rounded-lg liquid-glass-pill text-[#57524C] dark:text-[#A8A29E] hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors shrink-0"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup sidebar"
            className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg liquid-glass-pill text-[#141210] dark:text-[#F5F2EE] shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Menu Navigasi Publisinfo" className="space-y-1">
          <button
            type="button"
            onClick={() => handleSelect('beranda')}
            className={primaryBtnClass(activePage === 'beranda')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Home
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'beranda' ? 'text-white' : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Beranda Utama</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('perbedaan')}
            className={primaryBtnClass(activePage === 'perbedaan')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <GitCompareArrows
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'perbedaan' ? 'text-white' : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Perbedaan Media</span>
            </span>
          </button>

          <div className="pt-0.5">
            <button
              type="button"
              aria-expanded={mediaDropdownOpen}
              onClick={() => setMediaDropdownOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs sm:text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${
                isMediaChildActive
                  ? 'liquid-glass-pill text-[#E33100] dark:text-[#FF7A2F] border-orange-300/70 dark:border-orange-500/35'
                  : 'text-[#3F3A36] dark:text-[#D6D0C9] hover:bg-white/60 dark:hover:bg-white/[0.07] hover:text-[#E33100] dark:hover:text-[#FF7A2F]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <ListFilter
                  className="h-4 w-4 shrink-0 text-[#E33100] dark:text-[#FF7A2F]"
                  aria-hidden="true"
                />
                <span className="truncate">Daftar Media</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  mediaDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mediaDropdownOpen ? 'max-h-72 opacity-100 mt-1' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="ml-2 pl-2.5 border-l border-orange-300/60 dark:border-white/10 space-y-1">
                {mediaDropdownItems.map((sub) => {
                  const isActive = activePage === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelect(sub.id)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] ${
                        isActive
                          ? sub.activeBg
                          : 'text-[#3F3A36] dark:text-[#D6D0C9] hover:bg-white/65 dark:hover:bg-white/[0.07] hover:text-[#141210] dark:hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <MediaTierIcon tier={sub.tier} className="w-6 h-6" />
                        <span className="truncate">{sub.label}</span>
                      </span>
                      <span
                        className={`text-[11px] tabular-nums shrink-0 ${
                          isActive ? 'text-white/95' : 'text-[#57524C] dark:text-[#B8B0A8]'
                        }`}
                      >
                        {sub.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelect('kelebihan')}
            className={primaryBtnClass(activePage === 'kelebihan')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Award
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'kelebihan' ? 'text-white' : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">5 Kelebihan Publisinfo</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('portofolio')}
            className={primaryBtnClass(activePage === 'portofolio')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Layers
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'portofolio' ? 'text-white' : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Portofolio Berita</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('testimoni')}
            className={primaryBtnClass(activePage === 'testimoni')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Star
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'testimoni'
                    ? 'text-white fill-white'
                    : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Testimoni Customer</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('charity')}
            className={primaryBtnClass(activePage === 'charity')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <HeartHandshake
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'charity' ? 'text-white' : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Program Amal Rutin</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('kontak')}
            className={primaryBtnClass(activePage === 'kontak')}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Share2
                className={`h-4 w-4 shrink-0 ${
                  activePage === 'kontak' ? 'text-white' : 'text-[#E33100] dark:text-[#FF7A2F]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Sosial Media &amp; Kontak</span>
            </span>
          </button>
        </nav>
      </div>

      <div className="mt-6 pt-4 border-t border-stone-300/45 dark:border-white/10 space-y-2.5">
        <div className="text-xs font-semibold text-[#141210] dark:text-[#F5F2EE]">
          Butuh saran media?
        </div>
        <p className="text-xs text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
          Konsultasikan kebutuhan tugas atau promosi Anda bersama Minfo.
        </p>
        <a
          href={consultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onCloseMobile}
          className="flex items-center justify-center gap-1.5 w-full px-3 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 hover:from-[#CC2C00] hover:to-[#E33100] border border-white/25 rounded-xl transition-all duration-200 whitespace-nowrap shadow-md shadow-orange-500/20"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Konsultasi Sekarang</span>
        </a>
        <div className="text-[10px] font-medium text-[#57524C] dark:text-[#B8B0A8] text-center tabular-nums">
          WA Resmi: {WHATSAPP_DISPLAY}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside
        aria-hidden={!desktopOpen}
        className={`hidden lg:block shrink-0 sticky top-[72px] h-[calc(100vh-72px)] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          desktopOpen
            ? 'w-72 border-r border-white/60 dark:border-white/10 opacity-100'
            : 'w-0 border-r-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-72 h-full overflow-y-auto overscroll-contain liquid-glass-panel">
          {sidebarContent}
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed top-16 sm:top-[72px] inset-x-0 bottom-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi Publisinfo"
        >
          <div
            className="fixed top-16 sm:top-[72px] inset-x-0 bottom-0 bg-black/45 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[85vw] h-full overflow-y-auto overscroll-contain liquid-glass-panel shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
