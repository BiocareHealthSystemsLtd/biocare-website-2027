import { hasRole } from '@/lib/access'

type SpecRow = { label?: string | null; value?: string | null }
type SpecGroup = { title?: string | null; rows?: SpecRow[] | null }

export type SignOffFields = {
  specGroups?: SpecGroup[] | null
  specsChecked?: boolean | null
  specCheckedBy?: string | null
  specCheckedOn?: string | null
}

type Signer = { name?: string | null; role?: string | null } | null | undefined

const plainSpecs = (groups: SignOffFields['specGroups']) =>
  JSON.stringify(
    (groups ?? []).map((group) => [
      group.title ?? '',
      (group.rows ?? []).map((row) => [row.label ?? '', row.value ?? '']),
    ]),
  )

/**
 * Decides who signed off a product's specs. Only an engineer or admin can sign, the name and date
 * are filled in here rather than typed, and specs changed by anyone else lose their sign-off.
 */
export function resolveSignOff(
  next: SignOffFields,
  previous: SignOffFields | null | undefined,
  user: Signer,
  now: Date,
): Pick<SignOffFields, 'specsChecked' | 'specCheckedBy' | 'specCheckedOn'> {
  const notSigned = { specsChecked: false, specCheckedBy: null, specCheckedOn: null }
  const groups = next.specGroups === undefined ? previous?.specGroups : next.specGroups
  const checked = next.specsChecked ?? previous?.specsChecked ?? false
  const hasRows = (groups ?? []).some((group) => group.rows?.length)
  if (!checked || !hasRows) return notSigned

  const unchanged =
    previous?.specsChecked && plainSpecs(groups) === plainSpecs(previous.specGroups)
  if (unchanged) {
    return {
      specsChecked: true,
      specCheckedBy: previous.specCheckedBy,
      specCheckedOn: previous.specCheckedOn,
    }
  }

  if (!user?.name || !hasRole(user, 'admin', 'engineer')) return notSigned
  return { specsChecked: true, specCheckedBy: user.name, specCheckedOn: now.toISOString() }
}
