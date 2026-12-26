import { longDate } from '@/lib/catalogue/format'

export type SpecGroup = { title: string; rows: { label: string; value: string }[] }

type SpecTableProps = {
  title: string
  groups: SpecGroup[]
  /** Who checked the specs and when. Required: no sign-off, no spec table. */
  checkedBy: string
  checkedOn: string
}

export function SpecTable({ title, groups, checkedBy, checkedOn }: SpecTableProps) {
  return (
    <div className="overflow-hidden rounded-card border border-rule">
      <table aria-label={title} className="tabular w-full border-collapse text-left">
        {groups.map((group) => (
          <tbody key={group.title}>
            <tr>
              <th
                colSpan={2}
                scope="colgroup"
                className="font-display px-4 pt-5 pb-2 text-h3 font-semibold text-indigo md:px-5"
              >
                {group.title}
              </th>
            </tr>
            {group.rows.map((row, index) => (
              <tr key={row.label} className={index % 2 === 0 ? 'bg-steel' : undefined}>
                <th
                  scope="row"
                  className="w-2/5 px-4 py-3 align-top text-label font-medium text-slate md:px-5"
                >
                  {row.label}
                </th>
                <td className="px-4 py-3 md:px-5">{row.value}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="border-t border-rule bg-plum-tint px-4 py-3 text-label md:px-5">
        Specifications checked by <strong className="font-semibold">{checkedBy}</strong>, Biocare
        Biomedical, {longDate(checkedOn)}
      </p>
    </div>
  )
}
