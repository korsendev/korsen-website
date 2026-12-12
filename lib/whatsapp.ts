import { SITE, WHATSAPP } from "@/lib/content/global"

/** Número de WhatsApp en E.164, solo dígitos y sin + (ej. RD: 18494393578). Fuente única: SITE.phoneE164. */
export function getWhatsAppNumber(): string {
  return SITE.phoneE164.replace(/\D/g, "")
}

export function buildWhatsAppUrl(message: string = WHATSAPP.message): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`
}
