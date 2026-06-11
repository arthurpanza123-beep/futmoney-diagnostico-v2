"use client"

import { useState } from "react"
import { Check, Coins, PenLine, Rocket, Target, Users } from "lucide-react"
import { cn } from "@/lib/utils"

interface GoalCardsProps {
  onSelect: (goal: string) => void
}

const GOALS = [
  { icon: Coins, label: "Criar uma renda extra" },
  { icon: PenLine, label: "Aprender a criar conteúdo" },
  { icon: Users, label: "Crescer uma audiência" },
  { icon: Rocket, label: "Começar um projeto do zero" },
  { icon: Target, label: "Usar futebol de forma mais estratégica" },
]

export function GoalCards({ onSelect }: GoalCardsProps) {
  const [selected, setSelected] = useState<string | null>(null)

  function handleSelect(label: string) {
    if (selected) return
    setSelected(label)
    setTimeout(() => onSelect(label), 900)
  }

  return (
    <div className="w-full" role="group" aria-label="Escolha seu objetivo">
      <div className="grid grid-cols-2 gap-2.5">
        {GOALS.map((goal, i) => {
          const isSelected = selected === goal.label
          const isDimmed = selected !== null && !isSelected
          const isLast = i === GOALS.length - 1
          return (
            <button
              key={goal.label}
              type="button"
              onClick={() => handleSelect(goal.label)}
              disabled={selected !== null}
              className={cn(
                `fm-card fm-card-in fm-d-${i + 1} relative flex flex-col items-start justify-between gap-2 rounded-xl p-3 text-left transition-all duration-500`,
                isLast ? "col-span-2 min-h-14 flex-row items-center" : "min-h-24",
                isSelected && "fm-card-active scale-[1.03]",
                isDimmed && "opacity-40 blur-[1px]",
                !selected && "hover:border-primary/30 hover:bg-secondary/60 active:scale-[0.98]",
              )}
            >
              <goal.icon
                className={cn(
                  "size-4.5 shrink-0 transition-colors",
                  isSelected ? "text-primary" : "text-muted-foreground",
                )}
                aria-hidden="true"
              />
              <span className="text-[13px] font-semibold leading-snug text-card-foreground text-pretty">
                {goal.label}
              </span>
              {isSelected && (
                <span className="fm-pop-in absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" aria-hidden="true" />
                </span>
              )}
            </button>
          )
        })}
      </div>

      {selected && (
        <p className="fm-agent-in fm-d-2 mt-3 text-xs leading-relaxed text-primary">
          Esse é um dos caminhos mais comuns de quem entra no FutMoney.
        </p>
      )}
    </div>
  )
}
