# MAYNODE — maynode.dev

Sitio web corporativo de MAYNODE (Next.js 16 + Tailwind v4). Lanzamiento: 24 de noviembre de 2026.

## Desarrollo
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Estructura
- `app/`: rutas (`/`, `/soluciones`, `/servicios`, `/proyectos`, `/productos`, `/como-trabajamos`, `/nosotros`, `/diagnostico`, `/contacto`, `/blog`, `/tecnologias/[slug]`).
- `components/`: secciones y `components/ui/` (primitivos del sistema de diseño).
- `lib/content/*.ts`: textos, uno por sección o página. `lib/projects-data.ts`: proyectos.
- `docs/maynode/`: sistema de diseño, tokens y copy (fuente de verdad).
- `public/brand/`: logos, isotipo, foto del CEO y mapas.

Los videos de marca no se versionan (`*.mp4` en `.gitignore`).

## Contacto y WhatsApp
El número vive en un solo lugar: `SITE.phone` / `SITE.phoneE164` en `lib/content/global.ts`. Botón flotante, formulario de diagnóstico, CTA, encabezado, pie, contacto, JSON-LD y `llms.txt` lo leen de ahí.

## Asistente virtual (chatbot)
- Widget: `components/chat-widget.tsx` (botón flotante sobre el de WhatsApp). Textos en `CHAT` (`lib/content/global.ts`).
- API: `app/api/chat/route.ts` → Claude (Anthropic) en streaming.
- Conocimiento: `lib/chat-knowledge.ts` usa `buildLlmsFull()`, el mismo contenido de `/llms-full.txt`; al cambiar el copy del sitio, el asistente se actualiza solo.
- Variables de entorno (Vercel):
  - `ANTHROPIC_API_KEY` (obligatoria; sin ella el chat responde derivando a WhatsApp).
  - `ANTHROPIC_MODEL` (opcional, por defecto `claude-haiku-5-5`).
