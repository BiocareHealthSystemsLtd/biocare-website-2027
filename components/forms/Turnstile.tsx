'use client'

import { useEffect, useRef } from 'react'

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string
  remove: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let loading: Promise<void> | null = null

function loadScript(): Promise<void> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      loading = null
      reject(new Error('Turnstile did not load'))
    }
    document.head.append(script)
  })
  return loading
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

/** Cloudflare's spam check. Shows nothing until its key is set. A token works once. */
export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!siteKey) return
    let widget: string | undefined
    let gone = false
    loadScript()
      .then(() => {
        if (gone || !box.current || !window.turnstile) return
        widget = window.turnstile.render(box.current, {
          sitekey: siteKey,
          theme: 'light',
          size: 'flexible',
          callback: onToken,
          'expired-callback': () => onToken(''),
          'error-callback': () => onToken(''),
        })
      })
      // The server then answers with the WhatsApp link, so the buyer is never stuck.
      .catch(() => onToken(''))
    return () => {
      gone = true
      if (widget) window.turnstile?.remove(widget)
    }
  }, [onToken])

  return siteKey ? <div ref={box} className="min-h-[65px]" /> : null
}
