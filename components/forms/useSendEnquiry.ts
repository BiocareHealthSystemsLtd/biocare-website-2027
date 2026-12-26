'use client'

import { useCallback, useRef, useState } from 'react'

import { track } from '@/components/Analytics'
import type { EnquiryReply } from '@/lib/enquiry/reply'
import type { Enquiry } from '@/lib/enquiry/schema'

const offline: EnquiryReply = {
  ok: false,
  error:
    'We could not reach our server. Check your connection and send again. Nothing you typed is lost.',
}

/** Sends the form and keeps the answer. `attempt` gives the spam check a fresh start each time. */
export function useSendEnquiry() {
  const [reply, setReply] = useState<EnquiryReply | null>(null)
  const [attempt, setAttempt] = useState(0)
  const token = useRef('')
  const trap = useRef<HTMLInputElement>(null)

  const setToken = useCallback((value: string) => {
    token.current = value
  }, [])

  async function send(enquiry: Enquiry): Promise<boolean> {
    setReply(null)
    let answer = offline
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiry,
          page: window.location.pathname,
          turnstileToken: token.current,
          website: trap.current?.value ?? '',
        }),
      })
      answer = (await response.json()) as EnquiryReply
    } catch {
      // Keep the offline answer.
    }
    token.current = ''
    setAttempt((number) => number + 1)
    if (answer.ok) track('enquiry_sent', { enquiry_type: enquiry.type })
    setReply(answer)
    return answer.ok
  }

  return { reply, attempt, send, setToken, trap }
}
