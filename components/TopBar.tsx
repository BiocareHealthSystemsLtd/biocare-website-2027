import { whatsappLink } from '@/lib/enquiry/whatsapp'

const linkClass =
  'inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline focus-visible:outline-white!'

const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: 1.5,
  'aria-hidden': true,
  className: 'shrink-0 stroke-sky',
} as const

export function TopBar() {
  return (
    <div className="bg-indigo text-label text-white">
      <div className="mx-auto flex max-w-[1280px] items-center gap-x-6 px-4 md:px-8">
        <a href="tel:+254723835776" className={linkClass}>
          <svg {...iconProps}>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          <span>
            Sales <span className="tabular font-semibold">0723 835776</span>
          </span>
        </a>
        <a href={whatsappLink('Hello Biocare, I have a question.')} className={linkClass}>
          <svg {...iconProps}>
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
          </svg>
          WhatsApp us
        </a>
        <p className="ml-auto hidden lg:block">
          Ngara showroom: Mon to Fri 8:00 to 5:00, Sat 9:00 to 1:00
        </p>
      </div>
    </div>
  )
}
