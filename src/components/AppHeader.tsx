import { useEffect, useState } from 'react';
import {
  Menu,
  MessageCircle,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
import { PageId, buildWhatsAppUrl } from '../data/publisinfoData';

interface AppHeaderProps {
  activePage: PageId;
  totalCartItems: number;
  desktopSidebarOpen: boolean;
  mobileSidebarOpen: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleDesktopSidebar: () => void;
  onOpenCart: () => void;
  onToggleMobileSidebar: () => void;
  onNavigate: (page: PageId) => void;
}

export function AppHeader({
  activePage,
  totalCartItems,
  desktopSidebarOpen,
  mobileSidebarOpen,
  isDark,
  onToggleTheme,
  onToggleDesktopSidebar,
  onOpenCart,
  onToggleMobileSidebar,
  onNavigate,
}: AppHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 64);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const showBrandText = activePage !== 'beranda' || isScrolled;

  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi pilihan media di Publisinfo.'
  );

  return (
    <header className="sticky top-0 z-50 liquid-glass-bar border-b border-white/60 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            aria-expanded={mobileSidebarOpen}
            aria-label={
              mobileSidebarOpen
                ? 'Tutup menu navigasi Publisinfo'
                : 'Buka menu navigasi Publisinfo'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl liquid-glass-pill text-[#E33100] dark:text-[#FF7A2F] hover:scale-[1.02] transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            {mobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={onToggleDesktopSidebar}
            aria-label={desktopSidebarOpen ? 'Sembunyikan sidebar' : 'Tampilkan sidebar'}
            aria-expanded={desktopSidebarOpen}
            title={desktopSidebarOpen ? 'Sembunyikan Sidebar' : 'Tampilkan Sidebar'}
            className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-xl liquid-glass-pill text-[#E33100] dark:text-[#FF7A2F] hover:scale-[1.03] transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            {desktopSidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeftOpen className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            aria-label="Kembali ke beranda Publisinfo"
            aria-hidden={!showBrandText}
            tabIndex={showBrandText ? 0 : -1}
            className={`flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] rounded-md py-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              showBrandText
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-1 pointer-events-none select-none'
            }`}
          >
            <span className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-[#E33100] to-[#FF6B1A] dark:from-[#FF6219] dark:to-[#FFA05C] bg-clip-text text-transparent whitespace-nowrap">
              Publisinfo
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl liquid-glass-pill text-xs font-semibold text-[#3F3A36] dark:text-[#E7E2DC] hover:border-[#E33100]/50 dark:hover:border-[#FF7A2F]/50 transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#E33100] shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href={consultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#E33100] dark:text-[#FF8547] liquid-glass-pill hover:border-[#E33100]/50 rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi Sekarang</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 hover:from-[#CC2C00] hover:to-[#E33100] border border-white/25 rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-md shadow-orange-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Keranjang</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-md bg-white/95 text-[#E33100] text-xs font-bold tabular-nums">
              {totalCartItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
