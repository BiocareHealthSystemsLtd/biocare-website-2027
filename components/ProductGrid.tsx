import type { Product } from '@/payload-types'
import { ProductCard } from './ProductCard'

export const gridClass = 'grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4'

export function ProductGrid({ products, heading }: { products: Product[]; heading?: 'h2' | 'h3' }) {
  return (
    <ul className={gridClass}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} heading={heading} />
        </li>
      ))}
    </ul>
  )
}
