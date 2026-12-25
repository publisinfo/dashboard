import { ArrowUpRight, Instagram, Mail, MessageCircle, Share2 } from 'lucide-react';
import {
  PageId,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { EditorialImage } from './EditorialImage';

function getSocialIcon(id: string) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'tiktok':
      return (
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    default:
      return <Share2 className="h-5 w-5 text-white" aria-hidden="true" />;
  }
}

export function ContactView() {
  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi mengenai paket publikasi media di Publisinfo.'
  );

  return (
    <div className="space-y-10">
      <header className="pb-6 border-b border-stone-200 dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-2">
            Sosial Media &amp; Kontak Resmi Publisinfo
          </div>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141210] dark:text-[#F5F2EE] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Ikuti Kanal Resmi Kami atau{' '}
            <span className="bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent">
              Konsultasi Langsung.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#57524C] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
            Nomor WhatsApp Business Resmi:{' '}
            <strong className="tabular-nums text-[#141210] dark:text-[#F5F2EE]">
              {WHATSAPP_DISPLAY}
            </strong>
            .
          </p>
        </div>

        <a
          href={consultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap shrink-0 shadow-md shadow-orange-500/20"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Konsultasi Sekarang</span>
        </a>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col liquid-glass-surface hover:border-[#E33100]/65 dark:hover:border-[#FF7A2F]/65 rounded-3xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E33100]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <EditorialImage
                src={social.coverImage}
                alt={social.coverAlt || `Cover ${social.platform} ${social.handle}`}
                fallbackTitle={social.platform}
                fallbackSubtitle={social.handle}
                className="w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute top-4 left-4 w-11 h-11 rounded-2xl bg-black/45 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg">
                {getSocialIcon(social.id)}
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#141210] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <h2 className="font-display text-2xl font-bold leading-tight drop-shadow-sm">
                    {social.platform}
                  </h2>
                  <div className="text-sm font-semibold text-white/90 drop-shadow-sm">
                    {social.handle}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold whitespace-nowrap">
                  Buka
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="pt-6 border-t border-stone-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="liquid-glass-surface rounded-2xl p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#57524C] dark:text-[#A8A29E]">
                WhatsApp Business Resmi
              </div>
              <div className="text-sm font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums truncate">
                {WHATSAPP_DISPLAY}
              </div>
            </div>
          </div>
          <a
            href={consultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            Chat Minfo
          </a>
        </div>

        <div className="liquid-glass-surface rounded-2xl p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-500/30 text-[#E33100] dark:text-[#FF7A2F] flex items-center justify-center shrink-0">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#57524C] dark:text-[#A8A29E]">
                Email Redaksi Resmi
              </div>
              <div className="text-sm font-bold text-[#141210] dark:text-[#F5F2EE] truncate">
                publisinfo.idn@gmail.com
              </div>
            </div>
          </div>
          <a
            href="mailto:publisinfo.idn@gmail.com"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] border border-orange-200 dark:border-orange-500/30 hover:bg-orange-50 dark:hover:bg-white/5 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            Kirim Email
          </a>
        </div>
      </div>
    </div>
  );
}

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="mt-14 pt-8 border-t border-stone-200 dark:border-white/10 text-[#141210] dark:text-[#F5F2EE]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-stone-200/80 dark:border-white/10">
        <div className="flex items-center gap-3">
          <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xl font-bold tracking-tight bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-[#FFA05C] bg-clip-text text-transparent">
            Publisinfo
          </span>
          <span aria-hidden="true" className="text-stone-300 dark:text-white/20">
            ·
          </span>
          <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E]">
            Dari Anda, Untuk Jangkau Mereka.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E]">
          <button
            type="button"
            onClick={() => onNavigate('perbedaan')}
            className="hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors"
          >
            Perbedaan Media
          </button>
          <button
            type="button"
            onClick={() => onNavigate('platinum')}
            className="hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors"
          >
            Media Platinum
          </button>
          <button
            type="button"
            onClick={() => onNavigate('bundling')}
            className="hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors"
          >
            Paket Bundling
          </button>
          <button
            type="button"
            onClick={() => onNavigate('portofolio')}
            className="hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors"
          >
            Portofolio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('testimoni')}
            className="hover:text-[#E33100] dark:hover:text-[#FF7A2F] transition-colors"
          >
            Testimoni
          </button>
          <a
            href={buildWhatsAppUrl('Halo Minfo, saya tertarik dengan media di Publisinfo.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E33100] dark:text-[#FF7A2F] hover:underline font-semibold tabular-nums"
          >
            WA: {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78716C] dark:text-[#78716C]">
        <p>© {new Date().getFullYear()} Publisinfo. Seluruh hak cipta dilindungi.</p>
        <p>200+ Media Massa &amp; Berita Indonesia</p>
      </div>
    </footer>
  );
}
