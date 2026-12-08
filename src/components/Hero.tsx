import React, { useState } from 'react';
import { HERO_CAMPAIGN_IMAGE } from '../data/products';

interface HeroProps {
  onExploreCollection: () => void;
  onViewBridal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCollection, onViewBridal }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-[#E6E0D6]">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 bg-[#F3EFE9] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-24 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.16em] text-[#57534E]">
            Chennai Atelier · Festive & Resort Edit
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] font-semibold text-[#141413] text-balance mt-4">
            Heritage Prints, Modern Silhouettes
          </h1>

          <p className="mt-5 text-[15px] leading-relaxed text-[#44403C] max-w-md">
            From iconic sarees and effortless kaftans to elevated kurta sets and everything in between — handcrafted in Chennai with contemporary South Indian motifs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExploreCollection}
              className="px-7 py-3.5 bg-[#8C1D2D] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#701522] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              Explore the Collection
            </button>

            <button
              type="button"
              onClick={onViewBridal}
              className="text-sm font-medium text-[#141413] underline underline-offset-4 hover:text-[#8C1D2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              View Bridal Edit
            </button>
          </div>
        </div>

        {/* Right Full-Height Campaign Media */}
        <div className="lg:col-span-7 relative bg-[#E8E1D6] min-h-[300px] sm:min-h-[440px] lg:min-h-[580px] overflow-hidden">
          {!imgError ? (
            <img
              src={HERO_CAMPAIGN_IMAGE}
              alt="Chennai Shoppers model walking through a sunlit Chettinad courtyard wearing a crimson and gold printed silk saree"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full lg:h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#F3EFE9] to-[#E6DDD0]">
              <p className="font-display text-3xl text-[#141413]">Chennai Shoppers</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#57534E]">
                The Madras Heritage Print Campaign
              </p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
          />
          <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-[#FAF8F5] tracking-wide">
            <span>Look 01 · Chettinad Courtyard Campaign</span>
            <span>Nungambakkam Flagship</span>
          </div>
        </div>
      </div>

      {/* 4-Column House Assurances Strip */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E0D6] border-b border-[#E6E0D6] bg-[#FFFFFF]">
        <div className="px-6 py-5">
          <p className="text-xs uppercase tracking-[0.12em] text-[#8C1D2D] font-semibold">
            01. Handcrafted in Chennai
          </p>
          <p className="mt-1 text-sm text-[#44403C]">
            Small-batch hand-block & gold-foil silk prints
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="text-xs uppercase tracking-[0.12em] text-[#8C1D2D] font-semibold">
            02. Ready-to-Ship Drops
          </p>
          <p className="mt-1 text-sm text-[#44403C]">
            48-hour dispatch on signature sarees & kaftans
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="text-xs uppercase tracking-[0.12em] text-[#8C1D2D] font-semibold">
            03. Bespoke Tailoring
          </p>
          <p className="mt-1 text-sm text-[#44403C]">
            Custom blouse, kurta & lehenga measurements
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="text-xs uppercase tracking-[0.12em] text-[#8C1D2D] font-semibold">
            04. Worldwide Express
          </p>
          <p className="mt-1 text-sm text-[#44403C]">
            Tracked insured delivery across 35+ countries
          </p>
        </div>
      </div>
    </section>
  );
};
