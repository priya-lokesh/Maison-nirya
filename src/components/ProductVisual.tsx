import React, { useState } from 'react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  className?: string;
  hoverZoom?: boolean;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = '',
  hoverZoom = true,
}) => {
  const [imgError, setImgError] = useState(false);

  if (product.svgVariant === 'temple-stole') {
    return (
      <div
        className={`relative w-full h-full bg-[#EFE9DF] flex items-center justify-center p-6 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 360 480"
          role="img"
          aria-label={product.name}
          className={`w-full h-full drop-shadow-sm ${
            hoverZoom ? 'transition-transform duration-300 group-hover:scale-[1.03]' : ''
          }`}
        >
          <defs>
            <linearGradient id="stoleSilk" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF6EE" />
              <stop offset="55%" stopColor="#F2E9DA" />
              <stop offset="100%" stopColor="#E6D9C3" />
            </linearGradient>
            <linearGradient id="zariGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8A6A2E" />
              <stop offset="50%" stopColor="#C7A254" />
              <stop offset="100%" stopColor="#8A6A2E" />
            </linearGradient>
          </defs>

          {/* Silk Stole Silhouette */}
          <rect x="48" y="34" width="264" height="412" fill="url(#stoleSilk)" stroke="#D5C8B2" strokeWidth="1.5" />

          {/* Crimson Borders */}
          <rect x="48" y="34" width="264" height="58" fill="#8C1D2D" />
          <rect x="48" y="388" width="264" height="58" fill="#8C1D2D" />

          {/* Gold Zari Stripes */}
          <rect x="48" y="92" width="264" height="10" fill="url(#zariGold)" />
          <rect x="48" y="378" width="264" height="10" fill="url(#zariGold)" />
          <rect x="64" y="34" width="6" height="412" fill="url(#zariGold)" opacity="0.85" />
          <rect x="290" y="34" width="6" height="412" fill="url(#zariGold)" opacity="0.85" />

          {/* Temple Gopuram Triangles Top & Bottom */}
          {[78, 108, 138, 168, 198, 228, 258].map((x) => (
            <g key={`top-${x}`}>
              <polygon points={`${x},92 ${x + 15},62 ${x + 30},92`} fill="#C7A254" opacity="0.92" />
              <polygon points={`${x},388 ${x + 15},418 ${x + 30},388`} fill="#C7A254" opacity="0.92" />
            </g>
          ))}

          {/* Central Botanical Medallions */}
          {[165, 240, 315].map((cy) => (
            <g key={`motif-${cy}`} transform={`translate(180, ${cy})`}>
              <circle r="24" fill="none" stroke="#8C1D2D" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle r="16" fill="none" stroke="#9A7B3E" strokeWidth="1.5" />
              <path
                d="M0,-14 C5,-6 5,6 0,14 C-5,6 -5,-6 0,-14 Z M-14,0 C-6,-5 6,-5 14,0 C6,5 -6,5 -14,0 Z"
                fill="#8C1D2D"
              />
              <circle r="3.5" fill="#C7A254" />
            </g>
          ))}

          {/* Fine Fringe Lines */}
          {Array.from({ length: 19 }).map((_, idx) => {
            const x = 60 + idx * 13;
            return (
              <g key={`fringe-${x}`} stroke="#9A7B3E" strokeWidth="1.2">
                <line x1={x} y1="20" x2={x} y2="34" />
                <line x1={x} y1="446" x2={x} y2="460" />
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (!product.image || imgError) {
    return (
      <div
        className={`w-full h-full bg-[#EFE9DF] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div
          className="w-10 h-10 rounded-full border border-[#D6CDC0] mb-3"
          style={{ backgroundColor: product.colorHex }}
        />
        <p className="font-display text-lg text-[#141413]">{product.name}</p>
        <p className="mt-1 text-xs text-[#57534E]">{product.fabric}</p>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`w-full h-full object-cover object-top ${
        hoverZoom ? 'transition-transform duration-300 group-hover:scale-[1.03]' : ''
      } ${className}`}
    />
  );
};
