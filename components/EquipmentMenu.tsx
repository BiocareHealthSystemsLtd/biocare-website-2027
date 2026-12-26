'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'

import type { NavItem } from '@/lib/navigation'

export type MenuGroup = { label: string; items: NavItem[] }

/** The button beside "Equipment" that opens the categories and brands panel. */
export function EquipmentMenu({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false)
  const wrapper = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={wrapper}
      onBlur={(event) => {
        if (event.relatedTarget && !wrapper.current?.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label="Equipment categories"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex h-11 w-8 cursor-pointer items-center justify-center"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2"
          aria-hidden="true"
          className={`stroke-ink ${open ? 'rotate-180' : ''}`}
        >
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-b border-rule bg-white shadow-menu"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-4 gap-8 px-8 py-6">
          {groups.map(({ label, items }) => (
            <section key={label}>
              <h2 className="mb-1 text-label font-semibold text-indigo">{label}</h2>
              <ul>
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center hover:text-plum hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
