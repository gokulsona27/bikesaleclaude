import { BikeCategory } from '../types';

export interface StoreOffer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  condition: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  bikeOwned: string;
  quote: string;
}

export interface ShowroomLocation {
  id: string;
  city: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
}

export const CATEGORY_SUMMARIES: Record<BikeCategory, string> = {
  Sport: 'Faired precision & quickshifters',
  Street: 'Agile naked torque for city sprints',
  Adventure: 'Long-travel touring & trail control',
  Cruiser: 'Low-slung comfort & highway poise',
  Retro: 'Modern twin refinement, timeless metal',
};

export const STORE_OFFERS: StoreOffer[] = [
  {
    id: 'offer-1',
    code: 'RIDE5000',
    title: '₹5,000 off booking & gear',
    subtitle: 'Instant flat discount applied right inside your cart on qualifying motorcycles.',
    condition: 'Valid on orders above ₹1,50,000',
  },
  {
    id: 'offer-2',
    code: 'TOURING10K',
    title: '₹10,000 touring benefit',
    subtitle: 'Save on middleweight and flagship motorcycles including adventure and cruiser models.',
    condition: 'Valid on orders above ₹3,50,000',
  },
  {
    id: 'offer-3',
    code: 'FESTIVE3',
    title: '3% seasonal savings',
    subtitle: 'Percentage discount capped at ₹18,000, stackable with transparent on-road estimates.',
    condition: 'Valid on orders above ₹1,20,000',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rohan Kulkarni',
    city: 'Pune',
    bikeOwned: 'Vayun Monsoon 650',
    quote:
      'Comparing the Monsoon 650 against two alternatives side by side saved me three showroom visits. The test ride in Baner started on time and pricing matched the site to the rupee.',
  },
  {
    id: 't2',
    name: 'Ananya Nair',
    city: 'Bengaluru',
    bikeOwned: 'Aranya Trail 400',
    quote:
      'Clear ground clearance, seat height, and on-road cost breakdowns made choosing my first adventure motorcycle straightforward. Completed 4,800 km across Chikmagalur and Coorg since delivery.',
  },
  {
    id: 't3',
    name: 'Karthik Subramanian',
    city: 'Chennai',
    bikeOwned: 'Kestrel RS 300',
    quote:
      'No spam calls or surprise handling fees. I reserved online, chose doorstep delivery, and inspected the bike with full paperwork before signing off.',
  },
];

export const SHOWROOMS: ShowroomLocation[] = [
  {
    id: 'blr',
    city: 'Bengaluru',
    area: 'Indiranagar 100 Feet Road',
    address: 'No. 418, 12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    phone: '+91 80 4128 7740',
    hours: 'Tue–Sun · 10:00 AM – 8:00 PM',
  },
  {
    id: 'mum',
    city: 'Mumbai',
    area: 'Bandra West',
    address: 'Unit 4, Linking Road Corner, Bandra West, Mumbai 400050',
    phone: '+91 22 6814 9020',
    hours: 'Tue–Sun · 10:30 AM – 8:30 PM',
  },
  {
    id: 'pun',
    city: 'Pune',
    area: 'Baner High Street',
    address: 'Showroom 2, Ground Floor, Baner Road, Pune 411045',
    phone: '+91 20 6722 3180',
    hours: 'Tue–Sun · 10:00 AM – 7:30 PM',
  },
  {
    id: 'del',
    city: 'Delhi NCR',
    area: 'Cyber Hub Access Road, Gurugram',
    address: 'Plot 19, DLF Phase 2, MG Road, Gurugram 122002',
    phone: '+91 124 490 6120',
    hours: 'Tue–Sun · 10:30 AM – 8:00 PM',
  },
];

export const ABOUT_METRICS = [
  { value: '14', label: 'Curated models across 5 classes' },
  { value: '4', label: 'Experience hubs across India' },
  { value: '12,400+', label: 'Test rides hosted since 2022' },
  { value: '98.2%', label: 'On-time handover satisfaction' },
];
