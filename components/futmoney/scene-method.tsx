"use client"

import { ArrowRight, Clapperboard, Sparkles, Trophy, Users } from "lucide-react"

const FLOW = [
  { icon: Trophy, label: "Futebol", desc: "o assunto que você já domina" },
  { icon: Clapperboard, label: "Conteúdo", desc: "vira tema de vídeos e posts" },
  { icon: Users, label: "Audiência", desc: "pessoas que acompanham você" },
  { icon: Sparkles, label: "Oportunidade", desc: "um passo a passo de monetização" },
]

interface SceneMethodProps {
  onContinue: () => void
  name?: string
}

export function SceneMethod({ onContinue, name }: SceneMethodProps) {
  const firstName = name ? name.split(" ")[0] : null
  return (
    <div className="flex flex-col">
      <h2 className="fm-agent-in font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-foreground text-balance">
        {firstName ? `${firstName}, a lógica por trás do ` : "A lógica por trás do "}
        <span className="fm-shimmer-text italic">FutMoney</span>
      </h2>
      <p className="fm-agent-in fm-d-1 mt-2 text-sm leading-relaxed text-muted-foreground">
        Não depende de aposta. O método transforma um interesse que você já tem
        em um caminho com etapas.
      </p>

      <div className="mt-7 flex flex-col gap-1">
        {FLOW.map((block, i) => (
          <div key={block.label} className="flex flex-col">
            <div
              className={`fm-ignite fm-d-${i * 2 + 1} fm-card flex items-center gap-4 rounded-2xl p-4 ${
                i === FLOW.length - 1 ? "fm-card-active" : ""
              }`}
            >
              <span
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${
                  i === FLOW.length - 1
                    ? "border-primary/40 bg-primary/15 text-primary"
                    : "border-border bg-secondary text-card-foreground"
                }`}
              >
                <block.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Etapa {i + 1}
                </p>
                <p className="text-base font-bold leading-tight text-card-foreground">
                  {block.label}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {block.desc}
                </p>
              </div>
            </div>

            {i < FLOW.length - 1 && (
              <div
                className={`fm-pop-in fm-d-${i * 2 + 2} flex justify-center py-1`}
                aria-hidden="true"
              >
                <ArrowRight className="size-4 rotate-90 text-primary/60" />
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="fm-gold-btn fm-agent-in fm-d-9 mt-7 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
      >
        Me mostra na prática
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </div>
  )
}
