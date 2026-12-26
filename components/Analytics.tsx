'use client'

import Link from 'next/link'
import { useEffect, useSyncExternalStore } from 'react'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

const containerId = process.env.NEXT_PUBLIC_GTM_ID
const KEY = 'biocare-visit-statistics'
const CHANGED = 'biocare-visit-statistics-changed'

function readChoice(): string {
  try {
    return localStorage.getItem(KEY) ?? 'ask'
  } catch {
    // Storage is blocked, so an answer could not be remembered. Do not measure, do not ask.
    return 'no'
  }
}

function saveChoice(choice: 'yes' | 'no' | 'ask') {
  localStorage.setItem(KEY, choice)
  window.dispatchEvent(new Event(CHANGED))
}

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update)
  return () => window.removeEventListener(CHANGED, update)
}

const useChoice = () => useSyncExternalStore(subscribe, readChoice, () => 'unknown')

/** Counts an enquiry, a WhatsApp click or a call. Does nothing unless the visitor agreed. */
export function track(event: string, details: Record<string, string> = {}) {
  window.dataLayer?.push({ event, ...details })
}

function start() {
  if (window.dataLayer) return
  window.dataLayer = [{ 'gtm.start': Date.now(), event: 'gtm.js' }]
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`
  document.head.append(script)
}

function onLinkClick({ target }: MouseEvent) {
  const href = target instanceof Element ? target.closest('a')?.href : undefined
  if (href?.startsWith('https://wa.me/')) track('whatsapp_click')
  if (href?.startsWith('tel:')) track('phone_click')
}

const buttonClass =
  'min-h-11 cursor-pointer rounded-button border-[1.5px] border-blue bg-white px-5 font-semibold text-blue hover:bg-steel'

/** Google Tag Manager, loaded only after the visitor says yes. Off until its ID is set. */
export function Analytics() {
  const choice = useChoice()

  useEffect(() => {
    if (!containerId || choice !== 'yes') return
    start()
    document.addEventListener('click', onLinkClick)
    return () => document.removeEventListener('click', onLinkClick)
  }, [choice])

  if (!containerId || choice !== 'ask') return null
  return (
    <section
      aria-label="Visit statistics"
      className="sticky bottom-0 z-10 border-t border-rule bg-white"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 md:px-8">
        <p className="mr-auto max-w-[70ch] text-label">
          May we use cookies to count visits and see which pages help? The site works the same if
          you say no.{' '}
          <Link href="/privacy" className="text-blue underline">
            Privacy policy
          </Link>
        </p>
        <div className="flex gap-3">
          <button type="button" className={buttonClass} onClick={() => saveChoice('no')}>
            No
          </button>
          <button type="button" className={buttonClass} onClick={() => saveChoice('yes')}>
            Yes, count my visit
          </button>
        </div>
      </div>
    </section>
  )
}

/** Lets a visitor change their answer. Reloads, so that measuring really stops. */
export function CookieChoice({ className }: { className: string }) {
  if (!containerId) return null
  return (
    <button
      type="button"
      className={`cursor-pointer ${className}`}
      onClick={() => {
        saveChoice('ask')
        window.location.reload()
      }}
    >
      Cookie choices
    </button>
  )
}
