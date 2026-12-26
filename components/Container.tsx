import type { ReactNode } from 'react'

/** The 1280 px page width with 16 px margins on phones and 32 px from tablets up. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-4 md:px-8 ${className}`}>{children}</div>
}
