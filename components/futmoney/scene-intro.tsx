"use client"

import { useState } from "react"
import { ArrowRight, User } from "lucide-react"

interface SceneIntroProps {
  onStart: (name: string) => void
}

export function SceneIntro({ onStart }: SceneIntroProps) {
  const [name, setName] = useState("")
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim().length < 2) {
      setError("Coloca seu nome para continuar.")
      return
    }
    setError(null)
    onStart(name.trim())
  }

  return (
    <div className="relative flex flex-col">

      <span className="fm-pop-in fm-d-1 inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary backdrop-blur-sm">
        Diagnóstico exclusivo
      </span>

      <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.04] tracking-tight text-foreground">
        <span className="fm-reveal-mask block overflow-hidden">
          <span className="block" style={{ animationDelay: "0.05s" }}>
            Antes de
          </span>
        </span>
        <span className="fm-reveal-mask block overflow-hidden">
          <span className="block" style={{ animationDelay: "0.13s" }}>
            revelar o
          </span>
        </span>
        <span className="mt-2 flex items-center gap-3.5">
          {/* Bola de futebol 3D com a logo sobreposta */}
          <span
            aria-hidden="true"
            className="fm-pop-in fm-d-2 pointer-events-none inline-flex shrink-0"
          >
            <span className="fm-ball-stage fm-ball-stage-sm">
              <span className="fm-ball">
                <span className="fm-ball-texture" />
                <span className="fm-ball-shade" />
                <span className="fm-ball-shine" />
              </span>
              <span className="fm-ball-badge">
                <img
                  src="/images/futmoney-icon-gold.png"
                  alt=""
                  className="fm-ball-logo"
                />
              </span>
              <span className="fm-ball-shadow" />
            </span>
          </span>
          <span className="fm-reveal-mask block overflow-hidden">
            <span className="fm-shimmer-text block italic" style={{ animationDelay: "0.21s" }}>
              FutMoney
            </span>
          </span>
        </span>
      </h1>

      <p className="fm-agent-in fm-d-4 mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground text-pretty">
        Vamos entender, em 3 etapas rápidas, se esse método combina com o seu
        momento — e montar um diagnóstico só seu.
      </p>

      <ul className="fm-agent-in fm-d-5 mt-8 flex flex-col gap-3 border-l border-white/[0.08] pl-4">
        {[
          "Seu perfil com futebol",
          "Sua relação com conteúdo",
          "Seu objetivo principal",
        ].map((item, i) => (
          <li key={item} className="flex items-center gap-3">
            <span className="font-mono text-[11px] tabular-nums text-primary/70">
              0{i + 1}
            </span>
            <span className="text-sm text-foreground/80">{item}</span>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="fm-agent-in fm-d-6 mt-9 flex flex-col gap-3">
        <div className="relative">
          <User
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/50"
            aria-hidden="true"
          />
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); if (error) setError(null) }}
            placeholder="Qual é o seu nome?"
            autoComplete="given-name"
            aria-label="Seu nome"
            aria-invalid={!!error}
            className="w-full rounded-2xl border border-white/[0.09] bg-white/[0.05] py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 backdrop-blur-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-destructive/60 transition-colors"
          />
        </div>
        {error && (
          <p className="text-xs text-destructive" role="alert">{error}</p>
        )}
        <button
          type="submit"
          className="fm-gold-btn fm-sheen-sweep flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
        >
          Começar diagnóstico
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </form>

      <p className="fm-agent-in fm-d-7 mt-3.5 text-center text-[11px] text-muted-foreground/60">
        Leva menos de 1 minuto · sem promessa de renda
      </p>
    </div>
  )
}
