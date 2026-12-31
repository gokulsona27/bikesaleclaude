export type BikeCategory = 'Sport' | 'Street' | 'Adventure' | 'Cruiser' | 'Retro';

export interface BikeColorOption {
  name: string;
  hex: string;
  secondaryHex: string;
}

export interface BikeSpecs {
  engineCc: number;
  engineType: string;
  maxPower: string;
  maxTorque: string;
  powerBhp: number;
  torqueNm: number;
  gearbox: string;
  cooling: string;
  fuelSystem: string;
  kerbWeightKg: number;
  seatHeightMm: number;
  groundClearanceMm: number;
  wheelbaseMm: number;
  fuelCapacityL: number;
  mileageKmpl: number;
  topSpeedKmph: number;
  zeroToHundredSec: number;
  frontSuspension: string;
  rearSuspension: string;
  frontBrake: string;
  rearBrake: string;
  abs: string;
  frontTyre: string;
  rearTyre: string;
  wheelType: 'Alloy' | 'Spoked';
  lighting: string;
  instrumentCluster: string;
  warranty: string;
}

export interface Bike {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: BikeCategory;
  year: number;
  priceInr: number;
  originalPriceInr?: number;
  featured: boolean;
  isNew?: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  shortTagline: string;
  description: string;
  highlights: string[];
  studioPhotoKey?: 'sport' | 'adventure' | 'cruiser' | 'retro' | 'street';
  colors: BikeColorOption[];
  specs: BikeSpecs;
}

export interface CartItem {
  bikeId: string;
  colorName: string;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  city: string;
  state: string;
  pinCode: string;
  deliveryMethod: 'showroom' | 'doorstep';
  preferredShowroom?: string;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'token-cod';

export interface PlacedOrder {
  orderId: string;
  placedAt: string;
  items: Array<{
    bikeId: string;
    name: string;
    brand: string;
    category: BikeCategory;
    colorName: string;
    unitPriceInr: number;
    quantity: number;
    studioPhotoKey?: Bike['studioPhotoKey'];
    colorHex: string;
  }>;
  address: ShippingAddress;
  paymentMethod: PaymentMethod;
  paymentSummary: string;
  includeOnRoad: boolean;
  promoCode?: string;
  pricing: {
    exShowroomTotal: number;
    discount: number;
    rtoEstimate: number;
    insuranceEstimate: number;
    deliveryFee: number;
    grandTotal: number;
  };
}

export interface TestRideBooking {
  id: string;
  bikeId: string;
  bikeName: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  preferredDate: string;
  timeSlot: string;
  createdAt: string;
}
