"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  CHECKOUT_URL,
  EVENT_SCORES,
  type FMEvent,
  type FMEventType,
  initialLead,
  type MockLead,
  onCheckoutClick,
  onStepCompleted,
} from "@/lib/futmoney"
import { DiagnosisExperience } from "@/components/futmoney/diagnosis-experience"
import { EventLoggerMock } from "@/components/futmoney/event-logger-mock"

export default function Page() {
  const [stage, setStage] = useState(0)
  const [lead, setLead] = useState<MockLead>(initialLead)
  const [events, setEvents] = useState<FMEvent[]>([])
  const leadRef = useRef(lead)
  leadRef.current = lead
  const viewedRef = useRef(false)

  const track = useCallback(
    (type: FMEventType, data?: Record<string, string>) => {
      const event: FMEvent = { type, at: Date.now(), data }
      setEvents((prev) => [...prev, event])
      setLead((prev) => ({ ...prev, score: prev.score + EVENT_SCORES[type] }))
    },
    [],
  )

  const updateLead = useCallback((partial: Partial<MockLead>) => {
    setLead((prev) => ({ ...prev, ...partial }))
  }, [])

  useEffect(() => {
    if (viewedRef.current) return
    viewedRef.current = true
    track("page_view")
    onStepCompleted("start", leadRef.current)
  }, [track])

  function handleLpClick() {
    track("clicked_checkout")
    onCheckoutClick(leadRef.current)
    if (window.self !== window.top) {
      window.open(CHECKOUT_URL, "_blank", "noopener,noreferrer")
    } else {
      window.location.href = CHECKOUT_URL
    }
  }

  return (
    <main className="relative flex h-dvh flex-col overflow-hidden">
      {/* Fundo cinematográfico em camadas — apenas para PC usa estádio com mais opacidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Estádio desfocado */}
        <div
          className="absolute inset-x-0 top-0 h-[55%] bg-cover bg-center opacity-[0.18] md:opacity-[0.22]"
          style={{
            backgroundImage: "url(/images/futmoney-stadium-bg.png)",
            maskImage: "linear-gradient(180deg, black 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, black 0%, transparent 100%)",
          }}
        />
        {/* Gradiente vertical de profundidade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.105 0.007 248) 0%, oklch(0.15 0.008 248) 50%, oklch(0.115 0.007 248) 100%)",
          }}
        />
        {/* Grid técnico blueprint */}
        <div className="fm-grid-overlay absolute inset-0" />
        {/* Aura dourada respirando no topo */}
        <div
          className="fm-aura absolute -top-32 inset-x-0 h-72"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 0%, oklch(0.74 0.14 85 / 0.1), transparent 70%)",
          }}
        />
        {/* Vinheta lateral para focar o centro em telas largas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 75% at 50% 45%, transparent 35%, oklch(0.08 0.006 248 / 0.85) 100%)",
          }}
        />
      </div>

      {/*
        Layout responsivo:
        - Mobile: ocupa 100% da viewport, sem margem
        - PC (md+): centralizado com largura máxima, padding vertical,
          card com borda e sombra flutuante
      */}
      <div className="fm-scene-in mx-auto flex h-full min-h-0 w-full max-w-xl flex-1 flex-col md:py-6">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-background/60 backdrop-blur-sm md:rounded-3xl md:border md:border-border md:shadow-[0_40px_80px_-24px_oklch(0_0_0/0.7)]">
          <DiagnosisExperience
            lead={lead}
            track={track}
            updateLead={updateLead}
            onStageChange={setStage}
            onLpClick={handleLpClick}
          />
        </div>
      </div>

      {/* Logger de dev — invisível em produção real, discreto no dev */}
      <EventLoggerMock events={events} lead={lead} />
    </main>
  )
}
