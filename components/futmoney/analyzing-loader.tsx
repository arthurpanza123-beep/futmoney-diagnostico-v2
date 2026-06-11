"use client"

import { useEffect, useState } from "react"

interface AnalyzingLoaderProps {
  label?: string
  steps?: string[]
}

export function AnalyzingLoader({
  label = "Analisando seu momento...",
  steps = ["Lendo sua resposta", "Cruzando com o método", "Montando diagnóstico"],
}: AnalyzingLoaderProps) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timers = steps.map((_, i) =>
      setTimeout(() => setActive(i + 1), 320 + i * 360),
    )
    return () => timers.forEach(clearTimeout)
  }, [steps])

  return (
    <div className="fm-card fm-card-in flex w-full flex-col gap-4 rounded-2xl p-5">
      <div className="flex items-center gap-3">
        <span className="relative flex size-2.5 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
        </span>
        <p className="text-sm font-semibold text-card-foreground">{label}</p>
      </div>

      <div className="fm-scan-track h-1.5 w-full rounded-full bg-secondary" />

      <ul className="flex flex-col gap-2">
        {steps.map((step, i) => {
          const done = i < active
          return (
            <li
              key={step}
              className="flex items-center gap-2.5 text-xs transition-colors duration-300"
            >
              <span
                className={`flex size-4 items-center justify-center rounded-full border text-[9px] transition-all duration-300 ${
                  done
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary text-transparent"
                }`}
                aria-hidden="true"
              >
                ✓
              </span>
              <span className={done ? "text-card-foreground" : "text-muted-foreground/60"}>
                {step}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
