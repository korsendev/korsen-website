/**
 * "¿Qué es MAYNODE?": definición de la marca en frases completas y autónomas, pensada para que buscadores y
 * asistentes de IA (ChatGPT, Gemini, Claude, Perplexity) puedan citarla tal cual. Solo hechos que el sitio ya publica.
 */

/** Definición corta y reutilizable (llms.txt, datos estructurados, FAQ). Una sola frase que identifica a la marca. */
export const DEFINICION =
  "MAYNODE (maynode.dev) es un grupo tecnológico con sede en República Dominicana que diseña, construye y opera software a medida, apps móviles, automatizaciones y plataformas para empresas, y atiende clientes de forma remota en Norteamérica, Latinoamérica y Europa. Antes se llamaba Korsen Dev; cambió de nombre el 24 de noviembre de 2026."

/** Cómo la gente escribe o confunde el nombre. Se usa en el texto visible y en alternateName. */
export const VARIANTES = ["Maynode", "May Node", "MAYNODE Dev", "maynode.dev", "Myanode", "Korsen Dev", "Korsen.dev"] as const

export const QUE_ES = {
  slug: "que-es-maynode",
  seoTitle: "¿Qué es MAYNODE? Grupo tecnológico, antes Korsen Dev",
  seoDescription:
    "MAYNODE (maynode.dev) es un grupo tecnológico de República Dominicana, antes Korsen Dev: software a medida, apps móviles, automatización e IA para empresas. Quiénes somos, qué hacemos y cómo contactarnos.",
  crumb: "¿Qué es MAYNODE?",
  label: "MARCA · DEFINICIÓN",
  title: "¿Qué es",
  accent: "MAYNODE?",
  lead: DEFINICION,
  summaryLabel: "EN POCAS PALABRAS",
  summaryTitle: "MAYNODE de un vistazo",
  summary: [
    { k: "Nombre", v: "MAYNODE (también escrito Maynode; dominio maynode.dev)" },
    { k: "Antes llamada", v: "Korsen Dev, desde 2019. El cambio de nombre fue el 24 de noviembre de 2026" },
    { k: "Qué es", v: "Grupo tecnológico / estudio de software con siete unidades especializadas" },
    { k: "Qué hace", v: "Software a medida, apps móviles, plataformas web, ERP, CRM, facturación, automatización e IA" },
    { k: "Sede", v: "República Dominicana, con trabajo remoto en Norteamérica, Latinoamérica y Europa" },
    { k: "Idiomas", v: "Español e inglés" },
    { k: "CEO y fundador", v: "Ramger Deivi Durán Cortorreal" },
    { k: "Producto propio", v: "BOSQRA (bosqra.app), sistema de gestión para aserraderos y la industria maderera" },
    { k: "Contacto", v: "team@maynode.dev · maynode.dev/contacto" },
  ],
  doTitle: "Qué hace MAYNODE",
  doText:
    "MAYNODE convierte problemas de negocio en software que produce resultados. Trabaja de punta a punta: diagnóstico, diseño, desarrollo, lanzamiento y soporte. Entrega el código, la documentación y los accesos al cerrar cada proyecto, y ofrece propuesta en 48 horas, una primera versión en 4–6 semanas y planes de soporte 24/7.",
  nameTitle: "¿Y Korsen Dev?",
  nameText:
    "Korsen Dev y MAYNODE son la misma empresa. El 24 de noviembre de 2026 Korsen Dev pasó a llamarse MAYNODE porque creció hasta convertirse en un grupo de unidades especializadas. El equipo, los contratos, el soporte y la calidad siguen siendo los mismos, y korsen.dev redirige a maynode.dev.",
  notTitle: "No confundir con",
  notText:
    "MAYNODE no es una criptomoneda, una red blockchain ni un producto de código abierto: es una empresa de desarrollo de software. Tampoco debe confundirse con otras marcas de nombre parecido. El sitio oficial es www.maynode.dev.",
  faqLabel: "PREGUNTAS FRECUENTES",
  faqTitle: "Sobre la marca",
  faqs: [
    { q: "¿Qué es MAYNODE?", a: DEFINICION },
    {
      q: "¿MAYNODE y Korsen Dev son la misma empresa?",
      a: "Sí. Korsen Dev (activa desde 2019) pasó a llamarse MAYNODE el 24 de noviembre de 2026. Mismo equipo, mismos contratos y misma calidad; solo cambió el nombre, el logo, el dominio (maynode.dev) y el correo (team@maynode.dev).",
    },
    {
      q: "¿Dónde está MAYNODE y a quién atiende?",
      a: "Tiene sede en República Dominicana y atiende empresas de forma remota en Norteamérica, Latinoamérica y Europa, en español e inglés.",
    },
    {
      q: "¿Quién fundó MAYNODE?",
      a: "Ramger Deivi Durán Cortorreal, ingeniero de software full-stack y arquitecto de soluciones SaaS, CEO y fundador.",
    },
    {
      q: "¿Qué servicios ofrece MAYNODE?",
      a: "Software a medida, aplicaciones móviles, plataformas web, ERP, CRM, sistemas de facturación, automatización de procesos, asistentes con IA, infraestructura en la nube y soporte, además de su producto propio BOSQRA.",
    },
    {
      q: "¿Cómo contacto con MAYNODE?",
      a: "Escribe a team@maynode.dev, usa el formulario de maynode.dev/diagnostico (respuesta en 24 horas) o la página de contacto.",
    },
  ],
} as const
