"use client"

import { ArrowRight } from "lucide-react"

interface SceneIntroProps {
  onStart: () => void
}

export function SceneIntro({ onStart }: SceneIntroProps) {
  return (
    <div className="relative flex flex-col">
      {/* Aura dourada respirando atrás do título */}
      <div
        aria-hidden="true"
        className="fm-aura pointer-events-none absolute -top-10 left-1/2 -z-10 h-56 w-[130%] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 30%, oklch(0.74 0.14 85 / 0.12), transparent 72%)",
        }}
      />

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
        <span className="fm-reveal-mask block overflow-hidden">
          <span className="fm-shimmer-text block italic" style={{ animationDelay: "0.21s" }}>
            FutMoney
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

      <button
        type="button"
        onClick={onStart}
        className="fm-gold-btn fm-agent-in fm-d-6 fm-sheen-sweep mt-9 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
      >
        Começar diagnóstico
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>

      <p className="fm-agent-in fm-d-6 mt-3.5 text-center text-[11px] text-muted-foreground/60">
        Leva menos de 1 minuto · sem promessa de renda
      </p>
    </div>
  )
}
