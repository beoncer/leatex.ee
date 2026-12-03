'use client';

import React, { useState } from 'react';
import { ProductBadge, BadgeType } from './ProductBadge';

interface Product {
  id: string;
  name: string;
  description: string;
  material?: string;
  sizes?: string[];
  colors?: string[];
  badges?: string[];
  type: string;
  base_price: number;
  color_images?: Record<string, string>;
  main_color?: string;
  size_multipliers?: Record<string, number>;
  priority?: number;
}

interface ProductTechnicalDetailsProps {
  product: Product;
}

const ProductTechnicalDetails: React.FC<ProductTechnicalDetailsProps> = ({ product }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const getColorLabel = (colorValue: string) => {
    const colorValueLower = colorValue.toLowerCase();
    
    return colorValueLower === 'naturalne' ? 'Naturalne' :
      colorValueLower === 'punane' ? 'Punane' :
      colorValueLower === 'must' ? 'Must' :
      colorValueLower === 'valge' ? 'Valge' :
      colorValueLower === 'hall' ? 'Hall' :
      colorValueLower === 'roosa' ? 'Roosa' :
      colorValueLower === 'lilla' ? 'Lilla' :
      colorValueLower === 'royal_sinine' ? 'Royal sinine' :
      colorValueLower === 'taevasinine' ? 'Taevasinine' :
      colorValueLower === 'tume_sinine' ? 'Tume sinine' :
      colorValueLower === 'hele_roheline' ? 'Hele roheline' :
      colorValueLower === 'tume_roheline' ? 'Tume roheline' :
      colorValueLower === 'kollane' ? 'Kollane' :
      colorValueLower === 'pehme_kollane' ? 'Pehme kollane' :
      colorValueLower === 'oranz' ? 'Oranž' :
      colorValueLower === 'granate' ? 'Granate' : colorValue;
  };

  const hasDetails = product.material || 
                    (product.sizes && product.sizes.length > 0) || 
                    (product.colors && product.colors.length > 0) || 
                    (product.badges && product.badges.length > 0);

  if (!hasDetails) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-line bg-canvas p-4 md:p-5">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <h3 className="text-base font-semibold text-ink sm:text-lg">
          Tehnilised andmed
        </h3>
        <svg
          className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-3">
          {product.material && (
            <div className="flex items-start gap-3">
              <span className="min-w-[100px] text-sm font-medium text-ink">Materjal:</span>
              <span className="rounded-lg border border-line bg-white px-2.5 py-1 text-sm text-ink-soft">
                {product.material}
              </span>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="flex items-start gap-3">
              <span className="min-w-[100px] text-sm font-medium text-ink">Suurused:</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, index) => (
                  <span
                    key={index}
                    className="rounded-lg border border-line bg-white px-2.5 py-1 text-sm text-ink-soft"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div className="flex items-start gap-3">
              <span className="min-w-[100px] text-sm font-medium text-ink">Värvid:</span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color, index) => (
                  <span
                    key={index}
                    className="rounded-lg border border-line bg-white px-2.5 py-1 text-sm text-ink-soft"
                  >
                    {getColorLabel(color)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.badges && product.badges.length > 0 && (
            <div className="flex items-start gap-3">
              <span className="min-w-[100px] text-sm font-medium text-ink">Märgised:</span>
              <div className="flex flex-wrap gap-2">
                {product.badges.map((badge, index) => (
                  <ProductBadge key={index} type={badge as BadgeType} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductTechnicalDetails;
