import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import bikesData from '../data/bikes.json';
import { Bike, BikeCategory } from '../types';
import { BikeCard } from '../components/BikeCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatINR } from '../utils/format';

const allBikes = bikesData as Bike[];
const BRANDS = Array.from(new Set(allBikes.map((b) => b.brand))).sort();
const CATEGORIES: BikeCategory[] = ['Sport', 'Street', 'Adventure', 'Cruiser', 'Retro'];
const CC_RANGES = [
  { id: 'all', label: 'Any displacement', min: 0, max: 2000 },
  { id: 'under-250', label: 'Under 250 cc', min: 0, max: 250 },
  { id: '250-500', label: '250 – 500 cc', min: 251, max: 500 },
  { id: 'above-500', label: 'Above 500 cc', min: 501, max: 2000 },
];
const MAX_CATALOG_PRICE = 1000000;

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'cc-desc' | 'rating-desc';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as BikeCategory | null;

  const [query, setQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<BikeCategory | 'All'>(
    initialCategory && CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [ccRange, setCcRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Brief simulated skeleton transition for crisp perceived loading feedback
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category') as BikeCategory | null;
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    } else if (!cat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: BikeCategory | 'All') => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedBrands([]);
    setSelectedCategory('All');
    setMaxPrice(MAX_CATALOG_PRICE);
    setCcRange('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedBrands.length > 0 ||
    selectedCategory !== 'All' ||
    maxPrice < MAX_CATALOG_PRICE ||
    ccRange !== 'all';

  const filteredBikes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ccDef = CC_RANGES.find((r) => r.id === ccRange) || CC_RANGES[0];

    const list = allBikes.filter((bike) => {
      if (selectedCategory !== 'All' && bike.category !== selectedCategory) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(bike.brand)) return false;
      if (bike.priceInr > maxPrice) return false;
      if (bike.specs.engineCc < ccDef.min || bike.specs.engineCc > ccDef.max) return false;
      if (q) {
        const haystack = `${bike.brand} ${bike.name} ${bike.category} ${bike.shortTagline} ${bike.specs.engineCc}cc`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.priceInr - b.priceInr;
        case 'price-desc':
          return b.priceInr - a.priceInr;
        case 'cc-desc':
          return b.specs.engineCc - a.specs.engineCc;
        case 'rating-desc':
          return b.rating - a.rating;
        case 'featured':
        default:
          return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
      }
    });
  }, [query, selectedBrands, selectedCategory, maxPrice, ccRange, sortBy]);

  const filterPanelContent = (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold text-[#101216] dark:text-white mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-1">
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between ${
                  active
                    ? 'bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] font-semibold'
                    : 'text-[#4B5563] dark:text-[#9CA3AF] hover:bg-[#F4F5F7] dark:hover:bg-[#191D24]'
                }`}
              >
                <span>{cat === 'All' ? 'All classes' : cat}</span>
                <span className="font-mono text-xs tabular-nums opacity-75">
                  {cat === 'All'
                    ? allBikes.length
                    : allBikes.filter((b) => b.category === cat).length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-semibold text-[#101216] dark:text-white mb-3">
          Brand
        </h3>
        <div className="space-y-2.5">
          {BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label key={brand} className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand)}
                  className="w-4 h-4 rounded accent-[#C8281E] dark:accent-[#F04438]"
                />
                <span className="text-[#374151] dark:text-[#D1D5DB] flex-1">{brand}</span>
                <span className="font-mono text-xs tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                  {allBikes.filter((b) => b.brand === brand).length}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Ceiling */}
      <div>
        <div className="flex items-baseline justify-between gap-2 mb-2.5">
          <h3 className="text-xs font-semibold text-[#101216] dark:text-white">
            Max price
          </h3>
          <span className="font-mono text-xs font-semibold tabular-nums text-[#C8281E] dark:text-[#F04438]">
            {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={150000}
          max={MAX_CATALOG_PRICE}
          step={25000}
          value={maxPrice}
          aria-label="Maximum motorcycle price in Indian Rupees"
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full range-accent cursor-pointer"
        />
        <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] mt-1">
          <span>₹1.5L</span>
          <span>₹10L</span>
        </div>
      </div>

      {/* Engine CC */}
      <div>
        <h3 className="text-xs font-semibold text-[#101216] dark:text-white mb-3">
          Engine capacity
        </h3>
        <div className="space-y-2">
          {CC_RANGES.map((range) => (
            <label key={range.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="radio"
                name="cc-range"
                checked={ccRange === range.id}
                onChange={() => setCcRange(range.id)}
                className="w-4 h-4 accent-[#C8281E] dark:accent-[#F04438]"
              />
              <span className="text-[#374151] dark:text-[#D1D5DB]">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full h-10 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-xs font-semibold text-[#101216] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors"
        >
          Reset all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop Motorcycles' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E4E7EC] dark:border-[#232730]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
            All motorcycles
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
            Showing{' '}
            <span className="font-mono font-semibold tabular-nums text-[#101216] dark:text-white">
              {filteredBikes.length}
            </span>{' '}
            of {allBikes.length} models · Ex-showroom India
          </p>
        </div>

        {/* Search + Sort + Mobile Filter Toggle */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand, model, cc..."
              aria-label="Search motorcycles"
              className="w-full h-10 pl-9 pr-3 rounded-md bg-white dark:bg-[#13161C] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort motorcycles"
            className="h-10 px-3 rounded-md bg-white dark:bg-[#13161C] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="cc-desc">Engine: Largest First</option>
            <option value="rating-desc">Rating: Highest</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden h-10 px-3.5 inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-sm font-medium text-[#101216] dark:text-white"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="pt-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-10">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block">{filterPanelContent}</aside>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="lg:hidden p-5 rounded-lg border border-[#E4E7EC] dark:border-[#232730] bg-[#F7F8FA] dark:bg-[#13161C]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-base font-semibold text-[#101216] dark:text-white">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1 text-[#6B7280]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelContent}
          </div>
        )}

        {/* Product Grid */}
        <div>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[#E4E7EC] dark:border-[#232730] overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-[#ECEEF1] dark:bg-[#191D26]" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-28 bg-[#E4E7EC] dark:bg-[#232730] rounded" />
                    <div className="h-5 w-40 bg-[#E4E7EC] dark:bg-[#232730] rounded" />
                    <div className="h-4 w-full bg-[#F0F2F5] dark:bg-[#1C2029] rounded" />
                    <div className="h-8 w-full bg-[#ECEEF1] dark:bg-[#191D26] rounded mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBikes.length === 0 ? (
            <div className="py-20 text-center border border-dashed border-[#D1D5DB] dark:border-[#2B303B] rounded-lg px-6">
              <h2 className="font-display text-xl font-semibold text-[#101216] dark:text-white">
                No motorcycles match these filters
              </h2>
              <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-md mx-auto">
                Try widening your maximum price, clearing selected brands, or searching with a
                broader keyword.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 h-10 px-5 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBikes.map((bike) => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
