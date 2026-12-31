import { Link, useLocation } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import bikesData from '../data/bikes.json';
import { Bike } from '../types';
import { useCompare } from '../context/CompareContext';

const bikes = bikesData as Bike[];

export function CompareDrawer() {
  const { ids, maxItems, removeBike, clearCompare } = useCompare();
  const location = useLocation();

  if (ids.length === 0 || location.pathname === '/compare') {
    return null;
  }

  const selected = ids
    .map((id) => bikes.find((b) => b.id === id))
    .filter((b): b is Bike => Boolean(b));

  return (
    <div
      role="region"
      aria-label="Comparison bar"
      className="fixed bottom-0 inset-x-0 z-30 bg-[#101216] dark:bg-[#191D26] text-white border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-x-auto min-w-0">
          <span className="text-xs font-mono tabular-nums text-white/70 whitespace-nowrap shrink-0">
            Compare {selected.length}/{maxItems}
          </span>
          <div className="flex items-center gap-2 min-w-0">
            {selected.map((bike) => (
              <span
                key={bike.id}
                className="inline-flex items-center gap-1.5 text-xs bg-white/10 px-2.5 py-1 rounded whitespace-nowrap shrink-0"
              >
                <span>{bike.name}</span>
                <button
                  type="button"
                  onClick={() => removeBike(bike.id)}
                  aria-label={`Remove ${bike.name} from comparison`}
                  className="hover:text-[#F04438] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="hidden sm:inline-block text-xs text-white/70 hover:text-white transition-colors whitespace-nowrap"
          >
            Clear
          </button>
          <Link
            to="/compare"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded bg-[#F04438] hover:bg-[#FF5B50] text-[#0B0D10] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Compare now
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
