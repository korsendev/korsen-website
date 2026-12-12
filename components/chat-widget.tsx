"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Bot, Send, X } from "lucide-react"
import { CHAT } from "@/lib/content/global"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

type Msg = { role: "user" | "assistant"; content: string }

/** Markdown mínimo y seguro: enlaces, negritas, listas y saltos de línea. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) {
      const external = /^https?:/.test(m[2]) && !m[2].includes("maynode.dev")
      out.push(
        <a key={`${key}-${i++}`} href={m[2]} target={external || m[2].includes("wa.me") ? "_blank" : undefined} rel="noopener noreferrer" className="text-[var(--mn-accent)] underline underline-offset-2">
          {m[1]}
        </a>,
      )
    } else out.push(<strong key={`${key}-${i++}`}>{m[3]}</strong>)
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function Rich({ text }: { text: string }) {
  const lines = text.split("\n")
  return (
    <>
      {lines.map((l, idx) => {
        const item = /^\s*(?:[-*•]|\d+\.)\s+(.*)$/.exec(l)
        if (item) return <div key={idx} className="flex gap-2 pl-1"><span className="text-[var(--mn-accent)]">•</span><span>{inline(item[1], `l${idx}`)}</span></div>
        if (!l.trim()) return <div key={idx} className="h-2" />
        return <div key={idx}>{inline(l.replace(/^#+\s*/, ""), `l${idx}`)}</div>
      })}
    </>
  )
}

/** Asistente de la web: responde con el contenido del sitio y deriva a WhatsApp. */
export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [msgs, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  async function send(text: string) {
    const content = text.trim()
    if (!content || busy) return
    const next: Msg[] = [...msgs, { role: "user", content }]
    setMsgs([...next, { role: "assistant", content: "" }])
    setInput("")
    setBusy(true)
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) })
      if (!res.body) throw new Error("sin cuerpo")
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ""
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        setMsgs([...next, { role: "assistant", content: acc }])
      }
      if (!acc.trim()) setMsgs([...next, { role: "assistant", content: CHAT.error }])
    } catch {
      setMsgs([...next, { role: "assistant", content: CHAT.error }])
    } finally {
      setBusy(false)
    }
  }

  const lastUser = [...msgs].reverse().find((m) => m.role === "user")?.content
  const waUrl = buildWhatsAppUrl(lastUser ? `${CHAT.waPrefix} ${lastUser}` : undefined)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? CHAT.close : CHAT.open}
        aria-expanded={open}
        className="mn-safe-bottom-chat fixed right-5 z-40 grid h-14 w-14 place-items-center rounded-full border border-[var(--mn-border-2)] bg-[var(--mn-surface-2)] text-[var(--mn-accent)] shadow-[var(--mn-card-shadow)] transition-colors hover:border-[var(--mn-accent)] sm:right-7"
      >
        {open ? <X size={24} strokeWidth={1.75} aria-hidden /> : <Bot size={26} strokeWidth={1.75} aria-hidden />}
      </button>

      {open && (
        <section
          role="dialog"
          aria-label={CHAT.title}
          className="mn-chat-panel fixed right-3 z-50 flex flex-col overflow-hidden rounded-[var(--mn-r-xl)] border border-[var(--mn-border-2)] bg-[var(--mn-surface-1)] text-[var(--mn-text)] shadow-[var(--mn-card-shadow-hover)] sm:right-7"
        >
          <header className="flex items-center gap-3 border-b border-[var(--mn-border-1)] px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--mn-lime)] text-[var(--mn-lime-ink)]">
              <Bot size={20} strokeWidth={1.75} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{CHAT.title}</p>
              <p className="text-xs text-[var(--mn-text-3)]">{CHAT.subtitle}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={CHAT.close} className="grid h-9 w-9 place-items-center rounded-full text-[var(--mn-text-2)] hover:bg-[var(--mn-surface-3)]">
              <X size={18} aria-hidden />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm leading-relaxed" aria-live="polite">
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[var(--mn-surface-3)] px-3.5 py-2.5 text-[var(--mn-text-2)]">{CHAT.greeting}</div>
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {CHAT.suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-[var(--mn-chip-border)] bg-[var(--mn-chip-bg)] px-3 py-1.5 text-xs text-[var(--mn-text-2)] transition-colors hover:border-[var(--mn-accent)] hover:text-[var(--mn-text)]">
                    {s}
                  </button>
                ))}
              </div>
            )}
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-[var(--mn-lime)] px-3.5 py-2.5 text-[var(--mn-lime-ink)]">{m.content}</div>
              ) : (
                <div key={i} className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[var(--mn-surface-3)] px-3.5 py-2.5 text-[var(--mn-text)]">
                  {m.content ? <Rich text={m.content} /> : <span className="mn-typing" aria-label={CHAT.typing}><i /><i /><i /></span>}
                </div>
              ),
            )}
          </div>

          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mx-4 mb-2 rounded-[var(--mn-r-md)] border border-[var(--mn-border-2)] px-3 py-2 text-center text-xs font-medium text-[var(--mn-text-2)] transition-colors hover:border-[var(--mn-accent)] hover:text-[var(--mn-text)]">
            {CHAT.handoff}
          </a>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-end gap-2 border-t border-[var(--mn-border-1)] p-3"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, 1500))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  send(input)
                }
              }}
              rows={1}
              placeholder={CHAT.placeholder}
              aria-label={CHAT.placeholder}
              className="max-h-28 min-h-[44px] flex-1 resize-none rounded-[var(--mn-r-lg)] border border-[var(--mn-border-2)] bg-[var(--mn-surface-2)] px-3 py-2.5 text-sm text-[var(--mn-text)] outline-none focus:border-[var(--mn-accent)]"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label={CHAT.send} className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--mn-r-md)] bg-[var(--mn-lime)] text-[var(--mn-lime-ink)] transition-opacity disabled:opacity-40">
              <Send size={18} aria-hidden />
            </button>
          </form>
        </section>
      )}
    </>
  )
}
