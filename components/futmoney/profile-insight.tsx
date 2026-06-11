"use client"

import { BadgeCheck } from "lucide-react"

interface ProfileInsightProps {
  profile: string
}

function insightFor(profile: string): { label: string; text: string } {
  if (profile.startsWith("Acompanho")) {
    return {
      label: "Perfil com alto potencial",
      text: "Quem já acompanha futebol todos os dias tem uma vantagem clara: já domina o assunto que pode virar conteúdo.",
    }
  }
  if (profile.startsWith("Gosto")) {
    return {
      label: "Perfil com boa base",
      text: "Você já consome futebol. O que falta é só a estratégia para transformar isso em algo seu.",
    }
  }
  return {
    label: "Perfil pronto para começar",
    text: "Começar do zero não é problema — o método foi pensado justamente para quem está nesse ponto.",
  }
}

export function ProfileInsight({ profile }: ProfileInsightProps) {
  const insight = insightFor(profile)

  return (
    <div className="fm-card fm-card-in w-full max-w-sm rounded-2xl p-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Montando seu perfil
      </p>

      <div className="mt-3 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
          <div className="fm-bar-fill h-full w-[86%] rounded-full bg-primary" />
        </div>
        <span className="fm-pop-in fm-d-4 text-xs font-bold text-primary">Alta</span>
      </div>

      <div className="fm-pop-in fm-d-4 mt-3 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5">
        <BadgeCheck className="size-3.5 text-primary" aria-hidden="true" />
        <span className="text-xs font-semibold text-primary">{insight.label}</span>
      </div>

      <p className="fm-agent-in fm-d-5 mt-3 text-sm leading-relaxed text-card-foreground">
        {insight.text}
      </p>
    </div>
  )
}
