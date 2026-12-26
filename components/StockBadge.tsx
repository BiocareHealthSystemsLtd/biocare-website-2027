import { stockText } from '@/lib/catalogue/format'
import type { Product } from '@/payload-types'

const colours = {
  'in-stock': { text: 'text-in-stock', dot: 'bg-in-stock' },
  'on-order': { text: 'text-on-order', dot: 'bg-on-order' },
  discontinued: { text: 'text-slate', dot: 'bg-slate' },
}

export function StockBadge({
  product,
}: {
  product: Pick<Product, 'stockStatus' | 'leadTime' | 'replacement'>
}) {
  const colour = colours[product.stockStatus]
  return (
    <p className={`flex items-center gap-2 text-label font-medium ${colour.text}`}>
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${colour.dot}`} />
      {stockText(product)}
    </p>
  )
}
