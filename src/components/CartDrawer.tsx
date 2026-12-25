import { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X, Zap } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/publisinfoData';
import { CartItem } from '../hooks/usePublisinfoStore';
import { MediaTierIcon } from './MediaTierIcon';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onSetExpressAddon: (id: string, selected: boolean) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  buildCartWhatsAppMessage: (selectedPurpose?: string) => string;
}

const PURPOSE_OPTIONS = [
  'Tugas Sekolah/Kuliah',
  'Personal Branding',
  'Promosi Bisnis',
  'Promosi Event',
  'Perusahaan',
  'Lainnya',
] as const;

export function CartDrawer({
  open,
  onClose,
  cart,
  onUpdateQuantity,
  onSetExpressAddon,
  onRemoveItem,
  onClearCart,
  buildCartWhatsAppMessage,
}: CartDrawerProps) {
  const [selectedPurpose, setSelectedPurpose] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const waMessage = buildCartWhatsAppMessage(selectedPurpose);
  const waCheckoutUrl = buildWhatsAppUrl(waMessage);
  const totalQuantity = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md liquid-glass-panel h-full flex flex-col shadow-2xl border-l border-white/85 dark:border-white/15 transition-colors">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-stone-300/45 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E33100] to-[#FF6219] text-white flex items-center justify-center shrink-0">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="cart-drawer-title"
                className="font-display text-base font-bold text-[#141210] dark:text-[#F5F2EE]"
              >
                Keranjang Publikasi
              </h2>
              <p className="text-[11px] text-[#57524C] dark:text-[#A8A29E] tabular-nums">
                {totalQuantity} media/paket dipilih
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="w-9 h-9 inline-flex items-center justify-center rounded-xl liquid-glass-pill text-[#141210] dark:text-[#F5F2EE] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="py-12 text-center px-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-500/30 text-[#E33100] dark:text-[#FF7A2F] flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-[#141210] dark:text-[#F5F2EE] mb-1.5">
                Keranjang Masih Kosong
              </h3>
              <p className="text-xs sm:text-sm text-[#57524C] dark:text-[#A8A29E] leading-relaxed">
                Pilih media dari menu <strong className="text-[#141210] dark:text-white">Daftar Media</strong> lalu tekan tombol{' '}
                <strong className="text-[#141210] dark:text-white">+</strong> untuk menambahkan ke keranjang.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-2.5">
                {cart.map((item) => {
                  const isExpressActive =
                    item.expressAddonSelected ||
                    (item.expressUnder60Min && !item.supportsExpressAddon);

                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl p-3.5 transition-colors ${
                        isExpressActive ? 'liquid-glass-express' : 'liquid-glass-surface'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <MediaTierIcon tier={item.tierKey} className="w-8 h-8 mt-0.5" />
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#57524C] dark:text-[#A8A29E]">
                              {item.tierLabel}
                              {isExpressActive && (
                                <span className="text-sky-700 dark:text-sky-300 font-bold">
                                  {' '}
                                  · Ekspress &lt; 60m
                                </span>
                              )}
                            </div>
                            <h3 className="font-display text-sm font-bold text-[#141210] dark:text-[#F5F2EE] break-words">
                              {item.name}
                            </h3>
                            {item.eta && (
                              <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] mt-0.5">
                                Estimasi: {item.eta}
                              </div>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Hapus ${item.name} dari keranjang`}
                          className="p-1.5 text-[#78716C] dark:text-[#A8A29E] hover:text-red-600 dark:hover:text-red-400 rounded-md transition-colors shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {item.supportsExpressAddon && (
                        <label className="mt-2.5 flex items-center gap-2 cursor-pointer select-none rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-500/40 px-3 py-2 text-xs font-semibold text-sky-900 dark:text-sky-200">
                          <input
                            type="checkbox"
                            checked={Boolean(item.expressAddonSelected)}
                            onChange={(e) => onSetExpressAddon(item.id, e.target.checked)}
                            className="h-4 w-4 rounded border-sky-400 text-sky-600 focus:ring-sky-500 accent-sky-600 shrink-0"
                          />
                          <Zap className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                          <span>Tambah Add-on Ekspress (Terbit &lt; 60 menit)</span>
                        </label>
                      )}

                      {item.customMediaList && item.customMediaList.length > 0 && (
                        <div className="text-[11px] text-[#57524C] dark:text-[#A8A29E] bg-stone-50 dark:bg-white/[0.04] border border-stone-200/70 dark:border-white/10 rounded-lg p-2.5 mt-2.5 leading-relaxed">
                          <strong className="text-[#141210] dark:text-[#F5F2EE]">
                            {item.customMediaList.length} Media Pilihan:
                          </strong>{' '}
                          {item.customMediaList.join(', ')}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3 pt-2.5 mt-2.5 border-t border-stone-200/70 dark:border-white/10">
                        <span className="text-[11px] font-medium text-[#57524C] dark:text-[#A8A29E]">
                          Jumlah Pesanan
                        </span>

                        <div className="inline-flex items-center gap-1 bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/15 rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#141210] dark:text-[#F5F2EE] hover:bg-orange-100 dark:hover:bg-white/10"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-bold tabular-nums text-[#141210] dark:text-[#F5F2EE]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Tambah jumlah ${item.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#141210] dark:text-[#F5F2EE] hover:bg-orange-100 dark:hover:bg-white/10"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  Kosongkan Keranjang
                </button>
              </div>

              <div className="border-t border-stone-200 dark:border-white/10 pt-4 space-y-3">
                <div>
                  <div className="text-xs font-bold text-[#141210] dark:text-[#F5F2EE] mb-2">
                    Keperluan Publikasi (Pilih salah satu)
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Keperluan publikasi"
                    className="grid grid-cols-2 gap-2"
                  >
                    {PURPOSE_OPTIONS.map((option) => {
                      const isSelected = selectedPurpose === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() =>
                            setSelectedPurpose((prev) => (prev === option ? '' : option))
                          }
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#E33100]/95 to-[#FF6219]/95 text-white border border-white/25'
                              : 'liquid-glass-pill text-[#141210] dark:text-[#E7E2DC] hover:border-[#E33100] dark:hover:border-[#FF7A2F]'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-white border-white text-[#E33100]'
                                : 'bg-white/70 dark:bg-white/10 border-stone-300 dark:border-white/25'
                            }`}
                            aria-hidden="true"
                          >
                            {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <span className="leading-tight">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-300/45 dark:border-white/10">
                  <div className="text-[11px] font-semibold text-[#E33100] dark:text-[#FF7A2F] mb-1">
                    Pratinjau Pesan WhatsApp ke Admin ({WHATSAPP_DISPLAY}):
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-[11px] text-[#3F3A36] dark:text-[#D6D0C9] leading-relaxed max-h-32 overflow-y-auto">
                    {waMessage}
                  </pre>
                </div>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-stone-300/45 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-medium text-[#57524C] dark:text-[#A8A29E]">
                Total Item Dipilih
              </span>
              <span className="font-display text-base font-bold text-[#141210] dark:text-[#F5F2EE] tabular-nums">
                {totalQuantity} Pilihan
              </span>
            </div>
            <a
              href={waCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#E33100] to-[#FF6219] hover:from-[#CC2C00] hover:to-[#E33100] rounded-xl transition-all duration-200 whitespace-nowrap shadow-md shadow-orange-500/20"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Checkout via WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
