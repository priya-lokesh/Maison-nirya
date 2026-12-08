export type CategoryId =
  | 'all'
  | 'sarees'
  | 'kaftans'
  | 'kurta-sets'
  | 'lehengas'
  | 'menswear'
  | 'accessories';

export type CurrencyCode = 'INR' | 'USD';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  fabric: string;
  printMotif: string;
  priceInr: number;
  priceUsd: number;
  image?: string;
  svgVariant?: 'temple-stole';
  availabilityTag?: 'Ready to Ship' | 'Limited Edition' | 'Made to Order';
  dispatchWindow: string;
  sizes: string[];
  colorName: string;
  colorHex: string;
  description: string;
  careInstructions: string;
  isNewIn?: boolean;
  isBridal?: boolean;
}

export interface CustomMeasurements {
  bust: string;
  waist: string;
  hips: string;
  length: string;
  notes?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  customMeasurements?: CustomMeasurements;
}

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'upi-card' | 'cod';
  items: CartItem[];
  subtotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  currency: CurrencyCode;
  createdAt: string;
}
