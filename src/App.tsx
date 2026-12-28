import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AppHeader } from './components/AppHeader';
import { SidebarPanel } from './components/SidebarPanel';
import { HomeLandingView } from './components/HomeLandingView';
import { SelectMediaTransitionView } from './components/SelectMediaTransitionView';
import { AdvantagesView } from './components/AdvantagesView';
import { MediaCatalogView } from './components/MediaCatalogView';
import { BundlingView } from './components/BundlingView';
import { ComparisonView } from './components/ComparisonView';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsView } from './components/TestimonialsView';
import { CharitySection } from './components/CharitySection';
import { ContactView, SiteFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';
import { PortfolioDetailModal } from './components/PortfolioDetailModal';
import {
  PLATINUM_MEDIA,
  PREMIUM_MEDIA,
  PageId,
  PortfolioItem,
  REGULAR_MEDIA,
} from './data/publisinfoData';
import { usePublisinfoStore } from './hooks/usePublisinfoStore';

const VALID_PAGES: PageId[] = [
  'beranda',
  'pilih-media',
  'kelebihan',
  'regular',
  'platinum',
  'premium',
  'bundling',
  'perbedaan',
  'portofolio',
  'testimoni',
  'charity',
  'kontak',
];

const THEME_STORAGE_KEY = 'publisinfo_theme_v1';

function getInitialPage(): PageId {
  try {
    const hash = window.location.hash.replace('#', '') as PageId;
    return VALID_PAGES.includes(hash) ? hash : 'beranda';
  } catch {
    return 'beranda';
  }
}

function getInitialTheme(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  const {
    cart,
    totalCount,
    addToCart,
    updateQuantity,
    setExpressAddon,
    removeFromCart,
    clearCart,
    buildCartWhatsAppMessage,
  } = usePublisinfoStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    setMobileSidebarOpen(false);
    try {
      if (window.location.hash !== `#${page}`) {
        window.history.pushState(null, '', `#${page}`);
      }
    } catch {
      try {
        window.location.hash = page;
      } catch {
        // ignore restricted history environments (e.g. sandboxed previews)
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'beranda':
        return <HomeLandingView onNavigate={navigateTo} />;
      case 'pilih-media':
        return <SelectMediaTransitionView onNavigate={navigateTo} />;
      case 'kelebihan':
        return <AdvantagesView onNavigate={navigateTo} />;
      case 'regular':
        return (
          <MediaCatalogView
            key="regular"
            tier="regular"
            title="Daftar Media Regular"
            etaBanner="5 - 24 jam (Ekspress < 60 Menit)"
            items={REGULAR_MEDIA}
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQuantity={updateQuantity}
            onSetExpressAddon={setExpressAddon}
            onOpenCart={() => setCartOpen(true)}
            onNavigate={navigateTo}
          />
        );
      case 'platinum':
        return (
          <MediaCatalogView
            key="platinum"
            tier="platinum"
            title="Daftar Media Platinum"
            etaBanner="Rata-rata 1 - 8 jam (Maks 1x24 jam)"
            items={PLATINUM_MEDIA}
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQuantity={updateQuantity}
            onSetExpressAddon={setExpressAddon}
            onOpenCart={() => setCartOpen(true)}
            onNavigate={navigateTo}
          />
        );
      case 'premium':
        return (
          <MediaCatalogView
            key="premium"
            tier="premium"
            title="Daftar Media Premium"
            etaBanner="1 - 5 Hari Kerja"
            items={PREMIUM_MEDIA}
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQuantity={updateQuantity}
            onSetExpressAddon={setExpressAddon}
            onOpenCart={() => setCartOpen(true)}
            onNavigate={navigateTo}
          />
        );
      case 'bundling':
        return (
          <BundlingView
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQuantity={updateQuantity}
            onOpenCart={() => setCartOpen(true)}
          />
        );
      case 'perbedaan':
        return <ComparisonView onNavigate={navigateTo} />;
      case 'portofolio':
        return (
          <PortfolioSection
            onSelectPortfolio={(item) => setSelectedPortfolio(item)}
            onNavigate={navigateTo}
          />
        );
      case 'testimoni':
        return (
          <TestimonialsView
            onSelectPortfolio={(item) => setSelectedPortfolio(item)}
            onNavigate={navigateTo}
          />
        );
      case 'charity':
        return <CharitySection />;
      case 'kontak':
        return <ContactView />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-[#F7FAFF] via-[#FFFFFF] to-[#F1F5FA] dark:from-[#07090F] dark:via-[#0B0E16] dark:to-[#09080C] text-[#141210] dark:text-[#F5F2EE] transition-colors duration-300">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        aria-hidden="true"
      >
        <div className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-sky-300/22 via-blue-200/14 to-transparent dark:from-[#FF6219]/16 dark:via-sky-700/14 blur-3xl animate-ambient-float" />
        <div className="absolute top-[38%] -left-32 w-[440px] h-[440px] rounded-full bg-gradient-to-tr from-sky-300/18 via-orange-200/10 to-transparent dark:from-sky-500/12 dark:via-indigo-900/12 blur-3xl" />
        <div className="absolute -bottom-32 right-[18%] w-[480px] h-[480px] rounded-full bg-gradient-to-tl from-orange-200/14 via-sky-200/14 to-transparent dark:from-amber-600/10 dark:via-[#E33100]/10 blur-3xl" />
      </div>

      {activePage !== 'beranda' && (
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-[560px] sm:h-[490px] lg:h-[430px] overflow-hidden z-0 transition-all duration-300 ${
            activePage === 'regular'
              ? 'page-header-grad-regular'
              : activePage === 'platinum' || activePage === 'bundling'
              ? 'page-header-grad-platinum'
              : activePage === 'premium'
              ? 'page-header-grad-premium'
              : 'page-header-natural-grad'
          }`}
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute -top-10 left-[4%] w-[440px] h-[220px] rounded-full bg-white/70 dark:bg-white/6 blur-3xl animate-cloud-slow" />
          <div className="pointer-events-none absolute top-[14%] right-[2%] w-[480px] h-[240px] rounded-full bg-white/75 dark:bg-white/5 blur-3xl animate-cloud-mid" />
          <div className="pointer-events-none absolute bottom-[10%] left-[38%] w-[420px] h-[180px] rounded-full bg-white/65 dark:bg-white/4 blur-3xl animate-cloud-slow" />
        </div>
      )}

      <AppHeader
        activePage={activePage}
        totalCartItems={totalCount}
        desktopSidebarOpen={desktopSidebarOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onToggleDesktopSidebar={() => setDesktopSidebarOpen((prev) => !prev)}
        onOpenCart={() => {
          setMobileSidebarOpen(false);
          setCartOpen(true);
        }}
        onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)}
        onNavigate={navigateTo}
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex">
        <SidebarPanel
          activePage={activePage}
          onNavigate={navigateTo}
          desktopOpen={desktopSidebarOpen}
          onCloseDesktop={() => setDesktopSidebarOpen(false)}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 px-4 py-6 sm:p-8 lg:p-10 pb-24 lg:pb-10 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <div
            key={activePage}
            className={`animate-page-enter ${
              desktopSidebarOpen ? '' : 'max-w-[1200px] mx-auto w-full'
            }`}
          >
            {renderPage()}
          </div>
          <div className={desktopSidebarOpen ? '' : 'max-w-[1200px] mx-auto w-full'}>
            <SiteFooter onNavigate={navigateTo} />
          </div>
        </main>
      </div>

      {totalCount > 0 && (
        <div className="fixed bottom-3 inset-x-3 z-30 lg:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="w-full h-12 px-4 rounded-2xl bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 backdrop-blur-xl border border-white/30 text-white shadow-xl flex items-center justify-between gap-3 transition-all duration-200"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold">
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{totalCount} Media di Keranjang</span>
            </span>
            <span className="text-xs font-bold bg-white/95 text-[#E33100] px-2.5 py-1 rounded-lg whitespace-nowrap">
              Checkout WA
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onSetExpressAddon={setExpressAddon}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        buildCartWhatsAppMessage={buildCartWhatsAppMessage}
      />

      <PortfolioDetailModal
        portfolio={selectedPortfolio}
        onClose={() => setSelectedPortfolio(null)}
      />
    </div>
  );
}
