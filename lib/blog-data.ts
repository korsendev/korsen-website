export type BlogPost = {
  slug: string
  title: string
  /** Fecha legible en español */
  date: string
  /** Fecha ISO para metadatos */
  isoDate: string
  readTime: string
  excerpt: string
  category: string
  /** Solución o servicio de MAYNODE relacionado con el tema del artículo. Sin href, enlaza a /soluciones/{slug}. */
  related: { slug: string; title: string; href?: string }
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "alerta-teamviewer-cve-2026-125690",
    title: "Alerta crítica en TeamViewer: 10 recomendaciones para proteger tu empresa",
    date: "9 de diciembre de 2026",
    isoDate: "2026-12-09",
    readTime: "5 min de lectura",
    excerpt: "TeamViewer corrigió una vulnerabilidad con la puntuación máxima de gravedad (10.0). Qué pasó, qué versiones son seguras y 10 pasos para proteger tus equipos hoy.",
    category: "Seguridad",
    related: { slug: "infraestructura-seguridad-y-soporte", title: "Infraestructura, seguridad y soporte", href: "/servicios/infraestructura-seguridad-y-soporte" },
    content: `
El 7 de diciembre de 2026, TeamViewer publicó el boletín de seguridad TV-2026-1017 sobre una cadena de vulnerabilidades en sus clientes, registrada como **CVE-2026-125690**. Recibió una puntuación CVSS de **10.0 sobre 10**, la máxima posible.

## Qué pasó
- **Ejecución remota de código:** un atacante podría ejecutar código en un equipo con una versión vulnerable de TeamViewer.
- **Sin contraseña ni clics:** no necesita autenticarse ni que la víctima haga nada.
- **A través de la red:** se puede explotar a distancia.
- **Productos afectados:** TeamViewer Remote, Tensor y ONE, incluidos el cliente completo, Host, QuickSupport y Portable.

TeamViewer informó que no tiene indicios de que la falla se haya aprovechado y que, por ahora, no publicará los detalles técnicos para dar tiempo a que todos actualicen. Como protección temporal, los equipos sin actualizar solo aceptan conexiones de contactos con los que ya se habían conectado antes. Esa medida ayuda, pero **no reemplaza la actualización**.

## Versiones corregidas
- **Windows, macOS y Linux (Full Client, Host, QuickSupport):** 15.84.7
- **Windows ARM:** 15.84.7
- **TeamViewer Portable (Windows):** 15.84.7
- **QuickSupport para iOS:** 15.84.419
- **QuickSupport para Android:** 15.84.325

Si usas una versión antigua o de mantenimiento, revisa el boletín oficial: TeamViewer también publicó parches para esas ramas.

## 10 recomendaciones para proteger tu empresa
1. **Actualiza hoy.** Instala la versión 15.84.7 o posterior en todas las computadoras, y la versión corregida de QuickSupport en los teléfonos desde la App Store o Google Play.
2. **Haz un inventario.** Busca cada equipo que tenga TeamViewer instalado, incluidos los de soporte, los del personal remoto y los que casi nadie usa. Un equipo olvidado es el que queda sin actualizar.
3. **Si no puedes actualizar, apágalo.** TeamViewer recomienda detener sus aplicaciones y servicios en los equipos que todavía no tengan el parche.
4. **Desinstala lo que no uses.** Si un equipo ya no necesita acceso remoto, elimina TeamViewer. Cada programa de más es una puerta de más.
5. **Activa las actualizaciones automáticas.** Configura TeamViewer para que se actualice solo y no dependa de que alguien se acuerde.
6. **Protege las cuentas con dos factores.** Activa la verificación en dos pasos en todas las cuentas de TeamViewer de la empresa.
7. **Limita quién puede conectarse.** Usa la lista de permitidos para que solo las cuentas de tu empresa puedan entrar a tus equipos.
8. **Revisa las conexiones recientes.** Mira el historial de sesiones y busca accesos en horarios raros o de cuentas que no reconoces.
9. **No dejes el acceso remoto solo.** En servidores y equipos críticos, agrega capas como una VPN, una red separada o un acceso controlado por identidad.
10. **Ten un plan para cuando algo falle.** Respaldos que se prueban de verdad, una lista de contactos para emergencias y pasos claros para aislar un equipo comprometido.

## Cómo revisar tu versión
- **Windows y macOS:** abre TeamViewer y entra en Ayuda, luego Acerca de TeamViewer.
- **Linux:** escribe teamviewer --version en la terminal.
- **Teléfonos:** busca TeamViewer QuickSupport en la App Store o Google Play y revisa si tiene una actualización pendiente.

## Cómo te ayudamos en MAYNODE
Revisamos los equipos de tu empresa, aplicamos las actualizaciones de seguridad, configuramos el acceso remoto con verificación en dos pasos y listas de permitidos, y dejamos respaldos automáticos funcionando. Con nuestros planes de soporte, las alertas como esta se atienden el mismo día.

Fuente: boletín de seguridad TV-2026-1017 de TeamViewer y registro CVE-2026-125690 del NIST.
    `,
  },
  {
    slug: "optimizacion-velocidad-ventas",
    title: "Por qué la velocidad de tu web afecta tus ventas",
    date: "1 de agosto de 2026",
    isoDate: "2026-08-01",
    readTime: "4 min de lectura",
    excerpt: "Una web lenta pierde visitas antes de que lean tu oferta. Qué revisamos primero y cómo se corrige.",
    category: "Rendimiento",
    related: { slug: "capta-clientes-en-internet", title: "Capta clientes en internet" },
    content: `
Una persona que llega a tu web desde el teléfono decide en segundos si se queda. Si la página tarda en mostrar algo útil, se va, y la visita que pagaste con publicidad o ganaste en Google no se convierte en contacto.

## Qué pasa cuando tu web es lenta
- **Se pierden visitas:** quien no ve contenido rápido vuelve atrás, sobre todo en móvil y con conexiones lentas.
- **Se pierde confianza:** una web que tarda proyecta una operación poco cuidada.
- **Se pierde posicionamiento:** los buscadores tienen en cuenta la velocidad y la experiencia móvil al ordenar los resultados.

## Qué revisamos primero
- **Imágenes pesadas:** fotos sin comprimir ni dimensionar para cada pantalla.
- **Scripts de terceros:** chats, analítica y píxeles que se cargan antes que el contenido.
- **Servidor y caché:** dónde está alojada la web y si se sirve desde un punto cercano a tu cliente.
- **Código innecesario:** plantillas que cargan funciones que tu sitio no usa.

## Cómo lo trabajamos en MAYNODE
Medimos el rendimiento y la accesibilidad antes de tocar nada, corregimos primero lo que más pesa y volvemos a medir. También probamos en móviles de gama baja, porque ahí es donde una web lenta se nota más.

Un sitio corporativo a la medida lo entregamos en 7 días, ya pensado para cargar rápido, conectado a WhatsApp y con analítica para medir resultados.
    `,
  },
  {
    slug: "automatizacion-ia-costos-operativos",
    title: "Cómo la automatización con IA libera tiempo en tu empresa",
    date: "15 de julio de 2026",
    isoDate: "2026-07-15",
    readTime: "4 min de lectura",
    excerpt: "Qué tareas repetitivas se pueden automatizar hoy, cómo empezar por una sola y qué debe seguir en manos de una persona.",
    category: "Automatización",
    related: { slug: "atiende-y-vende-con-ia", title: "Atiende y vende con IA" },
    content: `
En muchas empresas el equipo dedica horas a tareas que se repiten todos los días: responder los mismos mensajes, pasar datos de una factura a un sistema, clasificar contactos o actualizar reportes. Son tareas necesarias, pero no requieren criterio humano cada vez.

## Qué se puede automatizar
- **Facturas y pedidos:** leer un documento recibido, extraer los datos y cargarlos en tu sistema de gestión.
- **Atención de primer nivel:** responder las preguntas frecuentes por WhatsApp o web a cualquier hora, y resumir cada conversación.
- **Seguimiento de clientes:** convertir cada mensaje en un contacto con responsable, etapa y recordatorios automáticos.
- **Reportes:** generar y enviar los informes que hoy se arman a mano.

## Cómo empezar
1. **Mapea el proceso:** anota qué se hace, quién lo hace y cuánto tiempo toma.
2. **Elige un solo flujo:** el más repetitivo y con reglas claras.
3. **Pruébalo con datos reales:** y ajusta antes de ampliarlo.
4. **Mide el resultado:** tiempo ahorrado, mensajes respondidos o errores corregidos.

## Qué sigue en manos de una persona
La automatización responde lo frecuente y deja a tu equipo lo importante: una queja delicada, una negociación o una decisión con consecuencias. Por eso los asistentes que construimos pasan la conversación a una persona, con el resumen de lo ocurrido, cuando el caso lo requiere.

El objetivo no es reemplazar a tu equipo, sino darle tiempo para vender, atender mejor y mejorar la operación.
    `,
  },
  {
    slug: "costo-oculto-software-barato",
    title: "El costo oculto del software barato",
    date: "28 de junio de 2026",
    isoDate: "2026-06-28",
    readTime: "5 min de lectura",
    excerpt: "Elegir solo por precio suele salir caro después. Las señales de un sistema que frena tu crecimiento y qué preguntar antes de contratar.",
    category: "Estrategia",
    related: { slug: "centraliza-tu-negocio", title: "Centraliza tu negocio" },
    content: `
El software no es un gasto más: es la base sobre la que opera tu negocio. Cuando se elige solo por el precio más bajo, lo habitual es pagar la diferencia después, en caídas, parches y semanas perdidas.

## Las señales de un sistema que te frena
- **Cambiar algo simple tarda meses:** agregar un método de pago o exportar un reporte se vuelve un proyecto, o el proveedor dice que no es posible.
- **Falla cuando el negocio crece:** el sistema se vuelve lento o se cae cuando aumenta el número de usuarios.
- **Todo se concilia a mano:** los datos viven en hojas de cálculo porque los sistemas no se conectan entre sí.
- **Nadie conoce el sistema por dentro:** no hay documentación y todo depende de una sola persona.

## Qué preguntar antes de contratar
- ¿El código y los accesos serán míos al terminar?
- ¿Hay documentación y manual de usuario?
- ¿Cómo se protegen los datos y se hacen los respaldos?
- ¿Quién me atiende después del lanzamiento y en cuánto tiempo responde?
- ¿Se puede conectar con las herramientas que ya uso?

## Cómo lo hacemos en MAYNODE
- **Tu sistema es tuyo:** al cierre entregamos el código, la documentación y los accesos.
- **Seguridad desde el diseño:** buenas prácticas OWASP, cifrado en tránsito y en reposo, respaldos automáticos y control de accesos por rol.
- **Calidad en cada entrega:** pruebas automatizadas y revisión de código.
- **Soporte con tiempos definidos:** planes con respuesta desde 1 hora, 24/7.

Un buen sistema no es el más caro ni el más barato: es el que seguirá funcionando cuando tu negocio sea el doble de grande.
    `,
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}
