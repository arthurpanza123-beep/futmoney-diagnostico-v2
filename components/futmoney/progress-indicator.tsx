"use client"

import { cn } from "@/lib/utils"

interface ProgressIndicatorProps {
  current: number
  total?: number
  className?: string
}

export function ProgressIndicator({
  current,
  total = 7,
  className,
}: ProgressIndicatorProps) {
  return (
    <nav
      aria-label={`Progresso: etapa ${current + 1} de ${total}`}
      className={cn("w-full", className)}
    >
      <ol className="flex items-center gap-1.5">
        {Array.from({ length: total }, (_, i) => {
          const filled = i <= current
          return (
            <li key={i} className="flex-1">
              <span
                className={cn(
                  "block h-[3px] w-full rounded-full transition-all duration-500",
                  filled ? "opacity-100" : "bg-white/[0.08] opacity-100",
                )}
                style={
                  filled
                    ? {
                        background:
                          "linear-gradient(90deg, oklch(0.65 0.12 80), oklch(0.82 0.14 88))",
                      }
                    : undefined
                }
                aria-current={i === current ? "step" : undefined}
              />
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
