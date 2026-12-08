import React, { useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { formatAmount } from '../data/products';
import { CartItem, CurrencyCode } from '../types';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  promoCode: string;
  onApplyPromoCode: (code: string) => void;
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: () => void;
  onExploreProducts: () => void;
}

const FREE_SHIPPING_THRESHOLD_INR = 15000;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  promoCode,
  onApplyPromoCode,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onExploreProducts,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotalInr = items.reduce(
    (sum, item) => sum + item.product.priceInr * item.quantity,
    0
  );
  const discountInr = promoCode === 'CHENNAI10' ? Math.round(subtotalInr * 0.1) : 0;
  const afterDiscountInr = Math.max(0, subtotalInr - discountInr);
  const qualifiesFreeShipping = afterDiscountInr >= FREE_SHIPPING_THRESHOLD_INR || items.length === 0;
  const shippingInr = qualifiesFreeShipping ? 0 : 750;
  const totalInr = afterDiscountInr + shippingInr;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - afterDiscountInr);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromoCode('');
      setPromoFeedback(null);
      return;
    }
    if (cleaned === 'CHENNAI10') {
      onApplyPromoCode('CHENNAI10');
      setPromoFeedback('Atelier privilege code CHENNAI10 applied (10% off).');
    } else {
      setPromoFeedback('Try code CHENNAI10 for 10% off your order.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E6E0D6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6E0D6] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#141413]">
              Your Shopping Bag
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
              {items.reduce((acc, i) => acc + i.quantity, 0)} pieces selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 flex items-center justify-center text-[#141413] hover:text-[#8C1D2D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#F3EFE9] border-b border-[#E6E0D6] text-xs text-[#44403C]">
            {qualifiesFreeShipping ? (
              <span>You have unlocked complimentary express courier shipping.</span>
            ) : (
              <span>
                Add {formatAmount(remainingForFreeShipping, currency)} more for complimentary express shipping.
              </span>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#141413]">Your bag is empty</p>
              <p className="mt-2 text-sm text-[#57534E]">
                Discover our hand-printed silk sarees, resort kaftans, and Chanderi kurta sets.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreProducts();
                }}
                className="mt-6 px-6 py-3 bg-[#141413] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#8C1D2D] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${idx}`}
                className="flex gap-4 pb-6 border-b border-[#E6E0D6] last:border-b-0"
              >
                <div className="w-20 aspect-[3/4] bg-[#F3EFE9] border border-[#E6E0D6] shrink-0 overflow-hidden">
                  <ProductVisual product={item.product} hoverZoom={false} />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#141413] leading-snug">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1 text-[#78716C] hover:text-[#8C1D2D] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      Size: {item.selectedSize} · {item.product.fabric}
                    </p>
                    {item.customMeasurements && (
                      <p className="text-[11px] text-[#8C1D2D] mt-1">
                        Custom: Bust {item.customMeasurements.bust}&quot;, Waist {item.customMeasurements.waist}&quot;
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center border border-[#D6CFC5] bg-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <p className="text-sm font-medium text-[#141413] tabular-nums">
                      {formatAmount(item.product.priceInr * item.quantity, currency)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E6E0D6] bg-[#FFFFFF]">
            <form onSubmit={handlePromoSubmit} className="flex gap-2 mb-4">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Privilege code (try CHENNAI10)"
                aria-label="Privilege promo code"
                className="flex-1 px-3 py-2 bg-[#FAF8F5] border border-[#D6CFC5] text-xs text-[#141413]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#F3EFE9] text-[#141413] text-xs font-medium hover:bg-[#E8E1D6] cursor-pointer whitespace-nowrap"
              >
                Apply
              </button>
            </form>
            {promoFeedback && (
              <p className="text-xs text-[#8C1D2D] mb-3">{promoFeedback}</p>
            )}

            <div className="space-y-2 text-sm text-[#44403C]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#141413]">
                  {formatAmount(subtotalInr, currency)}
                </span>
              </div>
              {discountInr > 0 && (
                <div className="flex justify-between text-[#8C1D2D]">
                  <span>Privilege Discount (10%)</span>
                  <span className="tabular-nums">-{formatAmount(discountInr, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="tabular-nums">
                  {shippingInr === 0 ? 'Complimentary' : formatAmount(shippingInr, currency)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E6E0D6] flex justify-between font-semibold text-[#141413]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatAmount(totalInr, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="mt-5 w-full py-3.5 bg-[#8C1D2D] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#701522] transition-colors cursor-pointer min-h-[44px]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
