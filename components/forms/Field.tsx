import { useId, type ReactNode } from 'react'

export const inputClass =
  'h-12 w-full rounded-tag border border-slate/60 bg-white px-3 aria-invalid:border-2 aria-invalid:border-alert-red'

type InputProps = { id: string; 'aria-invalid': boolean; 'aria-describedby': string | undefined }

type FieldProps = {
  label: string
  optional?: boolean
  hint?: string
  error?: string
  className?: string
  children: (props: InputProps) => ReactNode
}

/** Label above, field, then a hint or an error in words. */
export function Field({ label, optional, hint, error, className = '', children }: FieldProps) {
  const id = useId()
  const noteId = `${id}-note`
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-label font-medium">
        {label}
        {optional ? <span className="font-normal text-slate"> (optional)</span> : null}
      </label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': error || hint ? noteId : undefined,
      })}
      {error ? (
        <ErrorText id={noteId}>{error}</ErrorText>
      ) : hint ? (
        <p id={noteId} className="mt-1.5 text-small text-slate">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-label text-alert-red">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        aria-hidden="true"
        className="mt-0.5 shrink-0 stroke-alert-red"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 16.5v.5" />
      </svg>
      {children}
    </p>
  )
}
