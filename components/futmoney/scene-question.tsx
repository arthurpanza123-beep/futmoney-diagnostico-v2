"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { AnalyzingLoader } from "./analyzing-loader"
import { ChoiceList } from "./choice-list"

type Phase = "asking" | "analyzing" | "result"

interface SceneQuestionProps {
  question: string
  intro?: string
  options: { label: string; hint?: string }[]
  analyzingLabel?: string
  analyzingSteps?: string[]
  analyzingMs?: number
  continueLabel?: string
  onAnswer: (answer: string) => void
  onContinue: () => void
  renderResult: (answer: string) => React.ReactNode
}

export function SceneQuestion({
  question,
  intro,
  options,
  analyzingLabel,
  analyzingSteps,
  analyzingMs = 1500,
  continueLabel = "Continuar",
  onAnswer,
  onContinue,
  renderResult,
}: SceneQuestionProps) {
  const [phase, setPhase] = useState<Phase>("asking")
  const [answer, setAnswer] = useState("")
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function handleSelect(label: string) {
    setAnswer(label)
    onAnswer(label)
    setPhase("analyzing")
    timerRef.current = setTimeout(() => setPhase("result"), analyzingMs)
  }

  if (phase === "asking") {
    return (
      <div className="flex flex-col">
        {intro && (
          <p className="fm-agent-in mb-2 text-sm leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}
        <h2 className="fm-agent-in fm-d-1 mb-6 font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-foreground text-balance">
          {question}
        </h2>
        <ChoiceList options={options} onSelect={handleSelect} />
      </div>
    )
  }

  if (phase === "analyzing") {
    return (
      <div className="flex flex-col">
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          Você escolheu:{" "}
          <span className="font-semibold text-foreground">{answer}</span>
        </p>
        <AnalyzingLoader label={analyzingLabel} steps={analyzingSteps} />
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {renderResult(answer)}
      <button
        type="button"
        onClick={onContinue}
        className="fm-gold-btn fm-agent-in fm-d-6 mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold text-primary-foreground active:scale-[0.98]"
      >
        {continueLabel}
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </div>
  )
}
