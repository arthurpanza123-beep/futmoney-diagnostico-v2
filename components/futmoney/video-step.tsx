"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { CheckCircle2, Play } from "lucide-react"

interface VideoStepProps {
  onWatched: () => void
}

// ID do vídeo do YouTube: https://www.youtube.com/watch?v=Xf3jdd2ssNc
const YT_VIDEO_ID = "Xf3jdd2ssNc"

declare global {
  interface Window {
    YT: {
      Player: new (
        el: HTMLElement,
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
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const playerRef = useRef<ReturnType<typeof window.YT.Player> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const onWatchedRef = useRef(onWatched)
  onWatchedRef.current = onWatched

  // Carrega a API do YouTube uma única vez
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
    if (!containerRef.current) return
    await loadYTApi()
    if (playerRef.current) return
    playerRef.current = new window.YT.Player(containerRef.current, {
      videoId: YT_VIDEO_ID,
      playerVars: {
        autoplay: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
      },
      events: {
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.PLAYING) {
            setStarted(true)
          }
          if (e.data === window.YT.PlayerState.ENDED) {
            setFinished(true)
            onWatchedRef.current()
          }
        },
      },
    })
  }, [loadYTApi])

  useEffect(() => {
    return () => {
      playerRef.current?.destroy()
      playerRef.current = null
    }
  }, [])

  return (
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

      {/* Player / Thumbnail */}
      <div className="fm-agent-in fm-d-3 relative mx-3 mb-3">
        {/* Thumbnail + botão de play (antes de iniciar) */}
        {!started && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl">
            <img
              src={`https://i.ytimg.com/vi/${YT_VIDEO_ID}/maxresdefault.jpg`}
              alt="Thumbnail do vídeo de apresentação do FutMoney"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
            <button
              type="button"
              onClick={initPlayer}
              className="group absolute inset-0 flex items-center justify-center"
              aria-label="Reproduzir vídeo de apresentação do FutMoney"
            >
              <span className="fm-gold-btn fm-play-pulse flex size-16 items-center justify-center rounded-full text-primary-foreground transition-transform duration-200 group-hover:scale-110">
                <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
              </span>
            </button>
            {/* Container oculto onde o YT.Player será montado */}
            <div ref={containerRef} className="hidden" />
          </div>
        )}

        {/* Depois de clicar play: iframe do YouTube ocupa o espaço */}
        {started && (
          <div className="relative">
            <div className="fm-yt-wrapper">
              {/* Se o player ainda não foi montado aqui, monta dentro */}
              {!finished && <div ref={containerRef} className="h-full w-full" />}
              {finished && (
                <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/70">
                  <div className="fm-pop-in fm-glass flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm font-semibold text-primary">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Vídeo assistido
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Aviso discreto caso o vídeo ainda não tenha terminado */}
      {started && !finished && (
        <p className="fm-agent-in px-4 pb-4 text-center text-[11px] text-muted-foreground/60">
          Assista até o final para liberar o resultado
        </p>
      )}
    </div>
  )
}
