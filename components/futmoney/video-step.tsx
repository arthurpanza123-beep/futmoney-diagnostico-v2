"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { CheckCircle2, Play, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface VideoStepProps {
  onWatched: () => void
}

const YT_VIDEO_ID = "Xf3jdd2ssNc"

declare global {
  interface Window {
    YT: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string
          playerVars?: Record<string, number | string>
          events?: {
            onStateChange?: (e: { data: number }) => void
            onReady?: () => void
          }
        },
      ) => { destroy(): void }
      PlayerState: { ENDED: number; PLAYING: number }
    }
    onYouTubeIframeAPIReady: () => void
  }
}

export function VideoStep({ onWatched }: VideoStepProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const playerRef = useRef<ReturnType<typeof window.YT.Player> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const onWatchedRef = useRef(onWatched)
  onWatchedRef.current = onWatched

  const loadYTApi = useCallback(() => {
    if (window.YT?.Player) return Promise.resolve()
    return new Promise<void>((resolve) => {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        if (prev) prev()
        resolve()
      }
      if (!document.getElementById("yt-iframe-api")) {
        const tag = document.createElement("script")
        tag.id = "yt-iframe-api"
        tag.src = "https://www.youtube.com/iframe_api"
        document.head.appendChild(tag)
      }
    })
  }, [])

  const initPlayer = useCallback(async () => {
    await loadYTApi()
    if (!containerRef.current || playerRef.current) return
    playerRef.current = new window.YT.Player(containerRef.current, {
      videoId: YT_VIDEO_ID,
      playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 },
      events: {
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.PLAYING) setStarted(true)
          if (e.data === window.YT.PlayerState.ENDED) {
            setFinished(true)
            onWatchedRef.current()
          }
        },
      },
    })
  }, [loadYTApi])

  function handleOpen() {
    setModalOpen(true)
    // pequeno delay para o DOM do modal montar antes de injetar o player
    setTimeout(() => initPlayer(), 80)
  }

  function handleClose() {
    setModalOpen(false)
    playerRef.current?.destroy()
    playerRef.current = null
  }

  useEffect(() => {
    return () => {
      playerRef.current?.destroy()
      playerRef.current = null
    }
  }, [])

  return (
    <>
      {/* Card de thumbnail — clica e abre o modal */}
      <div className="fm-card fm-card-active fm-card-in w-full overflow-hidden rounded-2xl">
        <div className="p-4 pb-3">
          <p className="fm-pop-in fm-d-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
            Sua explicação rápida está pronta
          </p>
          <p className="fm-agent-in fm-d-2 mt-1 text-sm leading-relaxed text-muted-foreground">
            Com base nas suas respostas, essa explicação mostra o caminho mais
            simples para começar.
          </p>
        </div>

        <div className="fm-agent-in fm-d-3 relative mx-3 mb-3">
          <button
            type="button"
            onClick={handleOpen}
            className="group relative block w-full overflow-hidden rounded-xl"
            aria-label="Abrir vídeo de apresentação do FutMoney"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <img
                src={`https://i.ytimg.com/vi/${YT_VIDEO_ID}/maxresdefault.jpg`}
                alt="Thumbnail do vídeo FutMoney"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
              {/* Botão play */}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className={cn(
                  "fm-gold-btn fm-play-pulse flex size-16 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110",
                  finished && "opacity-60"
                )}>
                  {finished
                    ? <CheckCircle2 className="size-7 text-primary-foreground" aria-hidden="true" />
                    : <Play className="ml-1 size-7 fill-current text-primary-foreground" aria-hidden="true" />
                  }
                </span>
              </span>
            </div>
          </button>
        </div>

        {finished && (
          <p className="px-4 pb-4 text-center text-[11px] text-primary">
            Video assistido — resultado liberado!
          </p>
        )}
      </div>

      {/* Modal com backdrop blur */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", background: "oklch(0.08 0.005 248 / 0.85)" }}
        >
          {/* Fechar ao clicar fora */}
          <button
            type="button"
            className="absolute inset-0"
            aria-label="Fechar vídeo"
            onClick={handleClose}
          />

          {/* Container do player */}
          <div className="relative z-10 w-full max-w-2xl">
            {/* Barra superior */}
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-[13px] font-semibold text-foreground/80">
                Assistindo: <span className="fm-gold-text">FutMoney</span>
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="flex size-8 items-center justify-center rounded-full bg-white/10 text-foreground/70 transition-colors hover:bg-white/20 hover:text-foreground"
                aria-label="Fechar"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Player */}
            <div
              className="fm-card-active overflow-hidden rounded-2xl border border-amber-400/20"
              style={{ boxShadow: "0 0 40px -8px oklch(0.74 0.14 85 / 0.35), 0 40px 80px -20px oklch(0 0 0 / 0.8)" }}
            >
              <div className="fm-yt-wrapper">
                <div ref={containerRef} className="h-full w-full" />
              </div>
            </div>

            {started && !finished && (
              <p className="mt-3 text-center text-[11px] text-muted-foreground/60">
                Assista até o final para liberar o resultado
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
