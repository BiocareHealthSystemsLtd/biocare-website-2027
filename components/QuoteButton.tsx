import { whatsappLink } from '@/lib/enquiry/whatsapp'

type QuoteButtonProps = { item?: string; className?: string }

/** The one main action. Opens WhatsApp until the quote form exists (phase 3), then goes to /quote. */
export function QuoteButton({ item = '', className = '' }: QuoteButtonProps) {
  return (
    <a
      href={whatsappLink(`Hello Biocare, I would like to request a quote for: ${item}`)}
      className={`inline-flex h-12 items-center justify-center rounded-button bg-plum font-semibold whitespace-nowrap text-white hover:bg-plum-deep active:bg-plum-deep ${className}`}
    >
      Request a quote
    </a>
  )
}
