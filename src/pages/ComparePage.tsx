import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import bikesData from '../data/bikes.json';
import { Bike } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BikeVisual } from '../components/BikeVisual';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/format';

const allBikes = bikesData as Bike[];

interface SpecRowDef {
  label: string;
  getValue: (bike: Bike) => string;
}

const COMPARE_ROWS: SpecRowDef[] = [
  { label: 'Class', getValue: (b) => b.category },
  { label: 'Ex-Showroom Price', getValue: (b) => formatINR(b.priceInr) },
  { label: 'Displacement', getValue: (b) => `${b.specs.engineCc} cc` },
  { label: 'Engine Type', getValue: (b) => b.specs.engineType },
  { label: 'Max Power', getValue: (b) => b.specs.maxPower },
  { label: 'Max Torque', getValue: (b) => b.specs.maxTorque },
  { label: '0–100 km/h', getValue: (b) => `${b.specs.zeroToHundredSec} sec` },
  { label: 'Top Speed', getValue: (b) => `${b.specs.topSpeedKmph} km/h` },
  { label: 'Mileage', getValue: (b) => `${b.specs.mileageKmpl} kmpl` },
  { label: 'Gearbox', getValue: (b) => b.specs.gearbox },
  { label: 'Cooling', getValue: (b) => b.specs.cooling },
  { label: 'Kerb Weight', getValue: (b) => `${b.specs.kerbWeightKg} kg` },
  { label: 'Seat Height', getValue: (b) => `${b.specs.seatHeightMm} mm` },
  { label: 'Ground Clearance', getValue: (b) => `${b.specs.groundClearanceMm} mm` },
  { label: 'Fuel Tank', getValue: (b) => `${b.specs.fuelCapacityL} L` },
  { label: 'ABS', getValue: (b) => b.specs.abs },
  { label: 'Wheels', getValue: (b) => b.specs.wheelType },
  { label: 'Instrument Cluster', getValue: (b) => b.specs.instrumentCluster },
  { label: 'Warranty', getValue: (b) => b.specs.warranty },
];

