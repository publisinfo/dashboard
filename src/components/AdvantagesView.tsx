import { ArrowRight, CheckCircle2, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  ADVANTAGES,
  ESTIMASI_TAYANG,
  PageId,
  buildWhatsAppUrl,
} from '../data/publisinfoData';
import { EditorialImage } from './EditorialImage';

interface AdvantagesViewProps {
  onNavigate: (page: PageId) => void;
}

export function AdvantagesView({ onNavigate }: AdvantagesViewProps) {
  const consultWaUrl = buildWhatsAppUrl(
    'Halo Minfo, saya ingin konsultasi tentang keunggulan dan alur publikasi di Publisinfo.'
  );

  return (
    <div className="space-y-10">
      <header className="pb-6 border-b border-stone-200 dark:border-white/10">
        <div className="text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] mb-2">
          Kenapa Memilih Publisinfo?
        </div>
        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141210] dark:text-[#F5F2EE] mb-3"
          style={{ textWrap: 'balance' }}
        >
          5 Kelebihan Utama{' '}
          <span className="bg-gradient-to-r from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent">
            Publikasi Bersama Publisinfo.
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#57524C] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
          Dari Anda, Untuk Jangkau Mereka — seluruh proses penulisan, penyuntingan, hingga jaminan
          tayang di 200+ portal media kami siapkan agar Anda cukup fokus pada pesan utama Anda.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 divide-y divide-stone-200 dark:divide-white/10 border-b border-stone-200 dark:border-white/10">
          {ADVANTAGES.map((adv) => (
            <div key={adv.number} className="py-5 first:pt-0">
              <div className="flex items-start gap-4">
                <div className="font-display font-bold text-2xl bg-gradient-to-br from-[#E33100] to-[#FF6219] dark:from-[#FF6219] dark:to-amber-400 bg-clip-text text-transparent shrink-0 tabular-nums w-9">
                  {adv.number}
                </div>
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
                    {adv.title}
                  </h2>
                  <p className="text-sm font-medium text-[#3F3A36] dark:text-[#E7E2DC] mb-1.5">
                    {adv.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
                    {adv.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-6">
          <EditorialImage
            src="./src/assets/images/media_press_studio_1797555771476.jpg"
            alt="Tim redaksi Publisinfo menyusun dan menyunting siaran pers gratis"
            fallbackTitle="Meja Redaksi Publisinfo"
            fallbackSubtitle="Penulisan & penyuntingan gratis dengan garansi tayang 100%"
            className="w-full aspect-[4/3] rounded-2xl border border-stone-200 dark:border-white/10"
          />

          <div className="pt-4 border-t border-stone-200 dark:border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#141210] dark:text-[#F5F2EE]">
              <Clock className="h-4 w-4 text-[#E33100] dark:text-[#FF7A2F]" aria-hidden="true" />
              <span>Ringkasan Estimasi Tayang</span>
            </div>

            <div className="space-y-3 divide-y divide-stone-200/80 dark:divide-white/10">
              {ESTIMASI_TAYANG.map((row) => (
                <div key={row.tier} className="pt-3 first:pt-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-bold text-[#141210] dark:text-[#F5F2EE]">
                      {row.tier}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(row.pageId)}
                      className="text-xs font-semibold text-[#E33100] dark:text-[#FF7A2F] hover:underline whitespace-nowrap"
                    >
                      Lihat Daftar
                    </button>
                  </div>
                  <div className="text-xs font-semibold text-[#E33100] dark:text-[#FF7A2F] tabular-nums mb-0.5">
                    {row.eta}
                  </div>
                  <div className="text-xs text-[#57524C] dark:text-[#A8A29E]">{row.highlight}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-stone-200 dark:border-white/10">
            <div className="flex items-center gap-2 text-sm font-bold text-[#141210] dark:text-[#F5F2EE] mb-2">
              <ShieldCheck
                className="h-5 w-5 text-[#E33100] dark:text-[#FF7A2F]"
                aria-hidden="true"
              />
              <span>Butuh saran pilihan media?</span>
            </div>
            <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed mb-4">
              Diskusikan kebutuhan tugas atau promosi Anda bersama tim Minfo sekarang.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all whitespace-nowrap shadow-sm shadow-orange-500/20"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Konsultasi Sekarang</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('platinum')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#E33100] dark:text-[#FF7A2F] border border-[#E33100]/40 dark:border-[#FF7A2F]/40 hover:bg-orange-50 dark:hover:bg-white/5 rounded-xl transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Lihat Platinum</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
