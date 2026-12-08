import React, { useState } from 'react';
import { X } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: 'XS', uk: '6', bustIn: '32', waistIn: '26', hipIn: '35' },
  { size: 'S', uk: '8', bustIn: '34', waistIn: '28', hipIn: '37' },
  { size: 'M', uk: '10', bustIn: '36', waistIn: '30', hipIn: '39' },
  { size: 'L', uk: '12', bustIn: '38', waistIn: '32', hipIn: '41' },
  { size: 'XL', uk: '14', bustIn: '40', waistIn: '34', hipIn: '43' },
  { size: 'XXL', uk: '16', bustIn: '42', waistIn: '36', hipIn: '45' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  if (!isOpen) return null;

  const formatMeasure = (inches: string) => {
    const val = Number(inches);
    if (unit === 'cm') return `${Math.round(val * 2.54)}`;
    return inches;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chennai Shoppers Size and Measurement Guide"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF8F5] border border-[#E6E0D6] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E0D6]">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Atelier Fit Standard
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#141413] mt-1">
              Size & Measurement Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="w-10 h-10 flex items-center justify-center text-[#141413] hover:text-[#8C1D2D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs text-[#57534E]">
            Garment body measurements shown below. Sarees include 5.5m drape + 0.85m unstitched/tailored blouse fabric.
          </p>
          <div className="flex border border-[#D6CFC5] bg-[#FFFFFF] shrink-0">
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                unit === 'in' ? 'bg-[#141413] text-[#FAF8F5]' : 'text-[#44403C]'
              }`}
            >
              Inches
            </button>
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                unit === 'cm' ? 'bg-[#141413] text-[#FAF8F5]' : 'text-[#44403C]'
              }`}
            >
              CM
            </button>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto border border-[#E6E0D6] bg-[#FFFFFF]">
          <table className="w-full text-left text-sm tabular-nums">
            <thead className="bg-[#F3EFE9] text-xs uppercase tracking-wider text-[#57534E]">
              <tr>
                <th className="px-4 py-3 font-medium">Size</th>
                <th className="px-4 py-3 font-medium">UK</th>
                <th className="px-4 py-3 font-medium">Bust ({unit})</th>
                <th className="px-4 py-3 font-medium">Waist ({unit})</th>
                <th className="px-4 py-3 font-medium">Hips ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E0D6]">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size}>
                  <td className="px-4 py-3 font-semibold text-[#141413]">{row.size}</td>
                  <td className="px-4 py-3 text-[#44403C]">{row.uk}</td>
                  <td className="px-4 py-3 text-[#44403C]">{formatMeasure(row.bustIn)}</td>
                  <td className="px-4 py-3 text-[#44403C]">{formatMeasure(row.waistIn)}</td>
                  <td className="px-4 py-3 text-[#44403C]">{formatMeasure(row.hipIn)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#57534E]">
          Need a bespoke length or custom blouse cut? Select <strong className="text-[#141413]">Custom Tailoring</strong> on any product page to enter your exact measurements at no extra atelier fee.
        </p>
      </div>
    </div>
  );
};
