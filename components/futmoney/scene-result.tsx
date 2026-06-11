"use client"

import { useState } from "react"
import Image from "next/image"
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  FileText,
  Lock,
  Phone,
  Star,
  Target,
  TrendingUp,
  User,
  Users,
} from "lucide-react"
import { formatBrazilianPhone, isValidBrazilianPhone } from "@/lib/futmoney"

interface SceneResultProps {
  profile: string
  experience: string
  goal: string
  onNameCaptured: (name: string) => void
  onPhoneCaptured: (phone: string) => void
  onCheckout: () => void
}

function shortProfile(profile: string): string {
  if (profile.startsWith("Acompanho")) return "Fã de futebol com potencial"
  if (profile.startsWith("Gosto")) return "Consome futebol com interesse"
  return "Começando com vontade real"
}

function shortMoment(experience: string): string {
  if (experience.startsWith("Já posto")) return "Criador em evolução"
  if (experience.startsWith("Nunca")) return "Começando do zero"
  return "Pronto para destravar"
}

const FLOW = [
  { icon: Image, label: "Futebol", isLogo: true },
  { icon: FileText, label: "Conteúdo", isLogo: false },
  { icon: Users, label: "Audiência", isLogo: false },
  { icon: TrendingUp, label: "Oportunidade", isLogo: false },
] as const

type CaptureStep = "name" | "phone" | "done"

