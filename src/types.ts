export type DockTab = 'home' | 'wash' | 'amc' | 'coatings' | 'birds' | 'repair';

export interface LocationOption {
  id: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  etaMins: number;
  slotLabel: string;
  addressLine: string;
  hub: 'Kanpur' | 'Delhi NCR' | 'Lucknow';
}

export interface ServiceVariant {
  id: string;
  label: string;
  subtitle: string;
  price: number;
  mrp: number;
  duration: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'wash' | 'amc' | 'coatings' | 'birds' | 'repair' | 'commercial';
  sectionTags: ('most-booked' | 'essentials' | 'commercial' | 'addon')[];
  image: string;
  rating: number;
  reviewCount: string;
  duration: string;
  startsAt: number;
  mrp: number;
  badge?: {
    text: string;
    tone: 'green' | 'red' | 'yellow' | 'dark';
  };
  shortSummary: string;
  highlights: string[];
  processSteps: string[];
  variants: ServiceVariant[];
  reviews: {
    name: string;
    area: string;
    rating: number;
    text: string;
    date: string;
  }[];
  keywords: string[];
}

export interface CategoryTile {
  id: string;
  label: string;
  iconKey:
    | 'residential'
    | 'commercial'
    | 'hardwater'
    | 'birds'
    | 'amc'
    | 'thermal'
    | 'inverter'
    | 'robotic';
  etaPill?: string;
  pillTone?: 'green' | 'yellow' | 'red';
  targetTab: DockTab;
  targetServiceId?: string;
}

export interface PromoBanner {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  priceText?: string;
  mrpText?: string;
  discountBadge?: string;
  ctaLabel: string;
  image: string;
  targetServiceId?: string;
  targetSection?: string;
  theme: 'obsidian' | 'slate' | 'warm' | 'light';
}

export interface StoryItem {
  id: string;
  serifTitle: string;
  sansTitle: string;
  duration: string;
  views: string;
  image: string;
  caption: string;
  serviceId: string;
  resultStat: string;
}

export interface CartItem {
  serviceId: string;
  variantId: string;
  title: string;
  variantLabel: string;
  price: number;
  mrp: number;
  image: string;
  qty: number;
}

export interface ConfirmedBooking {
  id: string;
  createdAt: string;
  date: string;
  timeSlot: string;
  address: string;
  phone: string;
  customerName: string;
  locality: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  promoCode?: string;
  status: 'Scheduled' | 'Crew Assigned';
}
