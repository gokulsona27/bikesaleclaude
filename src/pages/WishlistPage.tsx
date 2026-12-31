import { Link } from 'react-router-dom';
import { ArrowRight, Trash2 } from 'lucide-react';
import bikesData from '../data/bikes.json';
import { Bike } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BikeCard } from '../components/BikeCard';

const allBikes = bikesData as Bike[];

export function WishlistPage() {
  const { ids, clearWishlist } = useWishlist();
  const { showToast } = useToast();

  const savedBikes = ids
    .map((id) => allBikes.find((b) => b.id === id))
    .filter((b): b is Bike => Boolean(b));

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4E7EC] dark:border-[#232730]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
            Saved wishlist
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
            {savedBikes.length}{' '}
            {savedBikes.length === 1 ? 'motorcycle saved' : 'motorcycles saved'} in this browser.
          </p>
        </div>
        {savedBikes.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearWishlist();
              showToast('Wishlist cleared.');
            }}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-xs font-medium text-[#374151] dark:text-[#D1D5DB] hover:border-[#C8281E] hover:text-[#C8281E] transition-colors self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear wishlist
          </button>
        )}
      </div>

      {savedBikes.length === 0 ? (
        <div className="mt-10 py-20 text-center border border-dashed border-[#D1D5DB] dark:border-[#2B303B] rounded-lg px-6">
          <h2 className="font-display text-xl font-semibold text-[#101216] dark:text-white">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-md mx-auto">
            Tap the heart icon on any motorcycle to bookmark it here for easy comparison later.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
          >
            Explore motorcycles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      )}
    </div>
  );
}
