type SpecTableProps = {
  title: string
  rows: { label: string; value: string }[]
  /** Who checked the specs and when. Required: no sign-off, no spec table. */
  signOff: string
}

export function SpecTable({ title, rows, signOff }: SpecTableProps) {
  return (
    <section className="max-w-3xl overflow-hidden rounded-card border border-rule">
      <h2 className="border-b border-rule px-5 py-4 text-h3 font-semibold">{title}</h2>
      <table aria-label={title} className="tabular w-full border-collapse text-left">
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="odd:bg-steel">
              <th scope="row" className="w-2/5 px-5 py-3 text-label font-medium text-slate">
                {row.label}
              </th>
              <td className="px-5 py-3">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-rule bg-plum-tint px-5 py-3 text-label">{signOff}</p>
    </section>
  )
}
