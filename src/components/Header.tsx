import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CategoryId } from '../types';

export type NavFilter =
  | { type: 'category'; value: CategoryId }
  | { type: 'new-in' }
  | { type: 'bridal' };

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateFilter: (filter: NavFilter) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onNavigateFilter,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (filter: NavFilter) => {
    onNavigateFilter(filter);
    setMobileMenuOpen(false);
    const target = document.getElementById('collection');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E6E0D6]">
      {showAnnouncement && (
        <div className="bg-[#141413] text-[#FAF8F5] h-8 px-4 flex items-center justify-center relative text-xs tracking-wide">
          <p className="truncate pr-8 text-center">
            Complimentary Express Shipping Across India & Worldwide on Orders Over ₹15,000
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss shipping announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#D6D3D1] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateFilter({ type: 'category', value: 'all' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#141413] whitespace-nowrap shrink-0 uppercase"
        >
          Chennai Shoppers
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary collections"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#44403C]"
        >
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'new-in' })}
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New In
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'category', value: 'sarees' })}
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sarees
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'category', value: 'kaftans' })}
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kaftans
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'category', value: 'kurta-sets' })}
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kurta Sets
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'bridal' })}
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bridal
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#141413] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="px-5 py-2.5 bg-[#141413] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#8C1D2D] transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer min-h-[40px]"
          >
            Bag ({cartCount})
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile collections"
          className="md:hidden border-t border-[#E6E0D6] bg-[#FAF8F5] px-4 py-4 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'new-in' })}
            className="text-left py-2.5 px-2 text-sm font-medium text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
          >
            New In
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'category', value: 'sarees' })}
            className="text-left py-2.5 px-2 text-sm font-medium text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
          >
            Sarees
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'category', value: 'kaftans' })}
            className="text-left py-2.5 px-2 text-sm font-medium text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
          >
            Kaftans
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'category', value: 'kurta-sets' })}
            className="text-left py-2.5 px-2 text-sm font-medium text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
          >
            Kurta Sets
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ type: 'bridal' })}
            className="text-left py-2.5 px-2 text-sm font-medium text-[#141413] hover:bg-[#F3EFE9] cursor-pointer"
          >
            Bridal
          </button>
        </nav>
      )}
    </header>
  );
};
