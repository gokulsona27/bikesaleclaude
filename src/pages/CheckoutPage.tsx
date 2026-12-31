import { FormEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatINR, generateOrderId, INDIAN_STATES } from '../utils/format';
import { PaymentMethod, PlacedOrder, ShippingAddress } from '../types';
import { SHOWROOMS } from '../data/storeContent';

export const LAST_ORDER_KEY = 'bikesale_last_order';

interface FormErrors {
  [key: string]: string;
}

export function CheckoutPage() {
  const { items, promoCode, getBike, getPricingSummary, clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [includeOnRoad, setIncludeOnRoad] = useState(searchParams.get('onroad') !== '0');
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    streetAddress: '',
    city: '',
    state: 'Karnataka',
    pinCode: '',
    deliveryMethod: 'showroom',
    preferredShowroom: SHOWROOMS[0].city,
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('rider@okdemo');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [bankName, setBankName] = useState('HDFC Bank (Demo)');
  const [errors, setErrors] = useState<FormErrors>({});

  const summary = getPricingSummary({
    includeOnRoad,
    deliveryMethod: address.deliveryMethod,
  });

  if (items.length === 0) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#101216] dark:text-white">
          No items ready for checkout
        </h1>
        <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
          Add a motorcycle to your cart before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center h-11 px-6 rounded-md bg-[#C8281E] text-white text-sm font-semibold"
        >
          Go to shop
        </Link>
      </div>
    );
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (address.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!/^[6-9]\d{9}$/.test(address.phone.trim()))
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim()))
      next.email = 'Enter a valid email address.';
    if (address.streetAddress.trim().length < 8)
      next.streetAddress = 'Enter your full street address / landmark.';
    if (address.city.trim().length < 2) next.city = 'Enter your city.';
    if (!/^\d{6}$/.test(address.pinCode.trim())) next.pinCode = 'Enter a valid 6-digit PIN code.';

    if (paymentMethod === 'upi') {
      if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) next.upiId = 'Enter a valid demo UPI ID (e.g. name@okdemo).';
    } else if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\s+/g, '');
      if (!/^\d{16}$/.test(digits)) next.cardNumber = 'Enter any 16 demo card digits.';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim()))
        next.cardExpiry = 'Use MM/YY format.';
      if (!/^\d{3,4}$/.test(cardCvv.trim())) next.cardCvv = 'Enter 3 or 4 demo digits.';
    }

    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const paymentSummary =
      paymentMethod === 'upi'
        ? `Demo UPI (${upiId.trim()})`
        : paymentMethod === 'card'
        ? `Demo Card ending ${cardNumber.replace(/\s+/g, '').slice(-4)}`
        : paymentMethod === 'netbanking'
        ? `Demo Net Banking — ${bankName}`
        : 'Pay at Showroom / Token Booking (Demo)';

    const order: PlacedOrder = {
      orderId: generateOrderId(),
      placedAt: new Date().toISOString(),
      items: items
        .map((item) => {
          const bike = getBike(item.bikeId);
          if (!bike) return null;
          const colorObj = bike.colors.find((c) => c.name === item.colorName) || bike.colors[0];
          return {
            bikeId: bike.id,
            name: bike.name,
            brand: bike.brand,
            category: bike.category,
            colorName: colorObj.name,
            unitPriceInr: bike.priceInr,
            quantity: item.quantity,
            studioPhotoKey: bike.studioPhotoKey,
            colorHex: colorObj.hex,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
      address,
      paymentMethod,
      paymentSummary,
      includeOnRoad,
      promoCode: promoCode || undefined,
      pricing: summary,
    };

    try {
      window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // ignore storage failure
    }

    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  const formatCardInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const inputClass = (field: string) =>
    `w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border text-sm text-[#101216] dark:text-white ${
      errors[field]
        ? 'border-[#DC2626] dark:border-[#F87171]'
        : 'border-[#D1D5DB] dark:border-[#2B303B]'
    }`;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Cart', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div className="pb-8 border-b border-[#E4E7EC] dark:border-[#232730]">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
          Checkout
        </h1>
        <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
          Complete your delivery details and preview the simulated demo payment step.
        </p>
      </div>

      {/* Clear Demo Banner */}
      <div
        role="note"
        className="mt-6 p-4 rounded-lg bg-[#FFFBEB] dark:bg-[#271F0E] border border-[#FCD34D] dark:border-[#785915] flex items-start gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-[#B45309] dark:text-[#FBBF24] shrink-0 mt-0.5" />
        <div className="text-sm text-[#78350F] dark:text-[#FEF3C7]">
          <p className="font-semibold">Demo payment mode — no real money is charged</p>
          <p className="text-xs mt-0.5 opacity-90">
            This is a static frontend storefront. Do not enter real bank or card credentials; use
            any fictional 16-digit card number or demo UPI handle.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">
        <div className="space-y-10">
          {/* Step 1: Buyer & Address */}
          <section className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white pb-2 border-b border-[#E4E7EC] dark:border-[#232730]">
              01. Buyer & delivery address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-name" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Full name
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  placeholder="Priya Sharma"
                  className={inputClass('fullName')}
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#DC2626]">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="co-phone" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Mobile number (+91)
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value.replace(/\D/g, '') })}
                  placeholder="9876543210"
                  className={`${inputClass('phone')} font-mono tabular-nums`}
                />
                {errors.phone && <p className="mt-1 text-xs text-[#DC2626]">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="co-email" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                Email address (for booking receipt)
              </label>
              <input
                id="co-email"
                type="email"
                value={address.email}
                onChange={(e) => setAddress({ ...address, email: e.target.value })}
                placeholder="priya@example.com"
                className={inputClass('email')}
              />
              {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="co-street" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                Street address / flat / landmark
              </label>
              <input
                id="co-street"
                type="text"
                value={address.streetAddress}
                onChange={(e) => setAddress({ ...address, streetAddress: e.target.value })}
                placeholder="Flat 402, Palm Grove Residency, Indiranagar"
                className={inputClass('streetAddress')}
              />
              {errors.streetAddress && <p className="mt-1 text-xs text-[#DC2626]">{errors.streetAddress}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="co-city" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  City
                </label>
                <input
                  id="co-city"
                  type="text"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="Bengaluru"
                  className={inputClass('city')}
                />
                {errors.city && <p className="mt-1 text-xs text-[#DC2626]">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="co-state" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  State
                </label>
                <select
                  id="co-state"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className={inputClass('state')}
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="co-pin" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  PIN code
                </label>
                <input
                  id="co-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={address.pinCode}
                  onChange={(e) => setAddress({ ...address, pinCode: e.target.value.replace(/\D/g, '') })}
                  placeholder="560038"
                  className={`${inputClass('pinCode')} font-mono tabular-nums`}
                />
                {errors.pinCode && <p className="mt-1 text-xs text-[#DC2626]">{errors.pinCode}</p>}
              </div>
            </div>
          </section>

          {/* Step 2: Delivery Preference */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white pb-2 border-b border-[#E4E7EC] dark:border-[#232730]">
              02. Handover method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  address.deliveryMethod === 'showroom'
                    ? 'border-[#C8281E] dark:border-[#F04438] bg-[#FEF2F2]/40 dark:bg-[#2A1515]/30'
                    : 'border-[#E4E7EC] dark:border-[#232730]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      checked={address.deliveryMethod === 'showroom'}
                      onChange={() => setAddress({ ...address, deliveryMethod: 'showroom' })}
                      className="mt-1 accent-[#C8281E] dark:accent-[#F04438]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#101216] dark:text-white">
                        Showroom handover
                      </p>
                      <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">
                        Inspect & collect from your chosen BikeSale hub.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
                    Free
                  </span>
                </div>
              </label>

              <label
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  address.deliveryMethod === 'doorstep'
                    ? 'border-[#C8281E] dark:border-[#F04438] bg-[#FEF2F2]/40 dark:bg-[#2A1515]/30'
                    : 'border-[#E4E7EC] dark:border-[#232730]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      checked={address.deliveryMethod === 'doorstep'}
                      onChange={() => setAddress({ ...address, deliveryMethod: 'doorstep' })}
                      className="mt-1 accent-[#C8281E] dark:accent-[#F04438]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#101216] dark:text-white">
                        Insured flatbed delivery
                      </p>
                      <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">
                        Enclosed doorstep drop across 22+ Indian cities.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#101216] dark:text-white">
                    ₹4,500
                  </span>
                </div>
              </label>
            </div>

            {address.deliveryMethod === 'showroom' && (
              <div className="max-w-xs">
                <label htmlFor="co-hub" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Preferred showroom
                </label>
                <select
                  id="co-hub"
                  value={address.preferredShowroom}
                  onChange={(e) => setAddress({ ...address, preferredShowroom: e.target.value })}
                  className={inputClass('preferredShowroom')}
                >
                  {SHOWROOMS.map((s) => (
                    <option key={s.id} value={s.city}>
                      {s.city} — {s.area.split(',')[0]}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </section>

          {/* Step 3: Demo Payment */}
          <section className="space-y-5">
            <div className="flex items-baseline justify-between pb-2 border-b border-[#E4E7EC] dark:border-[#232730]">
              <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white">
                03. Payment (Demo only)
              </h2>
              <span className="text-xs font-medium text-[#B45309] dark:text-[#FBBF24]">
                Simulated gateway
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="radiogroup" aria-label="Demo payment method">
              {[
                { id: 'upi', label: 'Demo UPI' },
                { id: 'card', label: 'Demo Card' },
                { id: 'netbanking', label: 'Net Banking' },
                { id: 'token-cod', label: 'Pay at Hub' },
              ].map((method) => {
                const active = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                    className={`h-11 px-3 rounded-md border text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#101216] dark:border-white bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10]'
                        : 'border-[#D1D5DB] dark:border-[#2B303B] text-[#374151] dark:text-[#D1D5DB] hover:border-[#101216]'
                    }`}
                  >
                    {method.label}
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730]">
              {paymentMethod === 'upi' && (
                <div>
                  <label htmlFor="co-upi" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                    Demo UPI ID
                  </label>
                  <input
                    id="co-upi"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="rider@okdemo"
                    className={`${inputClass('upiId')} font-mono max-w-sm`}
                  />
                  {errors.upiId && <p className="mt-1 text-xs text-[#DC2626]">{errors.upiId}</p>}
                  <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    No payment request will be sent to any UPI app.
                  </p>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-4 max-w-md">
                  <div>
                    <label htmlFor="co-card" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                      Demo card number (use any 16 digits)
                    </label>
                    <input
                      id="co-card"
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                      placeholder="4111 1111 1111 1111"
                      className={`${inputClass('cardNumber')} font-mono tabular-nums`}
                    />
                    {errors.cardNumber && <p className="mt-1 text-xs text-[#DC2626]">{errors.cardNumber}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-exp" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="co-exp"
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/29"
                        className={`${inputClass('cardExpiry')} font-mono tabular-nums`}
                      />
                      {errors.cardExpiry && <p className="mt-1 text-xs text-[#DC2626]">{errors.cardExpiry}</p>}
                    </div>
                    <div>
                      <label htmlFor="co-cvv" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                        Demo CVV
                      </label>
                      <input
                        id="co-cvv"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="123"
                        className={`${inputClass('cardCvv')} font-mono tabular-nums`}
                      />
                      {errors.cardCvv && <p className="mt-1 text-xs text-[#DC2626]">{errors.cardCvv}</p>}
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div className="max-w-sm">
                  <label htmlFor="co-bank" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                    Select demo bank
                  </label>
                  <select
                    id="co-bank"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className={inputClass('bankName')}
                  >
                    <option>HDFC Bank (Demo)</option>
                    <option>ICICI Bank (Demo)</option>
                    <option>State Bank of India (Demo)</option>
                    <option>Axis Bank (Demo)</option>
                  </select>
                </div>
              )}

              {paymentMethod === 'token-cod' && (
                <p className="text-sm text-[#374151] dark:text-[#D1D5DB]">
                  Reserve your allocation online and pay in full during inspection at your chosen
                  showroom hub. (Demo confirmation only.)
                </p>
              )}
            </div>
          </section>
        </div>

        {/* Right Summary */}
        <aside className="lg:sticky lg:top-24 p-6 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730] space-y-5">
          <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white">
            Order summary
          </h2>

          <ul className="divide-y divide-[#E4E7EC] dark:divide-[#232730] text-sm">
            {items.map((item) => {
              const bike = getBike(item.bikeId);
              if (!bike) return null;
              return (
                <li key={`${item.bikeId}-${item.colorName}`} className="py-3 flex justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#101216] dark:text-white truncate">
                      {bike.brand} {bike.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{item.colorName}</p>
                  </div>
                  <span className="font-mono tabular-nums text-[#101216] dark:text-white shrink-0">
                    {formatINR(bike.priceInr * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <label className="flex items-start gap-2.5 text-xs text-[#374151] dark:text-[#D1D5DB] cursor-pointer pt-2 border-t border-[#E4E7EC] dark:border-[#232730]">
            <input
              type="checkbox"
              checked={includeOnRoad}
              onChange={(e) => setIncludeOnRoad(e.target.checked)}
              className="w-4 h-4 mt-0.5 accent-[#C8281E] dark:accent-[#F04438]"
            />
            <span>Include estimated RTO & insurance</span>
          </label>

          <dl className="space-y-2 text-sm pt-2 border-t border-[#E4E7EC] dark:border-[#232730]">
            <div className="flex justify-between">
              <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Ex-showroom</dt>
              <dd className="font-mono tabular-nums">{formatINR(summary.exShowroomTotal)}</dd>
            </div>
            {summary.discount > 0 && (
              <div className="flex justify-between text-[#15803D] dark:text-[#4ADE80]">
                <dt>Promo ({promoCode})</dt>
                <dd className="font-mono tabular-nums">− {formatINR(summary.discount)}</dd>
              </div>
            )}
            {includeOnRoad && (
              <>
                <div className="flex justify-between">
                  <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Est. RTO</dt>
                  <dd className="font-mono tabular-nums">{formatINR(summary.rtoEstimate)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Est. insurance</dt>
                  <dd className="font-mono tabular-nums">{formatINR(summary.insuranceEstimate)}</dd>
                </div>
              </>
            )}
            {summary.deliveryFee > 0 && (
              <div className="flex justify-between">
                <dt className="text-[#4B5563] dark:text-[#9CA3AF]">Flatbed delivery</dt>
                <dd className="font-mono tabular-nums">{formatINR(summary.deliveryFee)}</dd>
              </div>
            )}
            <div className="pt-3 border-t border-[#D1D5DB] dark:border-[#2B303B] flex justify-between items-baseline">
              <dt className="font-semibold text-[#101216] dark:text-white">Total payable</dt>
              <dd className="font-mono text-xl font-bold tabular-nums text-[#101216] dark:text-white">
                {formatINR(summary.grandTotal)}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
          >
            <Lock className="w-4 h-4" />
            Place demo order
          </button>
        </aside>
      </form>
    </div>
  );
}
