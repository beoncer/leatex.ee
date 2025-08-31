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
    <div className="bg-gray-50 rounded-lg p-4 mt-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-left"
      >
        <h3 className="text-lg font-semibold text-gray-900">
          Tehnilised andmed
        </h3>
        {isExpanded ? (
          <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        ) : (
          <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-3">
          {product.material && (
            <div className="flex items-start">
              <span className="font-medium text-gray-700 min-w-[100px]">Materjal:</span>
              <span className="bg-white px-2 py-1 rounded text-sm border">
                {product.material}
              </span>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="flex items-start">
              <span className="font-medium text-gray-700 min-w-[100px]">Suurused:</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, index) => (
                  <span
                    key={index}
                    className="bg-white px-2 py-1 rounded text-sm border"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div className="flex items-start">
              <span className="font-medium text-gray-700 min-w-[100px]">Värvid:</span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color, index) => (
                  <span
                    key={index}
                    className="bg-white px-2 py-1 rounded text-sm border"
                  >
                    {getColorLabel(color)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.badges && product.badges.length > 0 && (
            <div className="flex items-start">
              <span className="font-medium text-gray-700 min-w-[100px]">Märgised:</span>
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
