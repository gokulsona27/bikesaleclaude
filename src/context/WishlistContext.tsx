import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import bikesData from '../data/bikes.json';
import { Bike } from '../types';

const WISHLIST_KEY = 'bikesale_wishlist';
const validIds = new Set((bikesData as Bike[]).map((b) => b.id));

interface WishlistContextValue {
  ids: string[];
  count: number;
  hasItem: (bikeId: string) => boolean;
  toggleItem: (bikeId: string) => boolean;
  removeItem: (bikeId: string) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

function loadWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(loadWishlist);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  }, [ids]);

  const hasItem = (bikeId: string) => ids.includes(bikeId);

  const toggleItem = (bikeId: string): boolean => {
    let added = false;
    setIds((prev) => {
      if (prev.includes(bikeId)) {
        added = false;
        return prev.filter((id) => id !== bikeId);
      }
      added = true;
      return [...prev, bikeId];
    });
    return added;
  };

  const removeItem = (bikeId: string) => {
    setIds((prev) => prev.filter((id) => id !== bikeId));
  };

  const clearWishlist = () => setIds([]);

  return (
    <WishlistContext.Provider
      value={{ ids, count: ids.length, hasItem, toggleItem, removeItem, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
