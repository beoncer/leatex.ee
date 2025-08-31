'use client';

import React from 'react';

interface ColorPickerProps {
  selectedColor: string | null;
  colors: string[];
  onColorSelect: (color: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  selectedColor,
  colors = [],
  onColorSelect,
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

  if (!colors.length) {
    return null; // Don't render if no colors available
  }

  return (
    <div className="space-y-2">
      <label className="text-gray-600 text-sm">Värv</label>
      <select 
        value={selectedColor || ""} 
        onChange={(e) => onColorSelect(e.target.value)}
        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
      >
        <option value="">Vali värv</option>
        {colors.map((color) => (
          <option key={color} value={color}>
            {getColorLabel(color)}
          </option>
        ))}
      </select>
      
      {/* Color preview thumbnails */}
      <div className="flex flex-wrap gap-2 mt-2">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => onColorSelect(color)}
            className={`w-6 h-6 rounded-full border border-gray-200 transition-all duration-200 ${
              selectedColor === color 
                ? 'ring-2 ring-[#ea384c] ring-offset-1' 
                : 'hover:ring-1 hover:ring-gray-300'
            }`}
            style={{ backgroundColor: getColorStyle(color) }}
            title={getColorLabel(color)}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPicker;
