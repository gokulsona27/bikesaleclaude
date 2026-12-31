import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import bikesData from '../data/bikes.json';
import { Bike, BikeCategory } from '../types';
import { CATEGORY_IMAGES, HERO_IMAGE } from '../data/assets';
import { CATEGORY_SUMMARIES, STORE_OFFERS, TESTIMONIALS } from '../data/storeContent';
import { BikeCard } from '../components/BikeCard';
import { useToast } from '../context/ToastContext';

const bikes = bikesData as Bike[];
const CATEGORIES: BikeCategory[] = ['Sport', 'Street', 'Adventure', 'Cruiser', 'Retro'];

export function HomePage() {
  const featuredBikes = bikes.filter((b) => b.featured);
  const { showToast } = useToast();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      showToast(`Promo code ${code} copied.`, 'success');
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      showToast(`Use code ${code} at checkout.`, 'default');
    }
  };

  return (
    <div className="animate-fade-rise">
      {/* Hero Section */}
      <section className="relative w-full min-h-[540px] lg:min-h-[600px] flex items-end overflow-hidden bg-[#0E1116]">
        <img
          src={HERO_IMAGE}
          alt="Matte charcoal naked motorcycle inside a minimalist concrete showroom"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#F3F4F6]/85 mb-3">
              2026 Showroom Collection · Transparent INR Pricing
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.06] tracking-tight text-white">
              Motorcycles engineered for every Indian road.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#E5E7EB] leading-relaxed max-w-xl">
              Explore 14 curated motorcycles across five classes. Compare specifications side by
              side, calculate realistic on-road costs, and book a complimentary showroom test ride.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-[#C8281E] hover:bg-[#A82018] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Explore motorcycles
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Compare models
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Spec Strip Below Hero */}
      <section className="border-b border-[#E4E7EC] dark:border-[#232730] bg-[#F7F8FA] dark:bg-[#0E1116]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-[#101216] dark:text-white">
              14 Models
            </p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              160 cc commuters to 900 cc twins
            </p>
          </div>
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-[#101216] dark:text-white">
              ₹1.38L – ₹9.85L
            </p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              Ex-showroom INR with on-road estimator
            </p>
          </div>
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-[#101216] dark:text-white">
              4 Experience Hubs
            </p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              Bengaluru · Mumbai · Pune · Delhi NCR
            </p>
          </div>
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-[#101216] dark:text-white">
              3 to 5 Years
            </p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              Standard factory warranty coverage
            </p>
          </div>
        </div>
      </section>

      {/* Featured Motorcycles */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438] mb-1.5">
              Featured lineup
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
              Flagship machines
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101216] dark:text-white hover:text-[#C8281E] dark:hover:text-[#F04438] transition-colors whitespace-nowrap"
          >
            View all 14 bikes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featuredBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-[#E4E7EC] dark:border-[#232730] bg-[#F7F8FA] dark:bg-[#0E1116]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mb-10">
            <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438] mb-1.5">
              Riding styles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
              Browse by category
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CATEGORIES.map((category) => {
              const count = bikes.filter((b) => b.category === category).length;
              return (
                <Link
                  key={category}
                  to={`/shop?category=${encodeURIComponent(category)}`}
                  className="group flex flex-col bg-white dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#D3D7DC] dark:bg-[#1B1F27]">
                    <img
                      src={CATEGORY_IMAGES[category]}
                      alt={`${category} motorcycles category`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#101216] dark:text-white group-hover:text-[#C8281E] dark:group-hover:text-[#F04438] transition-colors">
                        {category}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                        {count}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                      {CATEGORY_SUMMARIES[category]}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Offers */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-10">
          <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438] mb-1.5">
            Direct booking benefits
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
            Current offers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORE_OFFERS.map((offer) => {
            const isCopied = copiedCode === offer.code;
            return (
              <div
                key={offer.id}
                className="flex flex-col justify-between p-6 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730]"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#101216] dark:text-white">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                    {offer.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    {offer.condition}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E4E7EC] dark:border-[#232730] flex items-center justify-between gap-3">
                  <code className="font-mono text-sm font-semibold text-[#C8281E] dark:text-[#F04438]">
                    {offer.code}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(offer.code)}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[#D1D5DB] dark:border-[#2F3542] text-xs font-medium text-[#101216] dark:text-white hover:bg-white dark:hover:bg-[#1C2029] transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy code
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-[#E4E7EC] dark:border-[#232730] bg-[#F7F8FA] dark:bg-[#0E1116]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mb-10">
            <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438] mb-1.5">
              Owner stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
              What riders say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between p-6 rounded-lg bg-white dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730]"
              >
                <p className="text-sm text-[#1F2937] dark:text-[#E5E7EB] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="mt-6 pt-4 border-t border-[#F0F2F5] dark:border-[#1E222B]">
                  <p className="text-sm font-semibold text-[#101216] dark:text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    {item.city} · {item.bikeOwned}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