export function SceneResult({
  profile,
  experience,
  goal,
  onNameCaptured,
  onPhoneCaptured,
  onCheckout,
}: SceneResultProps) {
  const [step, setStep] = useState<CaptureStep>("name")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState<string | null>(null)

  const rows = [
    { icon: User, label: "Perfil", value: shortProfile(profile) },
    { icon: CalendarClock, label: "Momento", value: shortMoment(experience) },
    { icon: Target, label: "Objetivo", value: goal || "Explorar o método" },
    { icon: BookOpen, label: "Caminho recomendado", value: "Conteúdo guiado com futebol" },
  ]

  function handleNameSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim().length < 2) {
      setError("Me diz seu nome para liberar o próximo passo.")
      return
    }
    setError(null)
    onNameCaptured(name.trim())
    setStep("phone")
  }

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValidBrazilianPhone(phone)) {
      setError("Informe um WhatsApp válido com DDD. Ex: (11) 99999-9999")
      return
    }
    setError(null)
    onPhoneCaptured(phone)
    setStep("done")
  }

  return (
    <div className="flex flex-col">
      {/* Selo + headline */}
      <div className="flex flex-col items-center text-center">
        <span className="fm-pop-in inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5">
          <BadgeCheck className="size-3.5 text-primary" aria-hidden="true" />
          <span className="text-xs font-semibold text-primary">Alta compatibilidade</span>
        </span>

        <h2 className="fm-agent-in fm-d-1 mt-4 font-display text-[2rem] font-medium leading-[1.08] tracking-tight text-foreground text-balance">
          Seu perfil combina com o{" "}
          <span className="fm-shimmer-text italic">FutMoney</span>
        </h2>

        <p className="fm-agent-in fm-d-2 mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
          Pelas suas respostas, o FutMoney faz sentido para você porque existe
          interesse, tema e espaço para evoluir com método.
        </p>
      </div>

      {/* Fluxo do método em linha */}
      <div className="fm-card fm-card-in fm-d-3 mt-6 flex items-center justify-between gap-1 rounded-2xl px-4 py-4">
        {FLOW.map((item, i) => (
          <div key={item.label} className="flex flex-1 items-center">
            <div className="flex flex-1 flex-col items-center gap-1.5">
              <span className="flex size-10 items-center justify-center rounded-full border border-primary/20 bg-secondary/60">
                {item.isLogo ? (
                  <Image
                    src="/images/futmoney-icon-gold.png"
                    alt=""
                    width={20}
                    height={20}
                    className="size-5"
                  />
                ) : (
                  <item.icon className="size-4 text-primary" aria-hidden="true" />
                )}
              </span>
              <span className="text-[10px] font-medium text-muted-foreground">
                {item.label}
              </span>
            </div>
            {i < FLOW.length - 1 && (
              <ArrowRight
                className="mb-5 size-3 shrink-0 text-primary/40"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      {/* Card de diagnóstico */}
      <div className="fm-card fm-card-in fm-d-4 mt-4 rounded-2xl p-5">
        <ul className="flex flex-col">
          {rows.map((row, i) => (
            <li
              key={row.label}
              className={`fm-agent-in fm-d-${i + 4} flex items-center gap-3 border-b border-border/60 py-3 first:pt-0 last:border-0`}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/50">
                <row.icon className="size-4 text-primary" aria-hidden="true" />
              </span>
              <span className="flex-1 text-xs text-muted-foreground">{row.label}</span>
              <span className="text-right text-sm font-semibold text-card-foreground text-pretty">
                {row.value}
              </span>
            </li>
          ))}
          <li className="fm-agent-in fm-d-8 flex items-center gap-3 pt-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/50">
              <Star className="size-4 text-primary" aria-hidden="true" />
            </span>
            <span className="flex-1 text-xs text-muted-foreground">Compatibilidade com o método</span>
            <span className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary">
              ALTA
            </span>
          </li>
        </ul>
      </div>

      {/* Captura: nome → telefone → sucesso */}
      <div className="fm-agent-in fm-d-9 mt-5">
        {step === "name" && (
          <form onSubmit={handleNameSubmit} className="flex flex-col gap-3">
            <p className="text-center text-sm font-medium text-foreground">
              Preencha para liberar seu próximo passo
            </p>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60"
                aria-hidden="true"
              />
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); if (error) setError(null) }}
                placeholder="Seu nome"
                autoComplete="name"
                aria-label="Seu nome"
                aria-invalid={!!error}
                className="w-full rounded-2xl border border-white/[0.09] bg-white/[0.05] py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 backdrop-blur-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-destructive/60"
              />
            </div>
            {error && (
              <p className="fm-bubble-in flex items-center gap-1.5 text-xs text-destructive" role="alert">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                {error}
              </p>
            )}
            <button
              type="submit"
              className="fm-gold-btn flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
            >
              Continuar
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </form>
        )}

        {step === "phone" && (
          <form onSubmit={handlePhoneSubmit} className="fm-card-in flex flex-col gap-3">
            <p className="text-center text-sm font-medium text-foreground">
              {name ? `Quase lá, ${name.split(" ")[0]}.` : "Quase lá."} Seu WhatsApp:
            </p>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60"
                aria-hidden="true"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => { setPhone(formatBrazilianPhone(e.target.value)); if (error) setError(null) }}
                placeholder="(00) 00000-0000"
                autoComplete="tel-national"
                inputMode="numeric"
                aria-label="Seu WhatsApp"
                aria-invalid={!!error}
                /* eslint-disable-next-line jsx-a11y/no-autofocus */
                autoFocus
                className="w-full rounded-2xl border border-white/[0.09] bg-white/[0.05] py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 backdrop-blur-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-destructive/60"
              />
            </div>
            {error && (
              <p className="fm-bubble-in flex items-center gap-1.5 text-xs text-destructive" role="alert">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                {error}
              </p>
            )}
            <button
              type="submit"
              className="fm-gold-btn flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
            >
              Liberar método completo
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="fm-card-in flex flex-col gap-4">
            <div className="fm-pop-in flex items-center justify-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3.5 text-sm font-semibold text-primary">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Diagnóstico salvo com sucesso
            </div>
            <p className="text-center text-sm leading-relaxed text-muted-foreground">
              Seu acesso ao método completo foi liberado.
            </p>
            <button
              type="button"
              onClick={onCheckout}
              className="fm-gold-btn flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
            >
              Ver método completo
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] leading-relaxed text-muted-foreground/70">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          Acesso liberado em futmoney.f9store.com.br
        </p>
      </div>
    </div>
  )
}
