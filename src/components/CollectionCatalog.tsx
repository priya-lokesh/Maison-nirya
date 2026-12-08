import React from 'react';
import { Heart, Search } from 'lucide-react';
import { CATEGORIES, formatPrice } from '../data/products';
import { CategoryId, CurrencyCode, Product, SortOption } from '../types';
import { ProductVisual } from './ProductVisual';

interface CollectionCatalogProps {
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  specialFilter: 'none' | 'new-in' | 'bridal';
  onSetSpecialFilter: (filter: 'none' | 'new-in' | 'bridal') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onOpenWishlist: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const CollectionCatalog: React.FC<CollectionCatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  specialFilter,
  onSetSpecialFilter,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  currency,
  onCurrencyChange,
  wishlistIds,
  onToggleWishlist,
  onOpenWishlist,
  onSelectProduct,
  onQuickAdd,
}) => {
  return (
    <section id="collection" className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E6E0D6]">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#57534E]">
            The Couture Edit · Season 2026
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] mt-2 text-balance">
            Signature Silhouettes & Prints
          </h2>
        </div>

        {/* Utility Controls: Search, Sort, Currency, Wishlist */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:flex-initial min-w-[210px]">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search sarees, kaftans, silk..."
              aria-label="Search collection"
              className="w-full pl-9 pr-3 py-2 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413] placeholder:text-[#78716C] min-h-[40px]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort products"
            className="px-3 py-2 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413] min-h-[40px] cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <div
            role="group"
            aria-label="Select currency"
            className="flex items-center border border-[#D6CFC5] bg-[#FFFFFF] min-h-[40px]"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('INR')}
              className={`px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currency === 'INR'
                  ? 'bg-[#141413] text-[#FAF8F5]'
                  : 'text-[#44403C] hover:text-[#141413]'
              }`}
            >
              INR ₹
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              className={`px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currency === 'USD'
                  ? 'bg-[#141413] text-[#FAF8F5]'
                  : 'text-[#44403C] hover:text-[#141413]'
              }`}
            >
              USD $
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenWishlist}
            className="px-3.5 py-2 border border-[#D6CFC5] bg-[#FFFFFF] text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] tabular-nums cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 text-[#8C1D2D]" />
            <span>Saved ({wishlistIds.length})</span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = specialFilter === 'none' && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSetSpecialFilter('none');
                  onSelectCategory(cat.id);
                }}
                className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  isActive
                    ? 'bg-[#141413] text-[#FAF8F5]'
                    : 'bg-[#F3EFE9] text-[#44403C] hover:bg-[#E8E1D6] hover:text-[#141413]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onSetSpecialFilter(specialFilter === 'new-in' ? 'none' : 'new-in')}
            className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
              specialFilter === 'new-in'
                ? 'bg-[#8C1D2D] text-[#FAF8F5]'
                : 'bg-[#F3EFE9] text-[#8C1D2D] hover:bg-[#E8E1D6]'
            }`}
          >
            New In
          </button>

          <button
            type="button"
            onClick={() => onSetSpecialFilter(specialFilter === 'bridal' ? 'none' : 'bridal')}
            className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
              specialFilter === 'bridal'
                ? 'bg-[#8C1D2D] text-[#FAF8F5]'
                : 'bg-[#F3EFE9] text-[#8C1D2D] hover:bg-[#E8E1D6]'
            }`}
          >
            Bridal Trousseau
          </button>
        </div>

        <p className="text-xs text-[#57534E] tabular-nums">
          Showing {products.length} {products.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="py-20 text-center border border-[#E6E0D6] bg-[#FFFFFF]">
          <p className="font-display text-2xl text-[#141413]">No pieces match your selection</p>
          <p className="mt-2 text-sm text-[#57534E]">
            Try clearing your search term or switching back to all silhouettes.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSetSpecialFilter('none');
              onSelectCategory('all');
            }}
            className="mt-6 px-6 py-2.5 bg-[#141413] text-[#FAF8F5] text-xs font-medium tracking-wide uppercase hover:bg-[#8C1D2D] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const isSaved = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Uniform 3:4 Image Surface */}
                <div className="relative aspect-[3/4] bg-[#F3EFE9] overflow-hidden border border-[#E6E0D6]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="w-full h-full block text-left cursor-pointer"
                  >
                    <ProductVisual product={product} />
                  </button>

                  {/* Wishlist Toggle */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
                    className="absolute top-3 right-3 w-10 h-10 bg-[#FAF8F5]/90 backdrop-blur-sm flex items-center justify-center text-[#141413] hover:text-[#8C1D2D] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${isSaved ? 'fill-[#8C1D2D] text-[#8C1D2D]' : ''}`}
                    />
                  </button>

                  {/* Quick Actions Strip */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="flex-1 py-2.5 bg-[#FAF8F5]/95 text-[#141413] text-xs font-medium tracking-wide hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="flex-1 py-2.5 bg-[#141413]/95 text-[#FAF8F5] text-xs font-medium tracking-wide hover:bg-[#8C1D2D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>

                {/* Clean Metadata & Price */}
                <div className="pt-4 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center flex-wrap gap-1.5 text-xs uppercase tracking-[0.08em] text-[#57534E]">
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

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-1.5 text-left block cursor-pointer"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#141413] leading-snug group-hover:text-[#8C1D2D] transition-colors">
                        {product.name}
                      </h3>
                    </button>
                  </div>

                  <p className="mt-2 text-[15px] font-medium text-[#141413] tabular-nums">
                    {formatPrice(product.priceInr, product.priceUsd, currency)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
