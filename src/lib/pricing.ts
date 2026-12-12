import { getServerSupabase } from '@/lib/supabaseServer'

/** Lowest quantity-tier multiplier per product type (best “from” price). */
export async function loadMinCategoryMultipliers(): Promise<Record<string, number>> {
  const supabase = getServerSupabase()
  const { data, error } = await supabase
    .from('category_quantity_multipliers')
    .select('product_type, multiplier')

  if (error || !data?.length) return {}

  const out: Record<string, number> = {}
  for (const row of data) {
    const current = out[row.product_type]
    if (current === undefined || row.multiplier < current) {
      out[row.product_type] = row.multiplier
    }
  }
  return out
}

/**
 * Catalog “from” price: base × best (lowest) category quantity multiplier.
 * Same formula on homepage featured + category grids.
 */
export function calculateFromPrice(
  basePrice: number | null | undefined,
  productType: string | null | undefined,
  minMultipliers: Record<string, number>,
  fallbackMultiplier = 1
): number | null {
  if (basePrice == null || Number.isNaN(Number(basePrice))) return null
  const base = Number(basePrice)
  if (!base) return null
  const mult =
    (productType && minMultipliers[productType] != null
      ? minMultipliers[productType]
      : fallbackMultiplier) || fallbackMultiplier
  return base * mult
}
