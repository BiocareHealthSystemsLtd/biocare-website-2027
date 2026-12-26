'use client'

import { useSyncExternalStore } from 'react'

import { MAX_ITEMS } from './schema-limits'

export type QuoteItem = { name: string; quantity: number }

// Kept in the buyer's own browser until they send the form.
const KEY = 'biocare-quote-list'
const CHANGED = 'biocare-quote-list-changed'
const empty: QuoteItem[] = []

let cachedText: string | null = null
let cachedItems: QuoteItem[] = empty

export function readQuoteList(): QuoteItem[] {
  let text: string | null = null
  try {
    text = localStorage.getItem(KEY)
  } catch {
    return empty
  }
  if (text === cachedText) return cachedItems
  cachedText = text
  try {
    const items: unknown = JSON.parse(text ?? '[]')
    cachedItems = Array.isArray(items)
      ? items.filter(
          (item): item is QuoteItem =>
            typeof item?.name === 'string' && item.name !== '' && Number.isInteger(item.quantity),
        )
      : empty
  } catch {
    cachedItems = empty
  }
  return cachedItems
}

export function saveQuoteList(items: QuoteItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX_ITEMS)))
  } catch {
    // Private browsing can refuse storage; the form itself still works.
  }
  window.dispatchEvent(new Event(CHANGED))
}

export function addToQuoteList(name: string) {
  const items = readQuoteList()
  if (!items.some((item) => item.name === name)) saveQuoteList([...items, { name, quantity: 1 }])
}

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update)
  window.addEventListener('storage', update)
  return () => {
    window.removeEventListener(CHANGED, update)
    window.removeEventListener('storage', update)
  }
}

export const useQuoteList = () => useSyncExternalStore(subscribe, readQuoteList, () => empty)
