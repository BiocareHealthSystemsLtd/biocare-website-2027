'use client'

import { useSyncExternalStore } from 'react'

import { formatTime, openingStatus, type OpeningHours } from '@/lib/site-settings'

function everyMinute(update: () => void) {
  const timer = setInterval(update, 60_000)
  return () => clearInterval(timer)
}

/** Open or closed right now; the plain hours show until JavaScript runs, or without it. */
export function OpeningStatus({ hours }: { hours: OpeningHours }) {
  const status = useSyncExternalStore(
    everyMinute,
    () => openingStatus(hours, new Date()),
    () => null,
  )
  return (
    <span>
      Ngara showroom,{' '}
      {status ??
        `Mon to Fri ${formatTime(hours.weekdayOpens)} to ${formatTime(hours.weekdayCloses)}`}
    </span>
  )
}
