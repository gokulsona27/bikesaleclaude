import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeftRight,
  Calendar,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import bikesData from '../data/bikes.json';
import { Bike } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BikeVisual } from '../components/BikeVisual';
import { BikeCard } from '../components/BikeCard';
import { TestRideModal } from '../components/TestRideModal';
import { estimateEmi, formatINR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';

const allBikes = bikesData as Bike[];

interface GallerySlide {
  id: string;
  label: string;
  preferPhoto: boolean;
  variant: 'studio' | 'blueprint' | 'dimensions';
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const bike = allBikes.find((b) => b.slug === slug);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [testRideOpen, setTestRideOpen] = useState(false);

  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const { isSelected, toggleBike } = useCompare();
  const { showToast } = useToast();

  const slides: GallerySlide[] = useMemo(() => {
    if (!bike) return [];
    const base: GallerySlide[] = [];
    if (bike.studioPhotoKey) {
      base.push({
        id: 'photo',
        label: 'Studio photo',
        preferPhoto: true,
        variant: 'studio',
      });
    }
    base.push(
      {
        id: 'profile',
        label: 'Color profile',
        preferPhoto: false,
        variant: 'studio',
      },
      {
        id: 'dimensions',
        label: 'Ergonomics',
        preferPhoto: false,
        variant: 'dimensions',
      },
      {
        id: 'blueprint',
        label: 'Blueprint',
        preferPhoto: false,
        variant: 'blueprint',
      }
    );
    return base;
  }, [bike]);

  if (!bike) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#101216] dark:text-white">
          Motorcycle not found
        </h1>
        <p className="mt-3 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
          This model may have been discontinued or the link may be incorrect.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center h-11 px-6 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] text-sm font-semibold"
        >
          Browse all motorcycles
        </Link>
      </div>
    );
  }

  const chosenColor = bike.colors[selectedColorIdx] || bike.colors[0];
  const activeSlide = slides[activeSlideIdx] || slides[0];
  const saved = hasItem(bike.id);
  const comparing = isSelected(bike.id);

  const relatedBikes = allBikes
    .filter((b) => b.id !== bike.id && (b.category === bike.category || b.brand === bike.brand))
    .slice(0, 3);

  const handleSelectColor = (idx: number) => {
    setSelectedColorIdx(idx);
    // Switch to the live colorway profile slide so users immediately see the selected finish
    const profileIdx = slides.findIndex((s) => s.id === 'profile');
    if (profileIdx >= 0 && activeSlide.id === 'photo') {
      setActiveSlideIdx(profileIdx);
    }
  };

  const handleAddToCart = () => {
    addItem(bike.id, chosenColor.name, 1);
    showToast(`${bike.brand} ${bike.name} (${chosenColor.name}) added to cart.`, 'success');
  };

  const handleToggleWishlist = () => {
    const added = toggleItem(bike.id);
    showToast(added ? 'Saved to your wishlist.' : 'Removed from wishlist.');
  };

  const handleToggleCompare = () => {
    const res = toggleBike(bike.id);
    showToast(res.message, res.ok ? 'default' : 'error');
  };

  const specGroups = [
    {
      title: 'Engine & Performance',
      rows: [
        ['Displacement', `${bike.specs.engineCc} cc`],
        ['Configuration', bike.specs.engineType],
        ['Max Power', bike.specs.maxPower],
        ['Max Torque', bike.specs.maxTorque],
        ['Transmission', bike.specs.gearbox],
        ['Cooling', bike.specs.cooling],
        ['Top Speed', `${bike.specs.topSpeedKmph} km/h`],
        ['0–100 km/h', `${bike.specs.zeroToHundredSec} sec`],
      ],
    },
    {
      title: 'Dimensions & Capacity',
      rows: [
        ['Kerb Weight', `${bike.specs.kerbWeightKg} kg`],
        ['Seat Height', `${bike.specs.seatHeightMm} mm`],
        ['Ground Clearance', `${bike.specs.groundClearanceMm} mm`],
        ['Wheelbase', `${bike.specs.wheelbaseMm} mm`],
        ['Fuel Tank', `${bike.specs.fuelCapacityL} L`],
        ['Claimed Mileage', `${bike.specs.mileageKmpl} kmpl`],
      ],
    },
    {
      title: 'Chassis, Brakes & Features',
      rows: [
        ['Front Suspension', bike.specs.frontSuspension],
        ['Rear Suspension', bike.specs.rearSuspension],
        ['Front Brake', bike.specs.frontBrake],
        ['Rear Brake', bike.specs.rearBrake],
        ['ABS System', bike.specs.abs],
        ['Front / Rear Tyres', `${bike.specs.frontTyre} · ${bike.specs.rearTyre}`],
        ['Wheel Type', bike.specs.wheelType],
        ['Instrument Cluster', bike.specs.instrumentCluster],
        ['Lighting', bike.specs.lighting],
        ['Warranty', bike.specs.warranty],
      ],
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: bike.category, to: `/shop?category=${encodeURIComponent(bike.category)}` },
          { label: `${bike.brand} ${bike.name}` },
        ]}
      />

      {/* Split Gallery + Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-start">
        {/* Left: Interactive Gallery */}
        <div className="lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E4E7EC] dark:border-[#232730] bg-[#ECEEF1] dark:bg-[#161920]">
            <BikeVisual
              bike={bike}
              colorHex={chosenColor.hex}
              secondaryHex={chosenColor.secondaryHex}
              preferPhoto={activeSlide.preferPhoto}
              variant={activeSlide.variant}
            />
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3" role="tablist" aria-label="Product gallery views">
            {slides.map((slide, idx) => {
              const active = idx === activeSlideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`flex flex-col rounded-md overflow-hidden border transition-colors text-left ${
                    active
                      ? 'border-[#C8281E] dark:border-[#F04438]'
                      : 'border-[#E4E7EC] dark:border-[#232730] opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <BikeVisual
                      bike={bike}
                      colorHex={chosenColor.hex}
                      secondaryHex={chosenColor.secondaryHex}
                      preferPhoto={slide.preferPhoto}
                      variant={slide.variant}
                    />
                  </div>
                  <span className="px-2 py-1.5 text-[11px] font-medium text-[#374151] dark:text-[#D1D5DB] bg-white dark:bg-[#13161C] truncate">
                    {slide.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              <span className="font-semibold text-[#C8281E] dark:text-[#F04438]">{bike.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{bike.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{bike.year}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#101216] dark:text-white">
                <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
                {bike.rating} ({bike.reviewCount})
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white mt-2">
              {bike.brand} {bike.name}
            </h1>
            <p className="mt-3 text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
              {bike.description}
            </p>
          </div>

          {/* Pricing Block */}
          <div className="p-5 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730]">
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Ex-showroom India price</p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-3xl font-semibold tabular-nums text-[#101216] dark:text-white">
                {formatINR(bike.priceInr)}
              </span>
              {bike.originalPriceInr && (
                <span className="font-mono text-base tabular-nums text-[#6B7280] line-through">
                  {formatINR(bike.originalPriceInr)}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs text-[#4B5563] dark:text-[#9CA3AF]">
              Estimated EMI from{' '}
              <span className="font-mono font-semibold tabular-nums text-[#101216] dark:text-white">
                {formatINR(estimateEmi(bike.priceInr))}/mo
              </span>{' '}
              (36 months, 9.5% p.a., 15% down)
            </p>
          </div>

          {/* Colorway Selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-semibold text-[#101216] dark:text-white">Finish</span>
              <span className="text-[#4B5563] dark:text-[#9CA3AF]">{chosenColor.name}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {bike.colors.map((color, idx) => {
                const active = idx === selectedColorIdx;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => handleSelectColor(idx)}
                    aria-label={`Select colorway ${color.name}`}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2.5 h-10 px-3 rounded-md border text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#101216] dark:border-white text-[#101216] dark:text-white bg-[#F7F8FA] dark:bg-[#191D24]'
                        : 'border-[#E4E7EC] dark:border-[#2B303B] text-[#4B5563] dark:text-[#9CA3AF] hover:border-[#9CA3AF]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 px-5 inline-flex items-center justify-center gap-2 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to cart
              </button>
              <button
                type="button"
                onClick={() => setTestRideOpen(true)}
                className="flex-1 h-12 px-5 inline-flex items-center justify-center gap-2 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] hover:opacity-90 text-sm font-semibold transition-opacity"
              >
                <Calendar className="w-4 h-4" />
                Book test ride
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-pressed={saved}
                className={`h-10 px-4 inline-flex items-center justify-center gap-2 rounded-md border text-xs font-semibold transition-colors ${
                  saved
                    ? 'border-[#C8281E] dark:border-[#F04438] text-[#C8281E] dark:text-[#F04438] bg-[#FEF2F2] dark:bg-[#2A1515]'
                    : 'border-[#D1D5DB] dark:border-[#2B303B] text-[#374151] dark:text-[#D1D5DB] hover:border-[#101216] dark:hover:border-white'
                }`}
              >
                <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved in wishlist' : 'Save to wishlist'}
              </button>

              <button
                type="button"
                onClick={handleToggleCompare}
                aria-pressed={comparing}
                className={`h-10 px-4 inline-flex items-center justify-center gap-2 rounded-md border text-xs font-semibold transition-colors ${
                  comparing
                    ? 'border-[#C8281E] dark:border-[#F04438] text-[#C8281E] dark:text-[#F04438] bg-[#FEF2F2] dark:bg-[#2A1515]'
                    : 'border-[#D1D5DB] dark:border-[#2B303B] text-[#374151] dark:text-[#D1D5DB] hover:border-[#101216] dark:hover:border-white'
                }`}
              >
                {comparing ? <Check className="w-4 h-4" /> : <ArrowLeftRight className="w-4 h-4" />}
                {comparing ? 'Added to compare' : 'Compare bike'}
              </button>
            </div>
          </div>

          {/* Highlights */}
          <div className="pt-4 border-t border-[#E4E7EC] dark:border-[#232730]">
            <h2 className="text-sm font-semibold text-[#101216] dark:text-white mb-3">
              Key highlights
            </h2>
            <ul className="space-y-2">
              {bike.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#374151] dark:text-[#D1D5DB]"
                >
                  <Check className="w-4 h-4 text-[#C8281E] dark:text-[#F04438] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Backed by {bike.specs.warranty} factory warranty across India.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Specs Strip */}
      <section className="mt-14 py-6 border-y border-[#E4E7EC] dark:border-[#232730] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {[
          { label: 'Displacement', value: `${bike.specs.engineCc} cc` },
          { label: 'Max Power', value: `${bike.specs.powerBhp} bhp` },
          { label: 'Max Torque', value: `${bike.specs.torqueNm} Nm` },
          { label: 'Mileage', value: `${bike.specs.mileageKmpl} kmpl` },
          { label: 'Kerb Weight', value: `${bike.specs.kerbWeightKg} kg` },
          { label: 'Seat Height', value: `${bike.specs.seatHeightMm} mm` },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{stat.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#101216] dark:text-white">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      {/* Full Specifications */}
      <section className="mt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101216] dark:text-white mb-8">
          Full specifications
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {specGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-[#101216] dark:text-white pb-3 border-b border-[#101216] dark:border-white">
                {group.title}
              </h3>
              <dl className="divide-y divide-[#E4E7EC] dark:divide-[#232730]">
                {group.rows.map(([label, value]) => (
                  <div key={label} className="py-3 flex items-baseline justify-between gap-4 text-sm">
                    <dt className="text-[#6B7280] dark:text-[#9CA3AF] shrink-0">{label}</dt>
                    <dd className="text-right font-medium font-mono tabular-nums text-[#101216] dark:text-white text-xs sm:text-sm">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Related Motorcycles */}
      {relatedBikes.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#E4E7EC] dark:border-[#232730]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101216] dark:text-white">
              Related motorcycles
            </h2>
            <Link
              to="/shop"
              className="text-sm font-semibold text-[#C8281E] dark:text-[#F04438] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedBikes.map((item) => (
              <BikeCard key={item.id} bike={item} />
            ))}
          </div>
        </section>
      )}

      <TestRideModal bike={bike} open={testRideOpen} onClose={() => setTestRideOpen(false)} />
    </div>
  );
}
