"use client"

import { useState } from "react"
import { Activity, X } from "lucide-react"
import type { FMEvent, MockLead } from "@/lib/futmoney"

interface EventLoggerMockProps {
  events: FMEvent[]
  lead: MockLead
}

export function EventLoggerMock({ events, lead }: EventLoggerMockProps) {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-3 left-3 z-50 flex size-7 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground/50 opacity-40 backdrop-blur-sm transition-opacity hover:opacity-100"
        aria-label="Abrir log de eventos (dev)"
      >
        <Activity className="size-3.5" aria-hidden="true" />
      </button>
    )
  }

  return (
    <div className="fm-glass fixed bottom-3 left-3 z-50 w-64 rounded-xl border border-border p-3 text-xs">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-mono font-semibold text-primary">dev · score {lead.score}</p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fechar log de eventos"
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
      <p className="mb-2 font-mono text-muted-foreground">
        step: {lead.currentStep} · perfil: {lead.profile || "—"}
      </p>
      <ul className="flex max-h-40 flex-col gap-1 overflow-y-auto font-mono text-muted-foreground">
        {events.length === 0 && <li>nenhum evento ainda</li>}
        {events.map((e, i) => (
          <li key={`${e.type}-${i}`} className="truncate">
            {new Date(e.at).toLocaleTimeString("pt-BR")} · {e.type}
          </li>
        ))}
      </ul>
    </div>
  )
}
