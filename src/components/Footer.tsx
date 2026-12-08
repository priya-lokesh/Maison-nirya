import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenSizeGuide: () => void;
  onOpenWishlist: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenSizeGuide,
  onOpenWishlist,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToCollection = (cat: CategoryId) => {
    onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141413] text-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
        {/* Newsletter + Brand Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#292826]">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[0.14em] uppercase">
              Chennai Shoppers
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#D6D3D1] max-w-md">
              From iconic sarees and effortless kaftans to elevated kurta sets and everything in between. Designed in Chennai, worn worldwide.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C7A254]">
              Get Me On The List
            </p>
            <h3 className="font-display text-2xl font-semibold mt-1.5">
              Private Trunk Shows & Limited Print Drops
            </h3>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2.5 px-4 py-3 bg-[#1E1D1B] border border-[#3F3D3A] text-sm text-[#FAF8F5]">
                <Check className="w-4 h-4 text-[#C7A254]" />
                <span>You are on the Chennai Shoppers private preview list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex flex-col sm:flex-row gap-3 max-w-lg"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for private preview list"
                  className="flex-1 px-4 py-3 bg-[#1E1D1B] border border-[#3F3D3A] text-sm text-[#FAF8F5] placeholder:text-[#A8A29E] min-h-[44px]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#8C1D2D] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#A62538] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  Join List
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 3 Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-12 text-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mb-4">
              Flagship Atelier
            </p>
            <p className="text-[#E7E5E4] leading-relaxed">
              No. 18, Khader Nawaz Khan Road<br />
              Nungambakkam, Chennai 600006<br />
              Tamil Nadu, India
            </p>
            <p className="mt-3 text-xs text-[#A8A29E]">
              Monday – Saturday · 11:00 AM to 8:00 PM IST<br />
              concierge@chennaishoppers.in
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mb-4">
              Collections
            </p>
            <ul className="space-y-2.5 text-[#E7E5E4]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('sarees')}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Hand-Printed Sarees
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('kaftans')}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Silk Resort Kaftans
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('kurta-sets')}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Chanderi Kurta Sets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('lehengas')}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Festive & Bridal Lehengas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('menswear')}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Menswear Bandhgalas
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mb-4">
              Client Care
            </p>
            <ul className="space-y-2.5 text-[#E7E5E4]">
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Size & Custom Tailoring Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWishlist}
                  className="hover:text-[#C7A254] transition-colors cursor-pointer"
                >
                  Saved Wardrobe Pieces
                </button>
              </li>
              <li>
                <span className="text-[#D6D3D1]">
                  Complimentary Alterations on Bridal Orders
                </span>
              </li>
              <li>
                <span className="text-[#D6D3D1]">
                  14-Day Exchange on Ready-to-Ship Garments
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 border-t border-[#292826] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>© 2026 Chennai Shoppers. Handcrafted Contemporary Indian Fashion.</p>
          <p>Prices inclusive of applicable GST within India.</p>
        </div>
      </div>
    </footer>
  );
};
