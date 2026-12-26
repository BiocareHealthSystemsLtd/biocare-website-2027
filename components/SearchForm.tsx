type SearchFormProps = { query?: string; className?: string }

/** A plain form, so search works without JavaScript. */
export function SearchForm({ query, className = '' }: SearchFormProps) {
  return (
    <form action="/search" role="search" className={`flex ${className}`}>
      <input
        type="search"
        name="q"
        defaultValue={query}
        required
        minLength={2}
        maxLength={100}
        aria-label="Search equipment"
        placeholder="Model, brand or code"
        className="h-11 w-full min-w-0 rounded-l-tag border border-r-0 border-slate/60 bg-white px-3 placeholder:text-slate"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-r-tag border border-slate/60 bg-steel hover:bg-rule"
      >
        <SearchIcon className="stroke-ink" />
      </button>
    </form>
  )
}

export function SearchIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </svg>
  )
}
