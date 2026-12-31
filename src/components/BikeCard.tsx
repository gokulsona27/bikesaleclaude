import { Link } from 'react-router-dom';
import { ArrowLeftRight, Heart, Plus, Check } from 'lucide-react';
import { Bike } from '../types';
import { BikeVisual } from './BikeVisual';
import { formatINR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';

interface BikeCardProps {
  bike: Bike;
}

export function BikeCard({ bike }: BikeCardProps) {
  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const { isSelected, toggleBike } = useCompare();
  const { showToast } = useToast();

  const saved = hasItem(bike.id);
  const comparing = isSelected(bike.id);

  const handleAddToCart = () => {
    addItem(bike.id, bike.colors[0].name, 1);
    showToast(`${bike.brand} ${bike.name} added to cart.`, 'success');
  };

  const handleToggleWishlist = () => {
    const added = toggleItem(bike.id);
    showToast(
      added ? `${bike.brand} ${bike.name} saved to wishlist.` : `Removed from wishlist.`,
      'default'
    );
  };

  const handleToggleCompare = () => {
    const res = toggleBike(bike.id);
    showToast(res.message, res.ok ? 'default' : 'error');
  };

  return (
    <article className="group flex flex-col bg-white dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730] rounded-lg overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5">
      {/* Visual Area (strict 4:3 aspect ratio for grid uniformity) */}
      <Link
        to={`/bike/${bike.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEEF1] dark:bg-[#171B22] block"
        aria-label={`View details for ${bike.brand} ${bike.name}`}
      >
        <BikeVisual bike={bike} />
      </Link>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
          <div className="flex items-center gap-1.5 truncate">
            <span className="font-medium text-[#374151] dark:text-[#D1D5DB]">{bike.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{bike.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{bike.specs.engineCc} cc</span>
          </div>
          {bike.isNew && (
            <span className="text-[11px] font-semibold text-[#C8281E] dark:text-[#F04438] shrink-0">
              New
            </span>
          )}
        </div>

        <Link
          to={`/bike/${bike.slug}`}
          className="font-display text-lg font-semibold text-[#101216] dark:text-white hover:text-[#C8281E] dark:hover:text-[#F04438] transition-colors leading-snug"
        >
          {bike.name}
        </Link>

        <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF] line-clamp-2 leading-relaxed">
          {bike.shortTagline}
        </p>

        {/* Quiet technical specs line */}
        <div className="mt-3 pt-3 border-t border-[#F0F2F5] dark:border-[#1E222B] flex items-center gap-2 text-xs font-mono tabular-nums text-[#4B5563] dark:text-[#9CA3AF]">
          <span>{bike.specs.powerBhp} bhp</span>
          <span aria-hidden="true">/</span>
          <span>{bike.specs.mileageKmpl} kmpl</span>
          <span aria-hidden="true">/</span>
          <span>{bike.specs.kerbWeightKg} kg</span>
        </div>

        {/* Price + Action Baseline */}
        <div className="mt-auto pt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">Ex-showroom</p>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-base font-semibold tabular-nums text-[#101216] dark:text-white">
                {formatINR(bike.priceInr)}
              </span>
              {bike.originalPriceInr && (
                <span className="font-mono text-xs tabular-nums text-[#6B7280] line-through">
                  {formatINR(bike.originalPriceInr)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleToggleCompare}
              aria-label={comparing ? `Remove ${bike.name} from compare` : `Compare ${bike.name}`}
              aria-pressed={comparing}
              title={comparing ? 'In comparison' : 'Add to compare'}
              className={`w-9 h-9 inline-flex items-center justify-center rounded-md border transition-colors ${
                comparing
                  ? 'border-[#C8281E] dark:border-[#F04438] text-[#C8281E] dark:text-[#F04438] bg-[#FEF2F2] dark:bg-[#2A1515]'
                  : 'border-[#E4E7EC] dark:border-[#2B303B] text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#101216] dark:hover:text-white hover:border-[#9CA3AF]'
              }`}
            >
              {comparing ? <Check className="w-4 h-4" /> : <ArrowLeftRight className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={saved ? `Remove ${bike.name} from wishlist` : `Save ${bike.name} to wishlist`}
              aria-pressed={saved}
              title={saved ? 'Saved in wishlist' : 'Save to wishlist'}
              className={`w-9 h-9 inline-flex items-center justify-center rounded-md border transition-colors ${
                saved
                  ? 'border-[#C8281E] dark:border-[#F04438] text-[#C8281E] dark:text-[#F04438] bg-[#FEF2F2] dark:bg-[#2A1515]'
                  : 'border-[#E4E7EC] dark:border-[#2B303B] text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#101216] dark:hover:text-white hover:border-[#9CA3AF]'
              }`}
            >
              <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${bike.brand} ${bike.name} to cart`}
              className="h-9 px-3 inline-flex items-center gap-1 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] hover:bg-[#C8281E] dark:hover:bg-[#F04438] dark:hover:text-[#0B0D10] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
