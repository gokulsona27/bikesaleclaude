import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Printer, ArrowRight } from 'lucide-react';
import { PlacedOrder } from '../types';
import { LAST_ORDER_KEY } from './CheckoutPage';
import { formatINR } from '../utils/format';

export function OrderConfirmationPage() {
  const location = useLocation();
  const stateOrder = (location.state as { order?: PlacedOrder } | null)?.order;

  const order: PlacedOrder | null = (() => {
    if (stateOrder) return stateOrder;
    try {
      const saved = window.localStorage.getItem(LAST_ORDER_KEY);
      return saved ? (JSON.parse(saved) as PlacedOrder) : null;
    } catch {
      return null;
    }
  })();

  if (!order) {
    return (
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#101216] dark:text-white">
          No recent order found
        </h1>
        <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
          Once you complete our demo checkout, your confirmation receipt will appear here.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-md bg-[#C8281E] text-white text-sm font-semibold"
        >
          Explore motorcycles
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(order.placedAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-rise">
      <div className="p-6 sm:p-10 rounded-xl border border-[#E4E7EC] dark:border-[#232730] bg-white dark:bg-[#13161C] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E4E7EC] dark:border-[#232730]">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-8 h-8 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-[#15803D] dark:text-[#4ADE80]">
                Demo order confirmed
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#101216] dark:text-white mt-0.5">
                Thank you, {order.address.fullName.split(' ')[0]}
              </h1>
              <p className="mt-1 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                Order{' '}
                <span className="font-mono font-semibold text-[#101216] dark:text-white">
                  {order.orderId}
                </span>{' '}
                · Placed {formattedDate}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="print:hidden inline-flex items-center gap-2 h-9 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-xs font-medium text-[#101216] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] self-start"
          >
            <Printer className="w-3.5 h-3.5" />
            Print receipt
          </button>
        </div>

        {/* Notice */}
        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] p-3 rounded-md bg-[#F7F8FA] dark:bg-[#0B0D10] border border-[#E4E7EC] dark:border-[#232730]">
          This receipt was generated locally by the BikeSale demo checkout. No payment was processed
          and no dealership booking has been dispatched.
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <h2 className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-2">
              Delivery details
            </h2>
            <p className="font-semibold text-[#101216] dark:text-white">{order.address.fullName}</p>
            <p className="text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">
              {order.address.streetAddress}
            </p>
            <p className="text-[#4B5563] dark:text-[#9CA3AF]">
              {order.address.city}, {order.address.state} — {order.address.pinCode}
            </p>
            <p className="text-[#4B5563] dark:text-[#9CA3AF] mt-1 font-mono tabular-nums text-xs">
              +91 {order.address.phone} · {order.address.email}
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-2">
              Handover & payment
            </h2>
            <p className="font-semibold text-[#101216] dark:text-white">
              {order.address.deliveryMethod === 'showroom'
                ? `Showroom pickup — ${order.address.preferredShowroom || 'Selected Hub'}`
                : 'Insured flatbed doorstep delivery'}
            </p>
            <p className="text-[#4B5563] dark:text-[#9CA3AF] mt-1">{order.paymentSummary}</p>
          </div>
        </div>

        {/* Itemized List */}
        <div>
          <h2 className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] pb-2 border-b border-[#E4E7EC] dark:border-[#232730]">
            Items reserved
          </h2>
          <ul className="divide-y divide-[#E4E7EC] dark:divide-[#232730]">
            {order.items.map((item) => (
              <li
                key={`${item.bikeId}-${item.colorName}`}
                className="py-4 flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: item.colorHex }}
                  />
                  <div>
                    <p className="font-semibold text-[#101216] dark:text-white">
                      {item.brand} {item.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      {item.category} · {item.colorName}
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums font-semibold text-[#101216] dark:text-white">
                  {formatINR(item.unitPriceInr * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Totals */}
        <dl className="space-y-2 text-sm pt-4 border-t border-[#E4E7EC] dark:border-[#232730]">
          <div className="flex justify-between">
            <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Ex-showroom subtotal</dt>
            <dd className="font-mono tabular-nums">{formatINR(order.pricing.exShowroomTotal)}</dd>
          </div>
          {order.pricing.discount > 0 && (
            <div className="flex justify-between text-[#15803D] dark:text-[#4ADE80]">
              <dt>Promo discount ({order.promoCode})</dt>
              <dd className="font-mono tabular-nums">− {formatINR(order.pricing.discount)}</dd>
            </div>
          )}
          {order.includeOnRoad && (
            <>
              <div className="flex justify-between">
                <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Estimated RTO & registration</dt>
                <dd className="font-mono tabular-nums">{formatINR(order.pricing.rtoEstimate)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Estimated insurance</dt>
                <dd className="font-mono tabular-nums">{formatINR(order.pricing.insuranceEstimate)}</dd>
              </div>
            </>
          )}
          {order.pricing.deliveryFee > 0 && (
            <div className="flex justify-between">
              <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Insured delivery</dt>
              <dd className="font-mono tabular-nums">{formatINR(order.pricing.deliveryFee)}</dd>
            </div>
          )}
          <div className="pt-3 border-t border-[#101216] dark:border-white flex justify-between items-baseline">
            <dt className="font-semibold text-[#101216] dark:text-white">Grand total</dt>
            <dd className="font-mono text-2xl font-bold tabular-nums text-[#101216] dark:text-white">
              {formatINR(order.pricing.grandTotal)}
            </dd>
          </div>
        </dl>

        <div className="print:hidden pt-2 flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="h-11 px-6 inline-flex items-center rounded-md bg-[#C8281E] hover:bg-[#A82018] text-white text-sm font-semibold transition-colors"
          >
            Continue browsing
          </Link>
          <Link
            to="/"
            className="h-11 px-6 inline-flex items-center rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-sm font-semibold text-[#101216] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
