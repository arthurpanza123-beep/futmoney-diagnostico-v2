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
            background: "radial-gradient(ellipse 80% 55% at 50% 50%, oklch(0.74 0.14 85 / 0.08) 0%, transparent 70%)",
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
      <div className="fm-scene-in relative z-10 mx-auto flex h-full min-h-0 w-full max-w-6xl flex-1 flex-col md:py-8 md:px-6">
        <div className="flex min-h-0 flex-1 overflow-hidden md:rounded-[2rem] md:border md:border-primary/10 md:shadow-[0_50px_120px_-30px_oklch(0_0_0/0.85),0_0_60px_-20px_oklch(0.74_0.14_85/0.18)]">

          {/* Painel de marca — só no desktop */}
          <aside className="relative hidden w-[42%] shrink-0 overflow-hidden border-r border-primary/10 md:flex md:flex-col">
            {/* Imagem do estádio */}
            <img
              src="/images/futmoney-stadium-bg.png"
              alt=""
              className="absolute inset-0 size-full object-cover opacity-40"
            />
            {/* Overlay gradiente para legibilidade */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.135 0.006 248 / 0.55) 0%, oklch(0.135 0.006 248 / 0.82) 55%, oklch(0.135 0.006 248 / 0.96) 100%)",
              }}
            />
            {/* Glow dourado lateral */}
            <div
              aria-hidden="true"
              className="absolute -left-20 top-1/3 size-72 rounded-full"
              style={{ background: "radial-gradient(circle, oklch(0.74 0.14 85 / 0.18), transparent 70%)" }}
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-10">
              {/* Logo topo */}
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 shadow-[0_0_18px_-4px_oklch(0.74_0.14_85/0.5)]">
                  <img
                    src="/images/futmoney-icon-gold.png"
                    alt="FutMoney"
                    width={30}
                    height={30}
                    className="size-7 object-contain"
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-lg font-bold tracking-tight text-foreground">
                    Fut<span className="fm-gold-text">Money</span>
                  </p>
                  <p className="text-[11px] font-light tracking-wide text-muted-foreground/70">
                    Guia inteligente do método
                  </p>
                </div>
              </div>

              {/* Headline central */}
              <div className="max-w-sm">
                <p className="fm-agent-in mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Transforme futebol em renda
                </p>
                <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-foreground text-balance">
                  Do amor pelo jogo ao{" "}
                  <span className="fm-gold-text italic">jogo do dinheiro</span>
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                  Um diagnóstico inteligente que mostra como o seu interesse por
                  futebol pode virar conteúdo — e oportunidade real.
                </p>
              </div>

              {/* Prova social rodapé */}
              <div className="flex items-center gap-6 text-xs text-muted-foreground/70">
                <div>
                  <p className="font-mono text-xl font-semibold text-primary">+12k</p>
                  <p className="mt-0.5">diagnósticos feitos</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="font-mono text-xl font-semibold text-primary">3 min</p>
                  <p className="mt-0.5">para concluir</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Experiência interativa */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <DiagnosisExperience
              lead={lead}
              track={track}
              updateLead={updateLead}
              onStageChange={() => {}}
              onLpClick={handleLpClick}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
