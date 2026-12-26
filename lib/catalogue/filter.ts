export type FilterableItem = { brand: string | null; type: string | null; inStock: boolean }
export type Filters = { brands: string[]; types: string[]; inStockOnly: boolean }

export const noFilters: Filters = { brands: [], types: [], inStockOnly: false }

/** Any of the ticked brands, and any of the ticked types, and in stock if asked. */
export function matches(item: FilterableItem, { brands, types, inStockOnly }: Filters): boolean {
  return (
    (!brands.length || (item.brand !== null && brands.includes(item.brand))) &&
    (!types.length || (item.type !== null && types.includes(item.type))) &&
    (!inStockOnly || item.inStock)
  )
}

/** The different values to offer as checkboxes; one value alone is not a choice. */
export function options(values: (string | null)[]): string[] {
  const unique = [...new Set(values.filter((value) => value !== null))].sort()
  return unique.length > 1 ? unique : []
}
