import { CategoryId, CurrencyCode, Product } from '../types';
import productCrimsonSaree from '../assets/images/product_crimson_saree_1796710674045.jpg';
import productEmeraldKaftan from '../assets/images/product_emerald_kaftan_1796710675906.jpg';
import productIvoryKurtaSet from '../assets/images/product_ivory_kurta_set_1796710676786.jpg';
import productMidnightLehenga from '../assets/images/product_midnight_lehenga_1796710676529.jpg';
import productMensBandhgala from '../assets/images/product_mens_bandhgala_1796710677090.jpg';
import heroCampaignImage from '../assets/images/hero_madras_campaign_1796710675327.jpg';

export const HERO_CAMPAIGN_IMAGE = heroCampaignImage;

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'sarees', label: 'Sarees' },
  { id: 'kaftans', label: 'Kaftans' },
  { id: 'kurta-sets', label: 'Kurta Sets' },
  { id: 'lehengas', label: 'Lehengas' },
  { id: 'menswear', label: 'Menswear' },
  { id: 'accessories', label: 'Stoles' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'cs-coromandel-palm-saree',
    name: 'Coromandel Palm Organza Saree',
    subtitle: 'Hand-foiled gold palm fronds on sheer silk organza with tailored blouse',
    category: 'sarees',
    categoryLabel: 'Sarees',
    fabric: 'Pure Silk Organza',
    printMotif: 'Coromandel Gold Palm',
    priceInr: 26500,
    priceUsd: 320,
    image: productCrimsonSaree,
    availabilityTag: 'Ready to Ship',
    dispatchWindow: 'Ships in 48 hours',
    sizes: ['Free Size (5.5m)', 'XS Blouse', 'S Blouse', 'M Blouse', 'L Blouse', 'Custom Tailoring'],
    colorName: 'Sindoor Crimson & Gold',
    colorHex: '#8C1D2D',
    description:
      'Cut from featherlight pure silk organza and stamped by hand with Chennai Shoppers’ signature Coromandel palm motif in antique gold foil. Paired with an architectural sleeveless raw silk blouse.',
    careInstructions: 'Dry clean only. Store wrapped in unbleached muslin away from direct humidity.',
    isNewIn: true,
    isBridal: true,
  },
  {
    id: 'cs-mylapore-garden-kaftan',
    name: 'Mylapore Botanical Silk Kaftan',
    subtitle: 'Fluid resort kaftan with ivory hibiscus print and zari-embroidered neckline',
    category: 'kaftans',
    categoryLabel: 'Kaftans',
    fabric: 'Viscose Silk Crepe',
    printMotif: 'Mylapore Hibiscus',
    priceInr: 18500,
    priceUsd: 225,
    image: productEmeraldKaftan,
    availabilityTag: 'Ready to Ship',
    dispatchWindow: 'Ships in 48 hours',
    sizes: ['XS / S', 'M / L', 'XL / XXL', 'Custom Tailoring'],
    colorName: 'Panna Emerald & Ivory',
    colorHex: '#1D5C43',
    description:
      'Designed for effortless coastal evenings and destination celebrations, this fluid crepe kaftan pairs bold hand-drawn botanicals with delicate antique kasab neckline embroidery and deep side slits.',
    careInstructions: 'Gentle dry clean only. Steam press on reverse side at low heat.',
    isNewIn: true,
  },
  {
    id: 'cs-chettinad-bloom-kurta-set',
    name: 'Chettinad Bloom Chanderi Kurta Set',
    subtitle: 'Three-piece ivory Chanderi kurta, printed wide palazzo, and scalloped dupatta',
    category: 'kurta-sets',
    categoryLabel: 'Kurta Sets',
    fabric: 'Handloom Chanderi Silk',
    printMotif: 'Chettinad Poppy Block',
    priceInr: 22000,
    priceUsd: 265,
    image: productIvoryKurtaSet,
    availabilityTag: 'Limited Edition',
    dispatchWindow: 'Ships in 3–5 business days',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Tailoring'],
    colorName: 'Warm Ivory & Terracotta',
    colorHex: '#D8CFC2',
    description:
      'Woven on Chanderi handlooms and hand-block printed with heritage crimson poppies and zardozi yoke highlights. Includes a soft mulmul lining, flared palazzo trousers, and a tassel-finished dupatta.',
    careInstructions: 'Dry clean recommended to preserve handloom zari borders.',
    isNewIn: true,
  },
  {
    id: 'cs-temple-arch-lehenga',
    name: 'Gopuram Arch Raw Silk Lehenga',
    subtitle: 'Hand-woven raw silk lehenga with architectural temple print and organza veil',
    category: 'lehengas',
    categoryLabel: 'Lehengas',
    fabric: 'Mulberry Raw Silk',
    printMotif: 'Gopuram Architectural Zari',
    priceInr: 58000,
    priceUsd: 695,
    image: productMidnightLehenga,
    availabilityTag: 'Made to Order',
    dispatchWindow: 'Crafted in 14–18 days',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Tailoring'],
    colorName: 'Midnight Indigo & Antique Gold',
    colorHex: '#1F2A54',
    description:
      'A modern heirloom inspired by South Indian temple silhouettes. Crafted in lustrous mulberry raw silk with sweeping geometric chevrons, a structured sweetheart choli, and an heirloom sheer organza dupatta.',
    careInstructions: 'Specialist couture dry clean only. Includes breathable garment bag.',
    isBridal: true,
  },
  {
    id: 'cs-madras-motif-bandhgala',
    name: 'Madras Geometric Silk Bandhgala Set',
    subtitle: 'Tailored obsidian silk jacket with antique gold motif print and ivory kurta',
    category: 'menswear',
    categoryLabel: 'Menswear',
    fabric: 'Tussar & Mulberry Silk',
    printMotif: 'Madras Diamond Lattice',
    priceInr: 32500,
    priceUsd: 390,
    image: productMensBandhgala,
    availabilityTag: 'Ready to Ship',
    dispatchWindow: 'Ships in 3–4 business days',
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', 'Custom Tailoring'],
    colorName: 'Obsidian Black & Gold',
    colorHex: '#1E1D1B',
    description:
      'Sharp Savile-inspired tailoring meets heritage South Indian textile motifs. The structured obsidian bandhgala features custom antique brass buttons and comes complete with a crisp ivory silk-cotton kurta and tapered trousers.',
    careInstructions: 'Dry clean only. Hang on wide wooden shoulder hanger.',
    isBridal: true,
  },
  {
    id: 'cs-kanjeevaram-temple-stole',
    name: 'Kanjeevaram Border Printed Silk Stole',
    subtitle: 'Collectible pure Habotai silk stole with hand-screened temple border',
    category: 'accessories',
    categoryLabel: 'Stoles',
    fabric: '100% Habotai Silk',
    printMotif: 'Temple Border & Palm',
    priceInr: 7800,
    priceUsd: 95,
    svgVariant: 'temple-stole',
    availabilityTag: 'Ready to Ship',
    dispatchWindow: 'Ships in 24 hours',
    sizes: ['One Size (200cm × 70cm)'],
    colorName: 'Sindoor, Ivory & Burnished Gold',
    colorHex: '#9A7B3E',
    description:
      'An instant heirloom accent finished with hand-rolled edges. Screen-printed in small batches at our Nungambakkam studio, uniting bold temple geometry with signature Madras botanical borders.',
    careInstructions: 'Dry clean only.',
    isNewIn: true,
  },
];

