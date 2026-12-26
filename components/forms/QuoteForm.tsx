'use client'

import { useEffect } from 'react'
import { FormProvider, useFieldArray, useForm } from 'react-hook-form'

import { addToQuoteList, readQuoteList, saveQuoteList } from '@/lib/enquiry/quote-list'
import { schemaResolver } from '@/lib/enquiry/resolver'
import { quoteSchema, type QuoteInput } from '@/lib/enquiry/schema'
import { MAX_ITEMS } from '@/lib/enquiry/schema-limits'
import { ContactFields, SendPart, SentMessage } from './EnquiryParts'
import { ErrorText, Field, inputClass } from './Field'
import { useSendEnquiry } from './useSendEnquiry'

const resolver = schemaResolver(quoteSchema)
const blankItem = { name: '', quantity: 1 }

const timelines = ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Planning a budget']

export function QuoteForm() {
  const form = useForm({
    resolver,
    shouldFocusError: false,
    defaultValues: {
      type: 'quote',
      items: [blankItem],
      name: '',
      phone: '',
      email: '',
      facility: '',
      message: '',
      role: '',
      timeline: '',
      budget: '',
      tenderReference: '',
    } satisfies Partial<QuoteInput>,
  })
  const { register, control, handleSubmit, setValue, subscribe, formState } = form
  const { errors } = formState
  const { fields, append, remove } = useFieldArray({ control, name: 'items' })
  const { reply, send, ...sendPart } = useSendEnquiry()

  // Start from the buyer's list and the product they came from, then keep the list in step.
  useEffect(() => {
    const url = new URL(window.location.href)
    const item = url.searchParams.get('item')?.replace(/\s+/g, ' ').trim().slice(0, 200)
    if (item) {
      addToQuoteList(item)
      window.history.replaceState(null, '', url.pathname)
    }
    const list = readQuoteList()
    if (list.length) setValue('items', list)

    return subscribe({
      formState: { values: true },
      callback: ({ values }) =>
        saveQuoteList(
          values.items
            .filter(({ name }) => name.trim())
            .map(({ name, quantity }) => ({
              name,
              quantity: Number.isInteger(quantity) && quantity > 0 ? quantity : 1,
            })),
        ),
    })
  }, [setValue, subscribe])

  if (reply?.ok) {
    return (
      <SentMessage reference={reply.reference} whatsappUrl={reply.whatsappUrl}>
        Our sales team has it and will reply within one working day.
      </SentMessage>
    )
  }

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={handleSubmit(async (values) => {
          if (await send(values)) saveQuoteList([])
        })}
        className="relative flex flex-col gap-6 rounded-card bg-steel p-4 md:p-8"
      >
        <fieldset>
          <legend className="mb-3 font-display text-h3 font-semibold">What do you need?</legend>
          <ul className="flex flex-col gap-4">
            {fields.map((field, index) => {
              const itemErrors = errors.items?.[index]
              return (
                <li
                  key={field.id}
                  className="grid grid-cols-[1fr_auto] items-start gap-3 sm:grid-cols-[1fr_120px_auto]"
                >
                  <Field
                    label={fields.length > 1 ? `Item ${index + 1}` : 'Item'}
                    hint={index === 0 ? 'Name or model, for example Dymind DH36' : undefined}
                    error={itemErrors?.name?.message}
                    className="col-span-2 sm:col-span-1"
                  >
                    {(props) => (
                      <input
                        {...props}
                        {...register(`items.${index}.name`)}
                        className={inputClass}
                      />
                    )}
                  </Field>
                  <Field label="Quantity" error={itemErrors?.quantity?.message}>
                    {(props) => (
                      <input
                        {...props}
                        {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        className={`tabular ${inputClass}`}
                      />
                    )}
                  </Field>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Remove item ${index + 1}`}
                      onClick={() => remove(index)}
                      className="mt-[26px] min-h-12 cursor-pointer px-3 font-medium text-blue underline"
                    >
                      Remove
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
          {errors.items?.root?.message || errors.items?.message ? (
            <ErrorText>{errors.items.root?.message ?? errors.items.message}</ErrorText>
          ) : null}
          {fields.length < MAX_ITEMS && (
            <button
              type="button"
              onClick={() => append(blankItem)}
              className="mt-4 min-h-11 cursor-pointer rounded-button border-[1.5px] border-blue bg-white px-5 font-semibold text-blue hover:bg-rule"
            >
              Add another item
            </button>
          )}
        </fieldset>

        <fieldset>
          <legend className="mb-3 font-display text-h3 font-semibold">Where do we send it?</legend>
          <ContactFields />
        </fieldset>

        <Field
          label="Anything else we should know"
          optional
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

        <details open={errors.budget || errors.role || errors.tenderReference ? true : undefined}>
          <summary className="flex min-h-11 cursor-pointer items-center font-medium text-blue">
            Add a budget, deadline or tender reference
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label="When do you need it" optional>
              {(props) => (
                <select {...props} {...register('timeline')} className={inputClass}>
                  <option value="">Not decided</option>
                  {timelines.map((timeline) => (
                    <option key={timeline}>{timeline}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Budget" optional error={errors.budget?.message}>
              {(props) => <input {...props} {...register('budget')} className={inputClass} />}
            </Field>
            <Field label="Your role" optional error={errors.role?.message}>
              {(props) => (
                <input
                  {...props}
                  {...register('role')}
                  autoComplete="organization-title"
                  className={inputClass}
                />
              )}
            </Field>
            <Field label="Tender reference" optional error={errors.tenderReference?.message}>
              {(props) => (
                <input {...props} {...register('tenderReference')} className={inputClass} />
              )}
            </Field>
          </div>
        </details>

        <SendPart button="Send quote request" reply={reply} {...sendPart} />
      </form>
    </FormProvider>
  )
}
