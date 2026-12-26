'use client'

import Link from 'next/link'
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { useFormContext } from 'react-hook-form'

import type { EnquiryReply } from '@/lib/enquiry/reply'
import { counties, type ServiceInput } from '@/lib/enquiry/schema'
import { ErrorText, Field, inputClass } from './Field'
import { Turnstile } from './Turnstile'

type ContactInput = Pick<
  ServiceInput,
  'name' | 'phone' | 'email' | 'facility' | 'county' | 'consent'
>

/** Name, phone, email, facility and county, the same in every form. */
export function ContactFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContactInput>()
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Your name" error={errors.name?.message}>
        {(props) => (
          <input {...props} {...register('name')} autoComplete="name" className={inputClass} />
        )}
      </Field>
      <Field label="Phone or WhatsApp number" error={errors.phone?.message}>
        {(props) => (
          <input
            {...props}
            {...register('phone')}
            type="tel"
            autoComplete="tel"
            className={`tabular ${inputClass}`}
          />
        )}
      </Field>
      <Field label="Hospital, clinic or lab" error={errors.facility?.message}>
        {(props) => (
          <input
            {...props}
            {...register('facility')}
            autoComplete="organization"
            className={inputClass}
          />
        )}
      </Field>
      <Field label="County" error={errors.county?.message}>
        {(props) => (
          <select {...props} {...register('county')} defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choose a county
            </option>
            {counties.map((county) => (
              <option key={county}>{county}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Email" optional error={errors.email?.message} className="sm:col-span-2">
        {(props) => (
          <input
            {...props}
            {...register('email')}
            type="email"
            autoComplete="email"
            className={inputClass}
          />
        )}
      </Field>
    </div>
  )
}

type SendPartProps = {
  button: string
  reply: EnquiryReply | null
  attempt: number
  setToken: (token: string) => void
  trap: RefObject<HTMLInputElement | null>
}

/** Consent, spam check, send button and, if sending failed, what to do next. */
export function SendPart({ button, reply, attempt, setToken, trap }: SendPartProps) {
  const {
    register,
    formState: { errors, isSubmitting, submitCount },
  } = useFormContext<ContactInput>()
  const sendButton = useRef<HTMLButtonElement>(null)

  // After a failed check, go to the first problem in reading order.
  useEffect(() => {
    if (!submitCount) return
    sendButton.current?.form
      ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')
      ?.focus()
  }, [submitCount])

  return (
    <>
      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-label">
          <input
            type="checkbox"
            {...register('consent')}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="size-6 shrink-0 accent-plum"
          />
          <span className="pt-0.5">
            I agree that Biocare may use these details to answer my enquiry, as set out in the{' '}
            <Link href="/privacy" target="_blank" className="text-blue underline">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? <ErrorText id="consent-error">{errors.consent.message}</ErrorText> : null}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Turnstile key={attempt} onToken={setToken} />
      <div role="alert">
        {reply && !reply.ok ? (
          <div className="rounded-card border border-alert-red bg-white p-4">
            <ErrorText>{reply.error}</ErrorText>
            {reply.whatsappUrl ? <WhatsAppSend href={reply.whatsappUrl} /> : null}
          </div>
        ) : null}
      </div>
      <button
        ref={sendButton}
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full cursor-pointer rounded-button bg-plum px-6 font-semibold text-white hover:bg-plum-deep disabled:cursor-wait disabled:bg-rule disabled:text-ink sm:w-auto sm:self-start"
      >
        {isSubmitting ? 'Sending…' : button}
      </button>
    </>
  )
}

function WhatsAppSend({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="mt-4 inline-flex min-h-12 items-center rounded-button bg-whatsapp px-5 font-semibold text-ink hover:underline"
    >
      Send it on WhatsApp
    </a>
  )
}

/** Replaces the form once the request is saved, and takes the focus so it is read out. */
export function SentMessage({
  reference,
  whatsappUrl,
  children,
}: {
  reference: string
  whatsappUrl: string
  children: ReactNode
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus()
    heading.current?.scrollIntoView({ block: 'center' })
  }, [])
  return (
    <div className="rounded-card border border-rule bg-steel p-5 md:p-8">
      <h2 ref={heading} tabIndex={-1} className="tabular text-h2 font-semibold outline-none!">
        Request <span className="whitespace-nowrap">{reference}</span> received
      </h2>
      <p className="mt-3 max-w-[60ch]">{children}</p>
      <p className="mt-3 max-w-[60ch]">
        For a faster answer, send it to us on WhatsApp too. The details are already typed in.
      </p>
      <WhatsAppSend href={whatsappUrl} />
    </div>
  )
}
