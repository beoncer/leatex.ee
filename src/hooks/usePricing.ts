import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface QuantityMultiplier {
  id: string;
  quantity_range_start: number;
  quantity_range_end: number;
  multiplier: number;
  created_at: string;
  updated_at: string;
}

interface CategoryQuantityMultiplier {
  id: string;
  product_type: string;
  quantity_range_start: number;
  quantity_range_end: number;
  multiplier: number;
  created_at: string;
  updated_at: string;
}

export function usePricing() {
  const [quantityMultipliers, setQuantityMultipliers] = useState<QuantityMultiplier[]>([]);
  const [categoryQuantityMultipliers, setCategoryQuantityMultipliers] = useState<CategoryQuantityMultiplier[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch pricing data
  const fetchPricingData = async () => {
    try {
      setLoading(true);

      const [multipliersResult, categoryMultipliersResult] = await Promise.all([
        supabase.from('quantity_multipliers').select('*').order('quantity_range_start'),
        supabase.from('category_quantity_multipliers').select('*').order('product_type, quantity_range_start')
      ]);

      if (multipliersResult.error) throw multipliersResult.error;
      if (categoryMultipliersResult.error) throw categoryMultipliersResult.error;

      setQuantityMultipliers(multipliersResult.data || []);
      setCategoryQuantityMultipliers(categoryMultipliersResult.data || []);
    } catch (err) {
      console.error('Error fetching pricing data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPricingData();
  }, []);

  // Find quantity multiplier for a given quantity and product type
  const getQuantityMultiplier = (quantity: number, productType?: string): number => {
    // First try to find category-specific multiplier
    if (productType) {
      const categoryMultiplier = categoryQuantityMultipliers.find(
        m => m.product_type === productType && 
             quantity >= m.quantity_range_start && 
             quantity <= m.quantity_range_end
      );
      
      if (categoryMultiplier) {
        return categoryMultiplier.multiplier;
      }
    }

    // Fall back to global multiplier
    const globalMultiplier = quantityMultipliers.find(
      m => quantity >= m.quantity_range_start && quantity <= m.quantity_range_end
    );
    
    return globalMultiplier ? globalMultiplier.multiplier : 1;
  };

  // Calculate minimum possible price for a product category
  const calculateMinimumPrice = (basePrice: number, productType?: string): number => {
    const multipliers = productType 
      ? categoryQuantityMultipliers.filter(m => m.product_type === productType)
      : quantityMultipliers;
    
    if (multipliers.length === 0) return basePrice;
    
    const highestTier = multipliers.reduce((highest, current) => 
      current.multiplier < highest.multiplier ? current : highest
    );
    
    return basePrice * highestTier.multiplier;
  };

  return {
    loading,
    getQuantityMultiplier,
    calculateMinimumPrice,
    fetchPricingData
  };
}
