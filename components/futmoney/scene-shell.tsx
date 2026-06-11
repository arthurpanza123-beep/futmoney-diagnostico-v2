"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { ProgressIndicator } from "./progress-indicator"

interface SceneShellProps {
  stage: number
  eyebrow?: string
  centered?: boolean
  leaving?: boolean
  children: React.ReactNode
}

export function SceneShell({
  stage,
  eyebrow,
  centered = false,
  leaving = false,
  children,
}: SceneShellProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Header: logo + progresso */}
      <header className="flex flex-col gap-4 px-5 pb-2 pt-5 md:px-7 md:pt-7">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-[14px] border border-white/[0.08] bg-white/[0.05] shadow-[0_2px_8px_-2px_oklch(0_0_0/0.4)]">
            <Image
              src="/images/futmoney-icon-gold.png"
              alt=""
              width={28}
              height={28}
              className="size-7"
              priority
            />
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[15px] font-bold tracking-tight text-foreground">
              Fut<span className="fm-gold-text">Money</span>
            </p>
            <p className="text-[11px] font-light tracking-wide text-muted-foreground/70">
              Guia inteligente do método
            </p>
          </div>
        </div>
        <ProgressIndicator current={stage} />
      </header>

      {/* Área de conteúdo — scroll interno para não cortar em mobile nem em PC */}
      <div
        id="fm-scene-scroll"
        className={cn(
          "flex flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-8 pt-6 md:px-7",
          centered ? "justify-center" : "justify-start",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-md flex-col",
            leaving && "fm-scene-out",
          )}
        >
          {eyebrow && (
            <p className="fm-pop-in mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              {eyebrow}
            </p>
          )}
          {children}
        </div>
      </div>
    </div>
  )
}
