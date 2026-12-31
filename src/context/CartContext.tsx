import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import bikesData from '../data/bikes.json';
import { Bike, CartItem } from '../types';
import { calculatePricing, PROMO_CODES } from '../utils/format';

const CART_KEY = 'bikesale_cart';
const PROMO_KEY = 'bikesale_promo';
const bikes = bikesData as Bike[];

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  promoCode: string;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  addItem: (bikeId: string, colorName?: string, quantity?: number) => void;
  updateQuantity: (bikeId: string, colorName: string, quantity: number) => void;
  removeItem: (bikeId: string, colorName: string) => void;
  clearCart: () => void;
  getBike: (bikeId: string) => Bike | undefined;
  exShowroomSubtotal: number;
  getPricingSummary: (options?: {
    includeOnRoad?: boolean;
    deliveryMethod?: 'showroom' | 'doorstep';
  }) => ReturnType<typeof calculatePricing>;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.bikeId === 'string' &&
        typeof item?.colorName === 'string' &&
        typeof item?.quantity === 'number' &&
        item.quantity > 0 &&
        bikes.some((b) => b.id === item.bikeId)
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [promoCode, setPromoCode] = useState<string>(() => {
    try {
      return window.localStorage.getItem(PROMO_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (promoCode) {
        window.localStorage.setItem(PROMO_KEY, promoCode);
      } else {
        window.localStorage.removeItem(PROMO_KEY);
      }
    } catch {
      // ignore
    }
  }, [promoCode]);

  const getBike = (bikeId: string) => bikes.find((b) => b.id === bikeId);

  const addItem = (bikeId: string, colorName?: string, quantity = 1) => {
    const bike = getBike(bikeId);
    if (!bike) return;
    const chosenColor = colorName || bike.colors[0].name;

    setItems((prev) => {
      const idx = prev.findIndex((i) => i.bikeId === bikeId && i.colorName === chosenColor);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(5, next[idx].quantity + quantity) };
        return next;
      }
      return [...prev, { bikeId, colorName: chosenColor, quantity: Math.min(5, quantity) }];
    });
  };

  const updateQuantity = (bikeId: string, colorName: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(bikeId, colorName);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.bikeId === bikeId && i.colorName === colorName
          ? { ...i, quantity: Math.min(5, quantity) }
          : i
      )
    );
  };

  const removeItem = (bikeId: string, colorName: string) => {
    setItems((prev) => prev.filter((i) => !(i.bikeId === bikeId && i.colorName === colorName)));
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode('');
  };

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const exShowroomSubtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const bike = bikes.find((b) => b.id === item.bikeId);
        return sum + (bike ? bike.priceInr * item.quantity : 0);
      }, 0),
    [items]
  );

  const applyPromoCode = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    const def = PROMO_CODES.find((p) => p.code === normalized);
    if (!def) {
      return { ok: false, message: `Code "${normalized}" is not recognized.` };
    }
    if (exShowroomSubtotal < def.minOrderInr) {
      return {
        ok: false,
        message: `Requires a minimum cart value of ₹${def.minOrderInr.toLocaleString('en-IN')}.`,
      };
    }
    setPromoCode(normalized);
    return { ok: true, message: `${normalized} applied to your order.` };
  };

  const removePromoCode = () => setPromoCode('');

  const getPricingSummary = (options?: {
    includeOnRoad?: boolean;
    deliveryMethod?: 'showroom' | 'doorstep';
  }) => calculatePricing(exShowroomSubtotal, { promoCode, ...options });

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        promoCode,
        applyPromoCode,
        removePromoCode,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        getBike,
        exShowroomSubtotal,
        getPricingSummary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