export function ComparePage() {
  const { ids, maxItems, addBike, removeBike, clearCompare } = useCompare();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [highlightDiff, setHighlightDiff] = useState(false);

  const selectedBikes = ids
    .map((id) => allBikes.find((b) => b.id === id))
    .filter((b): b is Bike => Boolean(b));

  const availableToAdd = allBikes.filter((b) => !ids.includes(b.id));

  const handleAddSelect = (bikeId: string) => {
    if (!bikeId) return;
    const res = addBike(bikeId);
    showToast(res.message, res.ok ? 'default' : 'error');
  };

  const handlePreloadSample = () => {
    ['kestrel-apex-600', 'tarmac-torque-750', 'vayun-monsoon-650'].forEach((id) => addBike(id));
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Compare Motorcycles' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4E7EC] dark:border-[#232730]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
            Compare side by side
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
            Line up to {maxItems} motorcycles to compare power, weight, seat height, and INR pricing.
          </p>
        </div>

        {selectedBikes.length > 0 && (
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-[#374151] dark:text-[#D1D5DB] cursor-pointer">
              <input
                type="checkbox"
                checked={highlightDiff}
                onChange={(e) => setHighlightDiff(e.target.checked)}
                className="w-4 h-4 accent-[#C8281E] dark:accent-[#F04438]"
              />
              Highlight differences
            </label>
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-xs font-medium text-[#374151] dark:text-[#D1D5DB] hover:border-[#C8281E] hover:text-[#C8281E] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear all
            </button>
          </div>
        )}
      </div>

      {selectedBikes.length === 0 ? (
        <div className="mt-10 py-16 text-center border border-dashed border-[#D1D5DB] dark:border-[#2B303B] rounded-lg px-6">
          <h2 className="font-display text-xl font-semibold text-[#101216] dark:text-white">
            No motorcycles selected yet
          </h2>
          <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-md mx-auto">
            Pick up to three motorcycles from the selector below, or load a flagship trio to test
            the comparison table.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <select
              defaultValue=""
              onChange={(e) => handleAddSelect(e.target.value)}
              aria-label="Choose a motorcycle to compare"
              className="h-10 px-3 rounded-md bg-white dark:bg-[#13161C] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
            >
              <option value="" disabled>
                Add a motorcycle...
              </option>
              {availableToAdd.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.brand} {b.name} — {formatINR(b.priceInr)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handlePreloadSample}
              className="h-10 px-5 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
            >
              Compare flagship trio
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr>
                <th className="w-[200px] align-bottom text-left pb-6 pr-4 text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] border-b border-[#E4E7EC] dark:border-[#232730]">
                  Specification
                </th>
                {Array.from({ length: maxItems }).map((_, slotIdx) => {
                  const bike = selectedBikes[slotIdx];
                  if (!bike) {
                    return (
                      <th
                        key={`empty-${slotIdx}`}
                        className="w-[280px] align-middle pb-6 px-3 border-b border-[#E4E7EC] dark:border-[#232730]"
                      >
                        <div className="h-full min-h-[210px] rounded-lg border border-dashed border-[#D1D5DB] dark:border-[#2B303B] p-4 flex flex-col items-center justify-center gap-3 text-center">
                          <Plus className="w-5 h-5 text-[#6B7280]" />
                          <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                            Add bike to slot {slotIdx + 1}
                          </p>
                          <select
                            defaultValue=""
                            onChange={(e) => handleAddSelect(e.target.value)}
                            aria-label={`Select bike for comparison slot ${slotIdx + 1}`}
                            className="w-full h-9 px-2.5 rounded-md bg-white dark:bg-[#13161C] border border-[#D1D5DB] dark:border-[#2B303B] text-xs text-[#101216] dark:text-white"
                          >
                            <option value="" disabled>
                              Choose model...
                            </option>
                            {availableToAdd.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.brand} {b.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </th>
                    );
                  }
                  return (
                    <th
                      key={bike.id}
                      className="w-[280px] align-top text-left pb-6 px-3 border-b border-[#E4E7EC] dark:border-[#232730]"
                    >
                      <div className="relative rounded-lg border border-[#E4E7EC] dark:border-[#232730] bg-white dark:bg-[#13161C] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => removeBike(bike.id)}
                          aria-label={`Remove ${bike.brand} ${bike.name} from comparison`}
                          className="absolute top-2 right-2 z-10 w-8 h-8 inline-flex items-center justify-center rounded-full bg-white/90 dark:bg-[#0B0D10]/90 text-[#374151] dark:text-[#D1D5DB] hover:text-[#C8281E] transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <Link to={`/bike/${bike.slug}`} className="block aspect-[4/3] overflow-hidden">
                          <BikeVisual bike={bike} />
                        </Link>
                        <div className="p-4 font-normal">
                          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{bike.brand}</p>
                          <Link
                            to={`/bike/${bike.slug}`}
                            className="font-display text-lg font-semibold text-[#101216] dark:text-white hover:text-[#C8281E] dark:hover:text-[#F04438] transition-colors"
                          >
                            {bike.name}
                          </Link>
                          <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#C8281E] dark:text-[#F04438]">
                            {formatINR(bike.priceInr)}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              addItem(bike.id, bike.colors[0].name, 1);
                              showToast(`${bike.brand} ${bike.name} added to cart.`, 'success');
                            }}
                            className="mt-3 w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] text-xs font-semibold hover:opacity-90 transition-opacity"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Add to cart
                          </button>
                        </div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E7EC] dark:divide-[#232730]">
              {COMPARE_ROWS.map((row) => {
                const values = selectedBikes.map(row.getValue);
                const hasDiff = selectedBikes.length > 1 && new Set(values).size > 1;
                const rowHighlight = highlightDiff && hasDiff;
                return (
                  <tr
                    key={row.label}
                    className={
                      rowHighlight
                        ? 'bg-[#FEF2F2]/70 dark:bg-[#2A1515]/50'
                        : 'hover:bg-[#F7F8FA] dark:hover:bg-[#13161C]/60'
                    }
                  >
                    <th className="py-3.5 pr-4 text-left text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                      {row.label}
                    </th>
                    {Array.from({ length: maxItems }).map((_, slotIdx) => {
                      const bike = selectedBikes[slotIdx];
                      return (
                        <td
                          key={`${row.label}-${slotIdx}`}
                          className="py-3.5 px-3 text-sm font-mono tabular-nums text-[#101216] dark:text-white"
                        >
                          {bike ? row.getValue(bike) : '—'}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
