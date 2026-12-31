import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Tag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BikeVisual } from '../components/BikeVisual';
import { formatINR, PROMO_CODES } from '../utils/format';

export function CartPage() {
  const {
    items,
    promoCode,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeItem,
    clearCart,
    getBike,
    getPricingSummary,
  } = useCart();
  const { showToast } = useToast();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [includeOnRoad, setIncludeOnRoad] = useState(true);

  const summary = getPricingSummary({ includeOnRoad });

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4E7EC] dark:border-[#232730]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
            Your cart
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
            Review selected motorcycles, adjust quantities, and estimate on-road pricing.
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearCart();
              showToast('Cart cleared.');
            }}
            className="text-xs font-medium text-[#6B7280] hover:text-[#C8281E] transition-colors self-start sm:self-auto"
          >
            Clear cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 py-20 text-center border border-dashed border-[#D1D5DB] dark:border-[#2B303B] rounded-lg px-6">
          <h2 className="font-display text-xl font-semibold text-[#101216] dark:text-white">
            Your cart is empty
          </h2>
          <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-md mx-auto">
            Browse our 14 motorcycles across sport, street, adventure, cruiser, and retro classes to
            begin your reservation.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
          >
            Browse motorcycles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">
          {/* Items List */}
          <div className="divide-y divide-[#E4E7EC] dark:divide-[#232730]">
            {items.map((item) => {
              const bike = getBike(item.bikeId);
              if (!bike) return null;
              const colorObj = bike.colors.find((c) => c.name === item.colorName) || bike.colors[0];
              const lineTotal = bike.priceInr * item.quantity;

              return (
                <article
                  key={`${item.bikeId}-${item.colorName}`}
                  className="py-6 first:pt-0 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/bike/${bike.slug}`}
                    className="w-full sm:w-44 aspect-[4/3] rounded-md overflow-hidden border border-[#E4E7EC] dark:border-[#232730] shrink-0 block"
                  >
                    <BikeVisual
                      bike={bike}
                      colorHex={colorObj.hex}
                      secondaryHex={colorObj.secondaryHex}
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-4 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                          {bike.brand} · {bike.category} · {bike.specs.engineCc} cc
                        </p>
                        <Link
                          to={`/bike/${bike.slug}`}
                          className="font-display text-xl font-semibold text-[#101216] dark:text-white hover:text-[#C8281E] dark:hover:text-[#F04438] transition-colors"
                        >
                          {bike.name}
                        </Link>
                        <div className="mt-1.5 flex items-center gap-2 text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: colorObj.hex }}
                          />
                          <span>Finish: {colorObj.name}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          removeItem(item.bikeId, item.colorName);
                          showToast(`${bike.name} removed from cart.`);
                        }}
                        aria-label={`Remove ${bike.brand} ${bike.name}`}
                        className="p-2 text-[#6B7280] hover:text-[#C8281E] dark:hover:text-[#F04438] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center border border-[#D1D5DB] dark:border-[#2B303B] rounded-md">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.bikeId, item.colorName, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${bike.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          className="w-10 text-center font-mono text-sm font-semibold tabular-nums text-[#101216] dark:text-white"
                          aria-live="polite"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.bikeId, item.colorName, item.quantity + 1)}
                          disabled={item.quantity >= 5}
                          aria-label={`Increase quantity of ${bike.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] disabled:opacity-40 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-mono text-lg font-semibold tabular-nums text-[#101216] dark:text-white">
                          {formatINR(lineTotal)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                            {formatINR(bike.priceInr)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:sticky lg:top-24 p-6 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730] space-y-6">
            <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white">
              Price summary
            </h2>

            {/* Promo Code */}
            <div>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                    placeholder="Promo code"
                    aria-label="Promo code"
                    className="w-full h-10 pl-8 pr-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-xs font-mono uppercase text-[#101216] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 px-4 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Apply
                </button>
              </form>

              {promoFeedback && (
                <p
                  className={`mt-2 text-xs ${
                    promoFeedback.ok
                      ? 'text-[#15803D] dark:text-[#4ADE80]'
                      : 'text-[#B91C1C] dark:text-[#F87171]'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}

              {promoCode && (
                <div className="mt-2.5 flex items-center justify-between text-xs px-3 py-2 rounded-md bg-white dark:bg-[#0B0D10] border border-[#E4E7EC] dark:border-[#2B303B]">
                  <span className="font-mono font-semibold text-[#C8281E] dark:text-[#F04438]">
                    {promoCode} active
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoFeedback(null);
                    }}
                    aria-label="Remove promo code"
                    className="text-[#6B7280] hover:text-[#101216] dark:hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <p className="mt-2 text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                Try {PROMO_CODES.map((c) => c.code).join(' · ')}
              </p>
            </div>

            {/* On-road toggle */}
            <label className="flex items-start gap-2.5 text-xs text-[#374151] dark:text-[#D1D5DB] cursor-pointer pt-2 border-t border-[#E4E7EC] dark:border-[#232730]">
              <input
                type="checkbox"
                checked={includeOnRoad}
                onChange={(e) => setIncludeOnRoad(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[#C8281E] dark:accent-[#F04438]"
              />
              <span>Include estimated RTO registration (~10%) & comprehensive insurance (~4.5%)</span>
            </label>

            {/* Totals */}
            <dl className="space-y-2.5 pt-2 border-t border-[#E4E7EC] dark:border-[#232730] text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Ex-showroom subtotal</dt>
                <dd className="font-mono tabular-nums text-[#101216] dark:text-white">
                  {formatINR(summary.exShowroomTotal)}
                </dd>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between gap-4 text-[#15803D] dark:text-[#4ADE80]">
                  <dt>Promo discount</dt>
                  <dd className="font-mono tabular-nums">− {formatINR(summary.discount)}</dd>
                </div>
              )}
              {includeOnRoad && (
                <>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Est. RTO & registration</dt>
                    <dd className="font-mono tabular-nums text-[#101216] dark:text-white">
                      {formatINR(summary.rtoEstimate)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Est. insurance (5yr TP + 1yr OD)</dt>
                    <dd className="font-mono tabular-nums text-[#101216] dark:text-white">
                      {formatINR(summary.insuranceEstimate)}
                    </dd>
                  </div>
                </>
              )}
              <div className="pt-3 border-t border-[#D1D5DB] dark:border-[#2B303B] flex justify-between gap-4 items-baseline">
                <dt className="font-semibold text-[#101216] dark:text-white">
                  {includeOnRoad ? 'Estimated on-road total' : 'Ex-showroom total'}
                </dt>
                <dd className="font-mono text-xl font-bold tabular-nums text-[#101216] dark:text-white">
                  {formatINR(summary.grandTotal)}
                </dd>
              </div>
            </dl>

            <Link
              to={`/checkout?onroad=${includeOnRoad ? '1' : '0'}`}
              className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
            >
              Proceed to checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/shop"
              className="block text-center text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#101216] dark:hover:text-white"
            >
              Continue browsing motorcycles
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
