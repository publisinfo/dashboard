import { useEffect, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  tierLabel: string;
  tierKey: 'regular' | 'platinum' | 'premium' | 'bundling';
  eta?: string;
  quantity: number;
  expressUnder60Min?: boolean;
  supportsExpressAddon?: boolean;
  expressAddonSelected?: boolean;
  customMediaList?: string[];
}

const CART_STORAGE_KEY = 'publisinfo_cart_v2';

export function usePublisinfoStore() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id
            ? {
                ...c,
                ...item,
                quantity: c.quantity + 1,
              }
            : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const setExpressAddon = (id: string, selected: boolean) => {
    setCart((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              expressAddonSelected: selected,
              eta: selected ? 'Ekspress < 60 menit' : '1 - 8 jam (Maks 24 jam)',
            }
          : c
      )
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const clearCart = () => setCart([]);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const buildCartWhatsAppMessage = (selectedPurpose?: string) => {
    if (cart.length === 0) {
      return 'Halo Minfo, saya tertarik dengan media di Publisinfo. Mohon konsultasi rekomendasinya.';
    }

    const mediaSummaryNames = cart
      .map((item) => {
        const baseName =
          item.customMediaList && item.customMediaList.length > 0
            ? `${item.name} (${item.customMediaList.join(', ')})`
            : item.name;
        return item.expressAddonSelected ? `${baseName} (+ Add-on Ekspress <60 Menit)` : baseName;
      })
      .join(', ');

    const lines: string[] = [
      `Halo Minfo, saya tertarik dengan media ${mediaSummaryNames}.`,
      '',
      'Rincian Keranjang Pesanan:',
    ];

    cart.forEach((item, index) => {
      const expressTag = item.expressAddonSelected
        ? ' [+ Add-on Ekspress < 60 Menit]'
        : item.expressUnder60Min && !item.supportsExpressAddon
        ? ' [Ekspress < 60 Menit]'
        : '';
      lines.push(`${index + 1}. ${item.name} (${item.tierLabel})${expressTag} x${item.quantity}`);
      if (item.customMediaList && item.customMediaList.length > 0) {
        lines.push(`   Pilihan Media: ${item.customMediaList.join(', ')}`);
      }
    });

    if (selectedPurpose?.trim()) {
      lines.push(`Keperluan: ${selectedPurpose.trim()}`);
    }

    lines.push('', 'Mohon informasi estimasi biaya dan langkah selanjutnya. Terima kasih.');
    return lines.join('\n');
  };

  return {
    cart,
    totalCount,
    addToCart,
    updateQuantity,
    setExpressAddon,
    removeFromCart,
    clearCart,
    buildCartWhatsAppMessage,
  };
}