export const CLIENT_STORIES = [
  {
    quote:
      'I wore the Coromandel Palm Saree for my sister’s sangeet in Mylapore. Organza usually feels stiff, yet this draped like liquid silk and drew compliments all night.',
    author: 'Ananya Sundaram',
    location: 'Chennai · Verified Client',
  },
  {
    quote:
      'The custom tailoring on the Gopuram Arch Lehenga arrived fitting to the millimeter in London. Zero revisions needed before our reception.',
    author: 'Meera & Siddharth Rao',
    location: 'London · Bridal Trousseau',
  },
  {
    quote:
      'Finally an Indian label that lets heritage South Indian motifs feel contemporary, joyful, and effortless from morning puja to evening cocktails.',
    author: 'Kavya Krishnan',
    location: 'Bengaluru · Verified Client',
  },
];

export function formatPrice(priceInr: number, priceUsd: number, currency: CurrencyCode): string {
  if (currency === 'USD') {
    return `$${priceUsd.toLocaleString('en-US')}`;
  }
  return `₹${priceInr.toLocaleString('en-IN')}`;
}

export function formatAmount(amountInr: number, currency: CurrencyCode): string {
  if (currency === 'USD') {
    const usd = Math.round(amountInr / 83);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `₹${amountInr.toLocaleString('en-IN')}`;
}
