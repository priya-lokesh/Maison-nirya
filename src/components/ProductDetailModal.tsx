import React, { useEffect, useState } from 'react';
import { Heart, Minus, Plus, X } from 'lucide-react';
import { formatPrice } from '../data/products';
import { CurrencyCode, CustomMeasurements, Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onOpenSizeGuide: () => void;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    selectedSize: string,
    customMeasurements?: CustomMeasurements
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onOpenSizeGuide,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [measurements, setMeasurements] = useState<CustomMeasurements>({
    bust: '',
    waist: '',
    hips: '',
    length: '',
    notes: '',
  });
  const [measurementError, setMeasurementError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'Free Size');
      setQuantity(1);
      setMeasurements({ bust: '', waist: '', hips: '', length: '', notes: '' });
      setMeasurementError(null);
    }
  }, [product]);

  if (!product) return null;

  const isCustom = selectedSize === 'Custom Tailoring';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCustom && (!measurements.bust.trim() || !measurements.waist.trim())) {
      setMeasurementError('Please enter at least your Bust and Waist measurements in inches.');
      return;
    }
    setMeasurementError(null);
    onAddToCart(
      product,
      quantity,
      selectedSize,
      isCustom ? measurements : undefined
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF8F5] border border-[#E6E0D6] grid grid-cols-1 lg:grid-cols-12 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#FAF8F5] border border-[#E6E0D6] flex items-center justify-center text-[#141413] hover:text-[#8C1D2D] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Contiguous Visual Column */}
        <div className="lg:col-span-6 bg-[#F3EFE9] lg:sticky lg:top-0">
          <div className="aspect-[3/4] w-full h-full">
            <ProductVisual product={product} hoverZoom={false} />
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center flex-wrap gap-2 text-xs uppercase tracking-[0.12em] text-[#57534E]">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.fabric}</span>
              {product.availabilityTag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8C1D2D] font-medium">{product.availabilityTag}</span>
                </>
              )}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] mt-2 leading-tight">
              {product.name}
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">{product.subtitle}</p>

            <div className="mt-5 pb-5 border-b border-[#E6E0D6] flex items-baseline justify-between gap-4">
              <span className="text-2xl font-medium text-[#141413] tabular-nums">
                {formatPrice(product.priceInr, product.priceUsd, currency)}
              </span>
              <span className="text-xs text-[#57534E]">{product.dispatchWindow}</span>
            </div>

            {/* Color & Print Swatch */}
            <div className="mt-5 flex items-center gap-3 text-sm text-[#44403C]">
              <span
                className="w-4 h-4 rounded-full border border-[#D6CFC5] shrink-0"
                style={{ backgroundColor: product.colorHex }}
              />
              <span>
                <strong className="font-medium text-[#141413]">Shade:</strong> {product.colorName}
              </span>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#141413]">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-xs text-[#8C1D2D] underline underline-offset-4 hover:text-[#141413] cursor-pointer"
                >
                  Size & Measurement Guide
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                        active
                          ? 'bg-[#141413] text-[#FAF8F5] border-[#141413]'
                          : 'bg-[#FFFFFF] text-[#141413] border-[#D6CFC5] hover:border-[#141413]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Tailoring Inputs */}
            {isCustom && (
              <div className="mt-5 p-4 bg-[#F3EFE9] border border-[#DED6CA]">
                <p className="text-xs uppercase tracking-[0.1em] font-medium text-[#141413] mb-3">
                  Atelier Custom Measurements (Inches)
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Bust (in) *"
                    value={measurements.bust}
                    onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
                    className="px-3 py-2 bg-[#FFFFFF] border border-[#D6CFC5] text-xs text-[#141413]"
                  />
                  <input
                    type="text"
                    placeholder="Waist (in) *"
                    value={measurements.waist}
                    onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                    className="px-3 py-2 bg-[#FFFFFF] border border-[#D6CFC5] text-xs text-[#141413]"
                  />
                  <input
                    type="text"
                    placeholder="Hips (in)"
                    value={measurements.hips}
                    onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                    className="px-3 py-2 bg-[#FFFFFF] border border-[#D6CFC5] text-xs text-[#141413]"
                  />
                  <input
                    type="text"
                    placeholder="Garment Length (in)"
                    value={measurements.length}
                    onChange={(e) => setMeasurements({ ...measurements, length: e.target.value })}
                    className="px-3 py-2 bg-[#FFFFFF] border border-[#D6CFC5] text-xs text-[#141413]"
                  />
                </div>
                {measurementError && (
                  <p className="mt-2 text-xs text-[#8C1D2D] font-medium">{measurementError}</p>
                )}
              </div>
            )}

            {/* Quantity & Actions */}
            <div className="mt-6 flex flex-wrap sm:flex-nowrap items-center gap-3">
              <div className="flex items-center border border-[#D6CFC5] bg-[#FFFFFF] h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="submit"
                className="flex-1 h-12 px-6 bg-[#8C1D2D] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#701522] transition-colors whitespace-nowrap cursor-pointer"
              >
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from saved' : 'Save piece'}
                className="w-12 h-12 border border-[#D6CFC5] bg-[#FFFFFF] flex items-center justify-center text-[#141413] hover:border-[#141413] cursor-pointer shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${isWishlisted ? 'fill-[#8C1D2D] text-[#8C1D2D]' : ''}`}
                />
              </button>
            </div>

            {/* Description & Care */}
            <div className="mt-8 pt-6 border-t border-[#E6E0D6] space-y-4 text-sm text-[#44403C]">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#141413] mb-1">
                  The Print & Craft
                </p>
                <p className="leading-relaxed">{product.description}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#141413] mb-1">
                  Fabric & Care
                </p>
                <p className="leading-relaxed">
                  {product.fabric} · Print Motif: {product.printMotif}. {product.careInstructions}
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
