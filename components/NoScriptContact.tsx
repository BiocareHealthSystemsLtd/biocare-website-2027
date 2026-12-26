import { getSettings } from '@/lib/get-settings'
import { telLink } from '@/lib/site-settings'

/** The forms need JavaScript; without it, buyers get the phone number and email instead. */
export async function NoScriptContact() {
  const { salesPhone, email } = await getSettings()
  return (
    <noscript>
      <p className="mb-6 rounded-card border border-rule p-4">
        This form needs JavaScript, which is off in your browser. Call{' '}
        <a href={telLink(salesPhone)} className="text-blue underline">
          {salesPhone}
        </a>{' '}
        or write to{' '}
        <a href={`mailto:${email}`} className="text-blue underline">
          {email}
        </a>{' '}
        instead.
      </p>
    </noscript>
  )
}
