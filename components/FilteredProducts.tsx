'use client'

import { useRef, useState, type ReactNode } from 'react'

import {
  matches,
  noFilters,
  options,
  type FilterableItem,
  type Filters,
} from '@/lib/catalogue/filter'

type Item = FilterableItem & { id: number; card: ReactNode }

const count = (number: number) => `${number} ${number === 1 ? 'product' : 'products'}`
const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value]

const outlineButton =
  'inline-flex min-h-11 items-center justify-center rounded-button border-[1.5px] border-blue px-5 font-semibold text-blue hover:bg-steel'

/** Every product is in the page already, so the list reads fully without JavaScript. */
export function FilteredProducts({ items }: { items: Item[] }) {
  const [filters, setFilters] = useState<Filters>(noFilters)
  const sheet = useRef<HTMLDialogElement>(null)

  const brands = options(items.map(({ brand }) => brand))
  const types = options(items.map(({ type }) => type))
  const mixedStock = new Set(items.map(({ inStock }) => inStock)).size > 1
  const hasFilters = brands.length > 0 || types.length > 0 || mixedStock

  const shown = items.filter((item) => matches(item, filters))
  const active = filters.brands.length + filters.types.length + Number(filters.inStockOnly)

  const checkbox = (label: string, checked: boolean, next: Filters) => (
    <label key={label} className="flex min-h-11 cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setFilters(next)}
        className="size-5 shrink-0 accent-plum"
      />
      {label}
    </label>
  )

  const legend = 'mb-1 text-label font-semibold'
  const panel = (
    <div className="flex flex-col gap-5">
      {types.length > 0 && (
        <fieldset>
          <legend className={legend}>Type</legend>
          {types.map((type) =>
            checkbox(type, filters.types.includes(type), {
              ...filters,
              types: toggle(filters.types, type),
            }),
          )}
        </fieldset>
      )}
      {brands.length > 0 && (
        <fieldset>
          <legend className={legend}>Brand</legend>
          {brands.map((brand) =>
            checkbox(brand, filters.brands.includes(brand), {
              ...filters,
              brands: toggle(filters.brands, brand),
            }),
          )}
        </fieldset>
      )}
      {mixedStock && (
        <fieldset>
          <legend className={legend}>Availability</legend>
          {checkbox('In stock only', filters.inStockOnly, {
            ...filters,
            inStockOnly: !filters.inStockOnly,
          })}
        </fieldset>
      )}
      {active > 0 && (
        <button type="button" onClick={() => setFilters(noFilters)} className={outlineButton}>
          Clear filters
        </button>
      )}
    </div>
  )

  return (
    <div className={hasFilters ? 'grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-8' : undefined}>
      {hasFilters && (
        <div>
          <button
            type="button"
            onClick={() => sheet.current?.showModal()}
            className={`w-full sm:w-auto lg:hidden ${outlineButton}`}
          >
            {active ? `Filters (${active})` : 'Filters'}
          </button>
          <div className="hidden lg:block">{panel}</div>
          <dialog
            ref={sheet}
            aria-label="Filters"
            onClick={(event) => {
              if (event.target === event.currentTarget) sheet.current?.close()
            }}
            className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[80vh] w-full max-w-none overflow-y-auto rounded-t-card bg-white p-0 text-ink shadow-menu backdrop:bg-ink/50"
          >
            <div className="p-4">
              {panel}
              <button
                type="button"
                onClick={() => sheet.current?.close()}
                className="mt-5 min-h-12 w-full rounded-button bg-blue px-5 font-semibold text-white"
              >
                Show {count(shown.length)}
              </button>
            </div>
          </dialog>
        </div>
      )}
      <div>
        <p role="status" className="mb-4 text-label text-slate">
          {shown.length === items.length
            ? count(items.length)
            : `${shown.length} of ${count(items.length)}`}
        </p>
        {shown.length ? (
          <ul
            className={`grid gap-4 sm:grid-cols-2 md:gap-6 ${hasFilters ? 'xl:grid-cols-3' : 'lg:grid-cols-4'}`}
          >
            {shown.map(({ id, card }) => (
              <li key={id}>{card}</li>
            ))}
          </ul>
        ) : (
          <p>No product matches all of these filters. Clear one to see more.</p>
        )}
      </div>
    </div>
  )
}
