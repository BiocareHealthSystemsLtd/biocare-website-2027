const DEFAULT_NUMBER = '254723835776'

/** A wa.me link that opens a chat with Biocare sales with the message already typed. */
export function whatsappLink(
  message: string,
  number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_NUMBER,
): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
