import { formatTime, showroomMap, telLink, type SiteSettings } from '@/lib/site-settings'

const linkClass = 'inline-flex min-h-11 items-center text-blue underline'

/** Address, hours, phones and email, read from Settings. */
export function ShowroomDetails({ settings }: { settings: SiteSettings }) {
  const { address, salesPhone, officePhone, email } = settings
  const rows = [
    {
      label: 'Showroom and workshop',
      value: (
        <address className="not-italic">
          {address}
          <br />
          Behind Makini Herbal Clinic.
          <br />
          <a href={showroomMap.directions} className={linkClass}>
            Get directions
          </a>
        </address>
      ),
    },
    {
      label: 'Opening hours',
      value: (
        <p className="tabular">
          Monday to Friday, {formatTime(settings.weekdayOpens)} to{' '}
          {formatTime(settings.weekdayCloses)}
          <br />
          Saturday, {formatTime(settings.saturdayOpens)} to {formatTime(settings.saturdayCloses)}
          <br />
          Closed on Sunday and public holidays
        </p>
      ),
    },
    {
      label: 'Sales and quotes',
      value: (
        <a href={telLink(salesPhone)} className={`tabular ${linkClass}`}>
          {salesPhone}
        </a>
      ),
    },
    {
      label: 'Office',
      value: (
        <a href={telLink(officePhone)} className={`tabular ${linkClass}`}>
          {officePhone}
        </a>
      ),
    },
    {
      label: 'Email',
      value: (
        <a href={`mailto:${email}`} className={`break-all ${linkClass}`}>
          {email}
        </a>
      ),
    },
  ]
  return (
    <dl className="border-b border-rule">
      {rows.map(({ label, value }) => (
        <div key={label} className="border-t border-rule py-4">
          <dt className="mb-1 text-label font-medium text-slate">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
