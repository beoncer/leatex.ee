'use client';

import React from 'react';
import { getFiUi, isLocalizedMarket } from '@/lib/market';

interface ColorPickerProps {
  selectedColor: string | null;
  colors: string[];
  onColorSelect: (color: string) => void;
  colorLabels?: Record<string, string>;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  selectedColor,
  colors = [],
  onColorSelect,
  colorLabels,
}) => {
  // Color mapping function (same as design-styles-reference)
  const getColorStyle = (colorValue: string) => {
    const colorValueLower = colorValue.toLowerCase();
    
    return colorValueLower === 'naturalne' ? '#F5F5DC' :
      colorValueLower === 'punane' ? '#FF0000' :
      colorValueLower === 'must' ? '#000000' :
      colorValueLower === 'valge' ? '#FFFFFF' :
      colorValueLower === 'hall' ? '#808080' :
      colorValueLower === 'roosa' ? '#FFC0CB' :
      colorValueLower === 'lilla' ? '#800080' :
      colorValueLower === 'royal_sinine' ? '#4169E1' :
      colorValueLower === 'taevasinine' ? '#87CEEB' :
      colorValueLower === 'tume_sinine' ? '#000080' :
      colorValueLower === 'hele_roheline' ? '#90EE90' :
      colorValueLower === 'tume_roheline' ? '#006400' :
      colorValueLower === 'kollane' ? '#FFFF00' :
      colorValueLower === 'pehme_kollane' ? '#F0E68C' :
      colorValueLower === 'oranz' ? '#FFA500' :
      colorValueLower === 'granate' ? '#800000' : '#CCCCCC';
  };

  // Get color label for display
  const getColorLabel = (colorValue: string) => {
    if (colorLabels?.[colorValue]) return colorLabels[colorValue];
    if (colorLabels?.[colorValue.toLowerCase()]) return colorLabels[colorValue.toLowerCase()];

    const colorValueLower = colorValue.toLowerCase();
    const fiLabels: Record<string, string> = {
      naturalne: 'Luonnonväri',
      punane: 'Punainen',
      must: 'Musta',
      valge: 'Valkoinen',
      hall: 'Harmaa',
      roosa: 'Vaaleanpunainen',
      lilla: 'Violetti',
      royal_sinine: 'Royal-sininen',
      taevasinine: 'Taivaansininen',
      tume_sinine: 'Tummansininen',
      hele_roheline: 'Vaaleanvihreä',
      tume_roheline: 'Tummanvihreä',
      kollane: 'Keltainen',
      pehme_kollane: 'Pehmeä keltainen',
      oranz: 'Oranssi',
      granate: 'Granaatinpunainen',
    }
    if (isLocalizedMarket() && fiLabels[colorValueLower]) return fiLabels[colorValueLower]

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

  if (!colors.length) {
    return null; // Don't render if no colors available
  }

  return (
    <div>
      <label className="field-label" htmlFor="product-color">
        {isLocalizedMarket() ? getFiUi().product.color : 'Värv'}
      </label>
      <select
        id="product-color"
        value={selectedColor || ''}
        onChange={(e) => onColorSelect(e.target.value)}
        className="field-input"
      >
        <option value="">{isLocalizedMarket() ? getFiUi().product.chooseColor : 'Vali värv'}</option>
        {colors.map((color) => (
          <option key={color} value={color}>
            {getColorLabel(color)}
          </option>
        ))}
      </select>

      <div className="mt-2.5 flex flex-wrap gap-2">
        {colors.map((color) => {
          const isSelected = selectedColor === color;
          return (
            <button
              key={color}
              type="button"
              onClick={() => onColorSelect(color)}
              className={`h-7 w-7 rounded-full border transition-colors ${
                isSelected
                  ? 'border-accent ring-2 ring-accent/30'
                  : 'border-line hover:border-accent/40'
              }`}
              style={{ backgroundColor: getColorStyle(color) }}
              title={getColorLabel(color)}
              aria-label={getColorLabel(color)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ColorPicker;
