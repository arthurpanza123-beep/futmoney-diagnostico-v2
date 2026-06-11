"use client"

import { useState } from "react"
import { ArrowRight, Lock, Sparkles } from "lucide-react"
import { VideoStep } from "./video-step"

interface SceneVideoProps {
  onWatched: () => void
  onContinue: () => void
}

export function SceneVideo({ onWatched, onContinue }: SceneVideoProps) {
  const [done, setDone] = useState(false)

  function handleWatched() {
    setDone(true)
    onWatched()
  }

  return (
    <div className="flex flex-col">
      <span className="fm-pop-in inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[11px] font-semibold text-primary">
        <Sparkles className="size-3.5" aria-hidden="true" />
        Recomendado para o seu perfil
      </span>

      <h2 className="fm-agent-in fm-d-1 mt-4 text-xl font-bold leading-snug text-foreground text-balance">
        Sua explicação rápida está desbloqueada
      </h2>
      <p className="fm-agent-in fm-d-2 mt-2 text-sm leading-relaxed text-muted-foreground">
        Com base nas suas respostas, esse vídeo mostra o caminho mais simples
        para começar.
      </p>

      <div className="mt-5">
        <VideoStep onWatched={handleWatched} />
      </div>

      <button
        type="button"
        onClick={onContinue}
        disabled={!done}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold transition-all active:scale-[0.98] ${
          done
            ? "fm-gold-btn fm-agent-in text-primary-foreground"
            : "cursor-not-allowed border border-border bg-secondary/50 text-muted-foreground/60"
        }`}
      >
        {done ? (
          <>
            Ver meu resultado
            <ArrowRight className="size-5" aria-hidden="true" />
          </>
        ) : (
          <>
            <Lock className="size-4" aria-hidden="true" />
            Assista para liberar o resultado
          </>
        )}
      </button>
    </div>
  )
}
