import { getChatSystemPrompt } from "@/lib/chat-knowledge"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type Msg = { role: "user" | "assistant"; content: string }

const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5"
const MAX_TURNS = 12
const MAX_CHARS = 1500

/* Límite simple por IP (en memoria, por instancia): 20 mensajes cada 10 minutos. */
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 20
const hits = new Map<string, number[]>()
function rateLimited(ip: string): boolean {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  return list.length > LIMIT
}

function sanitize(input: unknown): Msg[] | null {
  if (!Array.isArray(input)) return null
  const msgs = input
    .filter((m): m is Msg => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS).trim() }))
    .filter((m) => m.content)
    .slice(-MAX_TURNS)
  while (msgs.length && msgs[0].role !== "user") msgs.shift()
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null
  return msgs
}

const plain = (text: string, status = 200) =>
  new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } })

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon"
  if (rateLimited(ip)) return plain("Has enviado muchos mensajes seguidos. Espera unos minutos o escríbenos por WhatsApp.", 429)

  let body: { messages?: unknown }
  try {
    body = await req.json()
  } catch {
    return plain("Solicitud no válida.", 400)
  }
  const messages = sanitize(body.messages)
  if (!messages) return plain("Solicitud no válida.", 400)

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return plain("El asistente no está disponible ahora mismo. Escríbenos por WhatsApp y te respondemos enseguida.", 503)

  const upstream = await fetch(`${process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com"}/v1/messages`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 600,
      stream: true,
      // El contenido del sitio va en caché: solo se cobra completo la primera vez
      system: [{ type: "text", text: getChatSystemPrompt(), cache_control: { type: "ephemeral" } }],
      messages,
    }),
  }).catch(() => null)

  if (!upstream || !upstream.ok || !upstream.body) {
    if (upstream) console.error("[chat] Anthropic", upstream.status, await upstream.text().catch(() => ""))
    return plain("No pude responder en este momento. Escríbenos por WhatsApp y te atendemos.", 502)
  }

  // Convierte el SSE de Anthropic en texto plano en streaming
  const reader = upstream.body.getReader()
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  let buffer = ""
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done, value } = await reader.read()
      if (done) {
        controller.close()
        return
      }
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split("\n")
      buffer = lines.pop() ?? ""
      for (const line of lines) {
        if (!line.startsWith("data:")) continue
        try {
          const ev = JSON.parse(line.slice(5))
          if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") controller.enqueue(encoder.encode(ev.delta.text))
        } catch {
          /* línea incompleta o ping */
        }
      }
    },
    cancel() {
      reader.cancel().catch(() => {})
    },
  })

  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" } })
}
