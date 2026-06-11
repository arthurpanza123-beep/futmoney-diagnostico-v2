"use client"

import { ArrowUpRight, Gauge, Lightbulb } from "lucide-react"

interface ExperienceDiagnosisProps {
  experience: string
}

function diagnosisFor(experience: string): {
  level: string
  advantage: string
  next: string
  note: string
} {
  if (experience.startsWith("Já posto")) {
    return {
      level: "Criador em evolução",
      advantage: "você já perdeu o medo de publicar",
      next: "dar direção estratégica ao que você já faz",
      note: "Quem já posta só precisa de um caminho mais claro. É aí que o método entra.",
    }
  }
  if (experience.startsWith("Nunca")) {
    return {
      level: "Começando agora",
      advantage: "você chega sem vícios, aprende o caminho certo desde o início",
      next: "transformar interesse em estratégia",
      note: "Perfeito. O método foi pensado justamente para quem quer começar do zero, sem precisar aparecer como especialista.",
    }
  }
  return {
    level: "Pronto para destravar",
    advantage: "a vontade já existe — falta só o mapa",
    next: "um passo a passo para sair da inércia",
    note: "Essa é a situação mais comum de quem entra. O primeiro passo certo muda tudo.",
  }
}

const ROWS = [
  { icon: Gauge, label: "Nível atual", key: "level" as const },
  { icon: Lightbulb, label: "Sua vantagem", key: "advantage" as const },
  { icon: ArrowUpRight, label: "Próximo passo", key: "next" as const },
]

export function ExperienceDiagnosis({ experience }: ExperienceDiagnosisProps) {
  const d = diagnosisFor(experience)

  return (
    <div className="fm-card fm-card-in w-full max-w-sm rounded-2xl p-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Mini análise
      </p>

      <ul className="mt-3 flex flex-col gap-2.5">
        {ROWS.map((row, i) => (
          <li
            key={row.key}
            className={`fm-agent-in fm-d-${i + 2} flex items-start gap-2.5`}
          >
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
              <row.icon className="size-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">{row.label}</p>
              <p className="text-sm font-semibold leading-snug text-card-foreground">
                {d[row.key]}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="fm-agent-in fm-d-5 mt-3.5 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
        {d.note}
      </p>
    </div>
  )
}
