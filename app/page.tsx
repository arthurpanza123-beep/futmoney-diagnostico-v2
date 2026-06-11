"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  CHECKOUT_URL,
  type FMEventType,
  initialLead,
  type MockLead,
  onCheckoutClick,
  onStepCompleted,
} from "@/lib/futmoney"
import { DiagnosisExperience } from "@/components/futmoney/diagnosis-experience"

export default function Page() {
  const [lead, setLead] = useState<MockLead>(initialLead)
  const leadRef = useRef(lead)
  leadRef.current = lead
  const viewedRef = useRef(false)

  const track = useCallback(
    (type: FMEventType, data?: Record<string, string>) => {
      setLead((prev) => ({ ...prev }))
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
    <main className="relative isolate flex h-dvh w-full flex-col overflow-hidden" style={{ maxWidth: "100vw" }}>
      {/* Campo de futebol + neon dourado como fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ clipPath: "inset(0)" }}
      >
        <div className="fm-field-bg absolute inset-0" />
        {/* Aura neon dourada respirando no centro */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 55% at 50% 50%, oklch(0.74 0.14 85 / 0.07) 0%, transparent 70%)",
            animation: "fm-field-pulse 6s ease-in-out infinite",
          }}
        />
        {/* Brilho dourado no topo */}
        <div
          className="absolute inset-x-0 top-0 h-48"
          style={{
            background: "radial-gradient(ellipse 70% 100% at 50% 0%, oklch(0.74 0.14 85 / 0.1) 0%, transparent 75%)",
          }}
        />
      </div>

      {/* Conteúdo acima do grid */}
      <div className="fm-scene-in relative z-10 mx-auto flex h-full min-h-0 w-full max-w-xl flex-1 flex-col md:py-6">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:rounded-3xl md:border md:border-white/[0.06] md:shadow-[0_40px_80px_-24px_oklch(0_0_0/0.7)]">
          <DiagnosisExperience
            lead={lead}
            track={track}
            updateLead={updateLead}
            onStageChange={() => {}}
            onLpClick={handleLpClick}
          />
        </div>
      </div>
    </main>
  )
}
