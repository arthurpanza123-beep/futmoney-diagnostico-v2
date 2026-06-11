"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChoiceOption {
  label: string
  hint?: string
}

interface ChoiceListProps {
  options: ChoiceOption[]
  onSelect: (label: string) => void
  confirmDelay?: number
}

export function ChoiceList({ options, onSelect, confirmDelay = 620 }: ChoiceListProps) {
  const [selected, setSelected] = useState<string | null>(null)

  function handleSelect(label: string) {
    if (selected) return
    setSelected(label)
    setTimeout(() => onSelect(label), confirmDelay)
  }

  return (
    <div className="flex flex-col gap-3" role="group">
      {options.map((option, i) => {
        const isSelected = selected === option.label
        const isDimmed = selected !== null && !isSelected
        return (
          <button
            key={option.label}
            type="button"
            onClick={() => handleSelect(option.label)}
            disabled={selected !== null}
            className={cn(
              "fm-card group relative flex items-center gap-3 rounded-2xl px-5 py-4 text-left transition-all duration-500",
              `fm-card-in fm-d-${i + 1}`,
              isSelected && "fm-card-active scale-[1.02]",
              isDimmed && "scale-[0.98] opacity-40 blur-[1px]",
              !selected &&
                "hover:border-primary/30 hover:bg-secondary/50 active:scale-[0.99]",
            )}
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary text-muted-foreground group-hover:border-primary/40 group-hover:text-primary",
              )}
              aria-hidden="true"
            >
              {String.fromCharCode(65 + i)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold leading-snug text-card-foreground text-pretty">
                {option.label}
              </span>
              {option.hint && (
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {option.hint}
                </span>
              )}
            </span>
            <ArrowRight
              className={cn(
                "size-4 shrink-0 transition-all",
                isSelected
                  ? "text-primary"
                  : "-translate-x-1 text-muted-foreground/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
              )}
              aria-hidden="true"
            />
          </button>
        )
      })}
    </div>
  )
}
