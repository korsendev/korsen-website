/** Contacto §9 */
export const CONTACTO = {
  seoTitle: "Contacto",
  seoDescription: "Hablemos de tu proyecto. Respondemos en menos de 24 horas, en tu zona horaria.",
  label: "CONTACTO",
  title: "Hablemos de tu",
  accent: "proyecto.",
  intro: "Respondemos en menos de 24 horas, en tu zona horaria.",
  cta: { label: "Evaluar mi proyecto", href: "/diagnostico" },
  channels: [
    { kicker: "Web", value: "maynode.dev", href: "/" },
    { kicker: "Correo", value: "team@maynode.dev", href: "mailto:team@maynode.dev" },
    { kicker: "Teléfono / WhatsApp", value: "+1 (849) 439-3578", href: "tel:+18494393578" },
    { kicker: "Sede", value: "República Dominicana · remoto global" },
  ] as { kicker: string; value: string; href?: string }[],
} as const
