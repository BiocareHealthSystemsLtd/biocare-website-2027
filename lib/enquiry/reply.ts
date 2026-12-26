/** What /api/enquiry answers. On failure the WhatsApp link still carries everything typed. */
export type EnquiryReply =
  | { ok: true; reference: string; whatsappUrl: string }
  | { ok: false; error: string; whatsappUrl?: string }
