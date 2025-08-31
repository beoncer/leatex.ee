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

interface PrintPrice {
  id: string;
  quantity_range_start: number;
  quantity_range_end: number;
  colors_count: number;
  price_per_item: number;
  created_at: string;
  updated_at: string;
}

interface CategoryPrintPrice {
  id: string;
  product_type: string;
  quantity_range_start: number;
  quantity_range_end: number;
  colors_count: number;
  price_per_item: number;
  created_at: string;
  updated_at: string;
}

interface PriceCalculationResult {
  pricePerItem: number;
  totalPrice: number;
  basePrice: number;
  discountedBasePrice: number;
  printCost: number;
  quantityMultiplier: number;
  categoryMultiplier?: number;
  breakdown: {
    basePrice: number;
    discount: number;
    printCost: number;
    finalPricePerItem: number;
    quantity: number;
    totalPrice: number;
    categoryUsed?: string;
  };
}

interface PriceCalculationInput {
  basePrice: number;
  quantity: number;
  colorCount?: number;
  withPrint?: boolean;
  size?: string;
  productType?: string;
}

export function usePricing() {
  const [quantityMultipliers, setQuantityMultipliers] = useState<QuantityMultiplier[]>([]);
  const [printPrices, setPrintPrices] = useState<PrintPrice[]>([]);
  const [categoryQuantityMultipliers, setCategoryQuantityMultipliers] = useState<CategoryQuantityMultiplier[]>([]);
  const [categoryPrintPrices, setCategoryPrintPrices] = useState<CategoryPrintPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all pricing data
  const fetchPricingData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [multipliersResult, printPricesResult, categoryMultipliersResult, categoryPrintPricesResult] = await Promise.all([
        supabase.from('quantity_multipliers').select('*').order('quantity_range_start'),
        supabase.from('print_prices').select('*').order('quantity_range_start, colors_count'),
        supabase.from('category_quantity_multipliers').select('*').order('product_type, quantity_range_start'),
        supabase.from('category_print_prices').select('*').order('product_type, quantity_range_start, colors_count')
      ]);

      if (multipliersResult.error) throw multipliersResult.error;
      if (printPricesResult.error) throw printPricesResult.error;
      if (categoryMultipliersResult.error) throw categoryMultipliersResult.error;
      if (categoryPrintPricesResult.error) throw categoryPrintPricesResult.error;

      setQuantityMultipliers(multipliersResult.data || []);
      setPrintPrices(printPricesResult.data || []);
      setCategoryQuantityMultipliers(categoryMultipliersResult.data || []);
      setCategoryPrintPrices(categoryPrintPricesResult.data || []);
    } catch (err) {
      console.error('Error fetching pricing data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch pricing data');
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

  // Find print price for a given quantity, color count, and product type
  const getPrintPrice = (quantity: number, colorCount: number, productType?: string): number => {
    let perItemPrice = 0;
    
    // First try to find category-specific print price
    if (productType) {
      const categoryPrintPrice = categoryPrintPrices.find(
        p => p.product_type === productType &&
             quantity >= p.quantity_range_start &&
             quantity <= p.quantity_range_end &&
             p.colors_count === colorCount
      );
      if (categoryPrintPrice) {
        perItemPrice = categoryPrintPrice.price_per_item;
      }
    }

    // Fall back to global print price if no category-specific price found
    if (perItemPrice === 0) {
      const globalPrintPrice = printPrices.find(
        p => quantity >= p.quantity_range_start &&
             quantity <= p.quantity_range_end &&
             p.colors_count === colorCount
      );
      perItemPrice = globalPrintPrice ? globalPrintPrice.price_per_item : 0;
    }

    // Add €21 setup cost per color
    const setupCostPerColor = 21;
    const totalSetupCost = setupCostPerColor * colorCount;
    
    // Calculate total print cost: (per-item price × quantity) + setup cost
    const totalPrintCost = (perItemPrice * quantity) + totalSetupCost;
    
    return totalPrintCost;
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

  // Calculate final price based on business logic
  const calculatePrice = ({ basePrice, quantity, colorCount = 0, withPrint = false, size, productType, product }: PriceCalculationInput & { product?: any }): PriceCalculationResult => {
    // Step 1: Apply quantity discount to base price (with category-specific logic)
    const quantityMultiplier = getQuantityMultiplier(quantity, productType);
    const discountedBasePrice = basePrice * quantityMultiplier;

    // Step 2: Apply size multiplier if size is specified and product has size multipliers
    let sizeMultiplier = 1.0;
    if (size && product?.size_multipliers) {
      sizeMultiplier = product.size_multipliers[size] || 1.0;
    }
    const sizeAdjustedPrice = discountedBasePrice * sizeMultiplier;

    // Step 3: Add print cost if printing is requested (with category-specific logic)
    const printCost = withPrint && colorCount > 0 ? getPrintPrice(quantity, colorCount, productType) : 0;

    // Step 4: Calculate final price per item
    const printCostPerItem = withPrint && colorCount > 0 ? printCost / quantity : 0;
    const pricePerItem = sizeAdjustedPrice + printCostPerItem;
    const totalPrice = pricePerItem * quantity;

    // Step 5: Calculate discount
    let discount = 0;
    if (productType) {
      const categoryMultipliers = categoryQuantityMultipliers.filter(m => m.product_type === productType);
      if (categoryMultipliers.length > 0) {
        const highestMultiplier = Math.max(...categoryMultipliers.map(m => m.multiplier));
        const highestPossiblePrice = basePrice * highestMultiplier;
        const currentPrice = basePrice * quantityMultiplier;
        
        if (currentPrice < highestPossiblePrice) {
          discount = highestPossiblePrice - currentPrice;
        }
      }
    } else {
      discount = basePrice - discountedBasePrice;
    }

    return {
      pricePerItem,
      totalPrice,
      basePrice,
      discountedBasePrice,
      printCost,
      quantityMultiplier,
      categoryMultiplier: productType ? quantityMultiplier : undefined,
      breakdown: {
        basePrice,
        discount,
        printCost,
        finalPricePerItem: pricePerItem,
        quantity,
        totalPrice,
        categoryUsed: productType
      }
    };
  };

  return {
    quantityMultipliers,
    printPrices,
    categoryQuantityMultipliers,
    categoryPrintPrices,
    loading,
    error,
    getQuantityMultiplier,
    getPrintPrice,
    calculateMinimumPrice,
    calculatePrice,
    fetchPricingData,
  };
}
