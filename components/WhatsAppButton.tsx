import { whatsappLink } from '@/lib/enquiry/whatsapp'

type WhatsAppButtonProps = {
  message: string
  /** What the button is about, for screen readers when several are on the page. */
  about?: string
  className?: string
}

export function WhatsAppButton({ message, about, className = '' }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-button bg-whatsapp px-5 font-semibold text-ink hover:underline ${className}`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="1.5"
        aria-hidden="true"
        className="shrink-0 stroke-ink"
      >
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      </svg>
      <span>
        Ask on WhatsApp
        {about ? <span className="sr-only"> about {about}</span> : null}
      </span>
    </a>
  )
}
