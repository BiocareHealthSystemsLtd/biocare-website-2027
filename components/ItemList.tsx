/** Names only, in columns: what we supply that has no page of its own. */
export function ItemList({ items }: { items: { id?: string | null; name: string }[] }) {
  return (
    <ul className="gap-x-8 sm:columns-2 lg:columns-3">
      {items.map(({ id, name }) => (
        <li key={id ?? name} className="break-inside-avoid border-t border-rule py-2.5">
          {name}
        </li>
      ))}
    </ul>
  )
}
