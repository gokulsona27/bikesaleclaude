import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import bikesData from '../data/bikes.json';
import { Bike } from '../types';

const COMPARE_KEY = 'bikesale_compare';
const MAX_COMPARE = 3;
const validIds = new Set((bikesData as Bike[]).map((b) => b.id));

interface CompareContextValue {
  ids: string[];
  maxItems: number;
  isSelected: (bikeId: string) => boolean;
  toggleBike: (bikeId: string) => { ok: boolean; added: boolean; message: string };
  addBike: (bikeId: string) => { ok: boolean; message: string };
  removeBike: (bikeId: string) => void;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

function loadCompare(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPARE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === 'string' && validIds.has(id))
      .slice(0, MAX_COMPARE);
  } catch {
    return [];
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(loadCompare);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  }, [ids]);

  const isSelected = (bikeId: string) => ids.includes(bikeId);

  const addBike = (bikeId: string) => {
    if (ids.includes(bikeId)) return { ok: true, message: 'Already in comparison.' };
    if (ids.length >= MAX_COMPARE) {
      return { ok: false, message: `You can compare up to ${MAX_COMPARE} motorcycles at once.` };
    }
    setIds((prev) => [...prev, bikeId]);
    return { ok: true, message: 'Added to comparison.' };
  };

  const removeBike = (bikeId: string) => {
    setIds((prev) => prev.filter((id) => id !== bikeId));
  };

  const toggleBike = (bikeId: string) => {
    if (ids.includes(bikeId)) {
      removeBike(bikeId);
      return { ok: true, added: false, message: 'Removed from comparison.' };
    }
    if (ids.length >= MAX_COMPARE) {
      return {
        ok: false,
        added: false,
        message: `Compare list is full (${MAX_COMPARE} max). Remove one first.`,
      };
    }
    setIds((prev) => [...prev, bikeId]);
    return { ok: true, added: true, message: 'Added to comparison.' };
  };

  const clearCompare = () => setIds([]);

  return (
    <CompareContext.Provider
      value={{
        ids,
        maxItems: MAX_COMPARE,
        isSelected,
        toggleBike,
        addBike,
        removeBike,
        clearCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
