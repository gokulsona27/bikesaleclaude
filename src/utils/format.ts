const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('en-IN');

export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function formatNumberIN(value: number): string {
  return numberFormatter.format(value);
}

export function estimateEmi(priceInr: number, months = 36, annualRatePercent = 9.5): number {
  const principal = priceInr * 0.85; // 15% down payment assumption
  const monthlyRate = annualRatePercent / 12 / 100;
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(emi);
}

export interface PromoCodeDefinition {
  code: string;
  label: string;
  type: 'flat' | 'percent';
  value: number;
  minOrderInr: number;
  maxDiscountInr?: number;
}

export const PROMO_CODES: PromoCodeDefinition[] = [
  {
    code: 'RIDE5000',
    label: '₹5,000 flat off orders above ₹1,50,000',
    type: 'flat',
    value: 5000,
    minOrderInr: 150000,
  },
  {
    code: 'TOURING10K',
    label: '₹10,000 flat off orders above ₹3,50,000',
    type: 'flat',
    value: 10000,
    minOrderInr: 350000,
  },
  {
    code: 'FESTIVE3',
    label: '3% off accessories & booking (max ₹18,000)',
    type: 'percent',
    value: 3,
    minOrderInr: 120000,
    maxDiscountInr: 18000,
  },
];

export function calculateDiscount(subtotal: number, promoCode?: string): number {
  if (!promoCode) return 0;
  const normalized = promoCode.trim().toUpperCase();
  const def = PROMO_CODES.find((p) => p.code === normalized);
  if (!def || subtotal < def.minOrderInr) return 0;
  if (def.type === 'flat') return def.value;
  const raw = Math.round((subtotal * def.value) / 100);
  return def.maxDiscountInr ? Math.min(raw, def.maxDiscountInr) : raw;
}

export function calculatePricing(
  exShowroomTotal: number,
  options: {
    promoCode?: string;
    includeOnRoad?: boolean;
    deliveryMethod?: 'showroom' | 'doorstep';
  } = {}
) {
  const discount = calculateDiscount(exShowroomTotal, options.promoCode);
  const discountedEx = Math.max(0, exShowroomTotal - discount);
  // Typical Indian passenger 2-wheeler road tax + registration & 5-year TP + 1-year OD insurance estimates
  const rtoEstimate = options.includeOnRoad ? Math.round(exShowroomTotal * 0.1) : 0;
  const insuranceEstimate = options.includeOnRoad ? Math.round(exShowroomTotal * 0.045) : 0;
  const deliveryFee =
    options.deliveryMethod === 'doorstep' && exShowroomTotal > 0 ? 4500 : 0;

  const grandTotal = discountedEx + rtoEstimate + insuranceEstimate + deliveryFee;

  return {
    exShowroomTotal,
    discount,
    rtoEstimate,
    insuranceEstimate,
    deliveryFee,
    grandTotal,
  };
}

export function generateOrderId(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const rand = Math.floor(10000 + Math.random() * 89999);
  return `BS-${yy}${mm}-${rand}`;
}

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
