import React, { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { AtelierStory } from './components/AtelierStory';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CollectionCatalog } from './components/CollectionCatalog';
import { Footer } from './components/Footer';
import { Header, NavFilter } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/products';
import {
  CartItem,
  CategoryId,
  CurrencyCode,
  CustomMeasurements,
  OrderReceipt,
  Product,
  SortOption,
} from './types';

const STORAGE_CART_KEY = 'chennai_shoppers_cart_v1';
const STORAGE_WISHLIST_KEY = 'chennai_shoppers_wishlist_v1';
const STORAGE_CURRENCY_KEY = 'chennai_shoppers_currency_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved) as CartItem[];
    } catch {
      // Ignore storage parsing issues
    }
    return [
      {
        product: PRODUCTS[0],
        quantity: 1,
        selectedSize: PRODUCTS[0].sizes[0],
      },
    ];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // Ignore storage parsing issues
    }
    return ['cs-mylapore-garden-kaftan'];
  });

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CURRENCY_KEY);
      if (saved === 'USD' || saved === 'INR') return saved;
    } catch {
      // Ignore storage parsing issues
    }
    return 'INR';
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [specialFilter, setSpecialFilter] = useState<'none' | 'new-in' | 'bridal'>('none');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [promoCode, setPromoCode] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENCY_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (specialFilter === 'new-in' && !product.isNewIn) return false;
      if (specialFilter === 'bridal' && !product.isBridal) return false;
      if (specialFilter === 'none' && selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (query) {
        const haystack = `${product.name} ${product.subtitle} ${product.fabric} ${product.categoryLabel} ${product.printMotif}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    }
    return list;
  }, [selectedCategory, specialFilter, searchQuery, sortBy]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const handleNavigateFilter = (filter: NavFilter) => {
    if (filter.type === 'category') {
      setSpecialFilter('none');
      setSelectedCategory(filter.value);
    } else if (filter.type === 'new-in') {
      setSpecialFilter('new-in');
      setSelectedCategory('all');
    } else if (filter.type === 'bridal') {
      setSpecialFilter('bridal');
      setSelectedCategory('all');
    }
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from saved wardrobe' : 'Saved to your wardrobe');
      return next;
    });
  };

  const handleAddToCart = (
    product: Product,
    quantity: number,
    selectedSize: string,
    customMeasurements?: CustomMeasurements
  ) => {
    setCartItems((prev) => {
      const matchIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          !item.customMeasurements &&
          !customMeasurements
      );
      if (matchIdx > -1) {
        const copy = [...prev];
        copy[matchIdx] = {
          ...copy[matchIdx],
          quantity: copy[matchIdx].quantity + quantity,
        };
        return copy;
      }
      return [...prev, { product, quantity, selectedSize, customMeasurements }];
    });
    showToast(`Added ${product.name} to your bag`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, 1, product.sizes[0] || 'Free Size');
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleOrderConfirmed = (_receipt: OrderReceipt) => {
    setCartItems([]);
    setPromoCode('');
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141413]">
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-[#141413] text-[#FAF8F5] px-5 py-3.5 border border-[#3F3D3A] shadow-lg flex items-center gap-3"
        >
          <Check className="w-4 h-4 text-[#C7A254] shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-2 text-xs font-medium text-[#C7A254] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}

      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateFilter={handleNavigateFilter}
      />

      <main className="flex-grow">
        <Hero
          onExploreCollection={() => {
            setSpecialFilter('none');
            setSelectedCategory('all');
            scrollToCollection();
          }}
          onViewBridal={() => {
            setSpecialFilter('bridal');
            setSelectedCategory('all');
            scrollToCollection();
          }}
        />

        <CollectionCatalog
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          specialFilter={specialFilter}
          onSetSpecialFilter={setSpecialFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          currency={currency}
          onCurrencyChange={setCurrency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />

        <AtelierStory
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          onFilterBridal={() => {
            setSpecialFilter('bridal');
            setSelectedCategory('all');
            scrollToCollection();
          }}
        />
      </main>

      <Footer
        onSelectCategory={(cat) => {
          setSpecialFilter('none');
          setSelectedCategory(cat);
        }}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        currency={currency}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currency={currency}
        promoCode={promoCode}
        onApplyPromoCode={setPromoCode}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        onExploreProducts={scrollToCollection}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        products={wishlistProducts}
        currency={currency}
        onRemoveWishlist={handleToggleWishlist}
        onSelectProduct={setSelectedProduct}
        onQuickAdd={handleQuickAdd}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        currency={currency}
        promoCode={promoCode}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
}
