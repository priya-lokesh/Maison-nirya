import React from 'react';
import { CLIENT_STORIES } from '../data/products';

interface AtelierStoryProps {
  onOpenSizeGuide: () => void;
  onFilterBridal: () => void;
}

const PRINT_ARCHIVE = [
  {
    name: 'Coromandel Palm',
    origin: 'Gold-foil stamped organza',
    swatch: '#8C1D2D',
    accent: '#C7A254',
  },
  {
    name: 'Mylapore Hibiscus',
    origin: 'Hand-drawn botanical crepe',
    swatch: '#1D5C43',
    accent: '#FAF6EE',
  },
  {
    name: 'Gopuram Zari',
    origin: 'Architectural temple weave',
    swatch: '#1F2A54',
    accent: '#C7A254',
  },
  {
    name: 'Chettinad Poppy',
    origin: 'Hand-carved wooden block',
    swatch: '#B44332',
    accent: '#F3EFE9',
  },
];

export const AtelierStory: React.FC<AtelierStoryProps> = ({
  onOpenSizeGuide,
  onFilterBridal,
}) => {
  return (
    <section className="bg-[#F3EFE9] border-y border-[#E6E0D6]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        {/* 2-Column Craft & Motif Archive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8C1D2D] font-medium">
              The Chennai Atelier · Nungambakkam
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] mt-3 text-balance">
              Rooted in South Indian Craft, Cut for Today
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#44403C]">
              Every Chennai Shoppers garment begins on paper at our Khader Nawaz Khan Road studio. We pair joyous, statement-making motifs — Chettinad blooms, temple arches, and coastal palms — with breathable handloom Chanderi, mulberry raw silk, and weightless organza.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#44403C]">
              Whether you are dressing for a seaside cocktail hour or a four-day wedding celebration, each piece is finished with French seams, soft mulmul linings, and complimentary bespoke blouse or hemline adjustments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onFilterBridal}
                className="px-6 py-3 bg-[#141413] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#8C1D2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                Explore Bridal Trousseau
              </button>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="text-sm font-medium text-[#141413] underline underline-offset-4 hover:text-[#8C1D2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                View Size & Measurement Guide
              </button>
            </div>
          </div>

          {/* Right: 2x2 Signature Print Motif Swatches */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PRINT_ARCHIVE.map((print, idx) => (
              <div
                key={print.name}
                className="bg-[#FFFFFF] border border-[#E6E0D6] p-6 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-medium text-[#57534E] tabular-nums">
                    0{idx + 1}. Motif
                  </span>
                  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
                    <rect width="48" height="48" fill={print.swatch} />
                    <circle cx="24" cy="24" r="13" fill="none" stroke={print.accent} strokeWidth="1.5" />
                    <path
                      d="M24,13 L27,21 L35,24 L27,27 L24,35 L21,27 L13,24 L21,21 Z"
                      fill={print.accent}
                    />
                  </svg>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-semibold text-[#141413]">
                    {print.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#57534E]">{print.origin}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Adjacent Client Testimonials */}
        <div className="mt-16 pt-14 border-t border-[#DED6CA]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#57534E]">
                Client Notes
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] mt-1">
                Worn Across Celebrations
              </h3>
            </div>
            <p className="text-xs text-[#57534E]">
              4.9 / 5 average fit rating across 640+ custom & ready-to-ship orders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_STORIES.map((story) => (
              <blockquote
                key={story.author}
                className="bg-[#FFFFFF] border border-[#E6E0D6] p-6 flex flex-col justify-between"
              >
                <p className="text-sm leading-relaxed text-[#292524]">
                  “{story.quote}”
                </p>
                <footer className="mt-5 pt-4 border-t border-[#F0EAE0]">
                  <p className="text-sm font-semibold text-[#141413]">{story.author}</p>
                  <p className="text-xs text-[#57534E] mt-0.5">{story.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
