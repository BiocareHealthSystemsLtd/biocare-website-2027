'use client'

import { useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { schemaResolver } from '@/lib/enquiry/resolver'
import { serviceSchema, urgencies, type ServiceInput } from '@/lib/enquiry/schema'
import { ContactFields, SendPart, SentMessage } from './EnquiryParts'
import { ErrorText, Field, inputClass } from './Field'
import { useSendEnquiry } from './useSendEnquiry'

const resolver = schemaResolver(serviceSchema)

export function ServiceForm() {
  const form = useForm({
    resolver,
    shouldFocusError: false,
    defaultValues: {
      type: 'service',
      machine: '',
      serialNumber: '',
      message: '',
      name: '',
      phone: '',
      email: '',
      facility: '',
    } satisfies Partial<ServiceInput>,
  })
  const { register, handleSubmit, setValue, formState } = form
  const { errors } = formState
  const { reply, send, ...sendPart } = useSendEnquiry()

  // Filled in when the buyer comes from a product page.
  useEffect(() => {
    const machine = new URLSearchParams(window.location.search).get('machine')
    if (machine) setValue('machine', machine.slice(0, 200))
  }, [setValue])

  if (reply?.ok) {
    return (
      <SentMessage reference={reply.reference} whatsappUrl={reply.whatsappUrl}>
        If your machine is down, we call you within 2 working hours. For everything else we reply
        within one working day.
      </SentMessage>
    )
  }

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={handleSubmit(async (values) => {
          await send(values)
        })}
        className="relative flex flex-col gap-6 rounded-card bg-steel p-4 md:p-8"
      >
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-3 font-display text-h3 font-semibold">The machine</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Machine and model"
              hint="For example Dymind DH36"
              error={errors.machine?.message}
            >
              {(props) => <input {...props} {...register('machine')} className={inputClass} />}
            </Field>
            <Field
              label="Serial number"
              optional
              hint="On the plate at the back or side"
              error={errors.serialNumber?.message}
            >
              {(props) => <input {...props} {...register('serialNumber')} className={inputClass} />}
            </Field>
          </div>
          <fieldset
            data-invalid={Boolean(errors.urgency)}
            aria-describedby={errors.urgency ? 'urgency-error' : undefined}
          >
            <legend className="mb-1 text-label font-medium">How urgent is it?</legend>
            {urgencies.map(({ value, label }) => (
              <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  value={value}
                  {...register('urgency')}
                  className="size-5 shrink-0 accent-plum"
                />
                {label}
              </label>
            ))}
            {errors.urgency ? (
              <ErrorText id="urgency-error">{errors.urgency.message}</ErrorText>
            ) : null}
          </fieldset>
          <Field
            label="What is wrong"
            hint="Include any error code. You can add photos on WhatsApp after sending."
            error={errors.message?.message}
          >
            {(props) => (
              <textarea
                {...props}
                {...register('message')}
                rows={4}
                className={`${inputClass} h-auto py-2`}
              />
            )}
          </Field>
        </fieldset>

        <fieldset>
          <legend className="mb-3 font-display text-h3 font-semibold">Who do we call?</legend>
          <ContactFields />
        </fieldset>

        <SendPart button="Send service request" reply={reply} {...sendPart} />
      </form>
    </FormProvider>
  )
}
