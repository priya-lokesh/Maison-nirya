import React from 'react';
import { Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/products';
import { CurrencyCode, Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currency: CurrencyCode;
  onRemoveWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  products,
  currency,
  onRemoveWishlist,
  onSelectProduct,
  onQuickAdd,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved wardrobe pieces"
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E6E0D6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E6E0D6] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#141413]">
              Saved Wardrobe
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved wardrobe"
            className="w-10 h-10 flex items-center justify-center text-[#141413] hover:text-[#8C1D2D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {products.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#141413]">No saved pieces yet</p>
              <p className="mt-2 text-sm text-[#57534E]">
                Tap the heart icon on any saree, kaftan, or kurta set to curate your personal trousseau list.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-5 border-b border-[#E6E0D6] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="w-20 aspect-[3/4] bg-[#F3EFE9] border border-[#E6E0D6] shrink-0 overflow-hidden cursor-pointer"
                >
                  <ProductVisual product={product} hoverZoom={false} />
                </button>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#141413] leading-snug">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name} from saved`}
                        className="p-1 text-[#78716C] hover:text-[#8C1D2D] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
                      {formatPrice(product.priceInr, product.priceUsd, currency)}
                    </p>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onQuickAdd(product);
                        onClose();
                      }}
                      className="px-4 py-2 bg-[#141413] text-[#FAF8F5] text-xs font-medium tracking-wide hover:bg-[#8C1D2D] transition-colors cursor-pointer"
                    >
                      Move to Bag
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
