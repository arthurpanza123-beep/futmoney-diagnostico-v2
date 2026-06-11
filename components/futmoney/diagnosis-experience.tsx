"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  type FMEventType,
  type MockLead,
  onLeadCaptured,
  onVideoWatched,
} from "@/lib/futmoney"
import { SceneShell } from "./scene-shell"
import { SceneIntro } from "./scene-intro"
import { SceneQuestion } from "./scene-question"
import { SceneMethod } from "./scene-method"
import { SceneVideo } from "./scene-video"
import { SceneResult } from "./scene-result"
import { ProfileInsight } from "./profile-insight"
import { ExperienceDiagnosis } from "./experience-diagnosis"
import { GoalCards } from "./goal-cards"
import { AnalyzingLoader } from "./analyzing-loader"

type Scene =
  | "intro"
  | "profile"
  | "experience"
  | "goal"
  | "method"
  | "video"
  | "result"

const SCENE_STAGE: Record<Scene, number> = {
  intro: 0,
  profile: 1,
  experience: 2,
  goal: 3,
  method: 4,
  video: 5,
  result: 6,
}

interface DiagnosisExperienceProps {
  lead: MockLead
  track: (type: FMEventType, data?: Record<string, string>) => void
  updateLead: (partial: Partial<MockLead>) => void
  onStageChange: (stage: number) => void
  onLpClick: () => void
}

export function DiagnosisExperience({
  lead,
  track,
  updateLead,
  onStageChange,
  onLpClick,
}: DiagnosisExperienceProps) {
  const [scene, setScene] = useState<Scene>("intro")
  const [leaving, setLeaving] = useState(false)
  const [goalPhase, setGoalPhase] = useState<"choosing" | "analyzing">("choosing")
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const leadRef = useRef(lead)
  leadRef.current = lead

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const goTo = useCallback(
    (next: Scene) => {
      setLeaving(true)
      timerRef.current = setTimeout(() => {
        setScene(next)
        onStageChange(SCENE_STAGE[next])
        setLeaving(false)
        document
          .getElementById("fm-scene-scroll")
          ?.scrollTo({ top: 0, behavior: "auto" })
      }, 320)
    },
    [onStageChange],
  )

  function handleStart(name: string) {
    updateLead({ name, currentStep: "chat" })
    track("started_diagnosis", { name })
    goTo("profile")
  }

  function handleProfile(answer: string) {
    updateLead({ profile: answer })
    track("selected_profile", { answer })
  }

  function handleExperience(answer: string) {
    updateLead({ contentExperience: answer })
    track("selected_content_stage", { answer })
  }

  function handleGoalSelect(goal: string) {
    updateLead({ goal })
    track("selected_goal", { goal })
    setGoalPhase("analyzing")
    timerRef.current = setTimeout(() => goTo("method"), 1700)
  }

  function handleMethodContinue() {
    track("method_revealed")
    goTo("video")
  }

  function handleVideoWatched() {
    updateLead({ watchedVideo: true })
    track("watched_video")
    onVideoWatched({ ...leadRef.current, watchedVideo: true })
  }

  function handlePhoneCaptured(phone: string) {
    updateLead({ phone, currentStep: "success" })
    track("captured_phone")
    onLeadCaptured({ ...leadRef.current, phone, currentStep: "success" })
  }

  function renderScene() {
    switch (scene) {
      case "intro":
        return (
          <SceneShell key="intro" stage={0} centered leaving={leaving}>
            <SceneIntro onStart={handleStart} />
          </SceneShell>
        )

      case "profile":
        return (
          <SceneShell
            key="profile"
            stage={SCENE_STAGE.profile}
            eyebrow="Etapa 1 de 3"
            leaving={leaving}
          >
            <SceneQuestion
              intro={lead.name ? `Boa, ${lead.name.split(" ")[0]}! Vamos entender melhor o seu perfil.` : "Para começar, me ajuda a te entender melhor."}
              question="Qual dessas frases mais combina com você hoje?"
              options={[
                { label: "Acompanho futebol quase todos os dias", hint: "Faz parte da minha rotina" },
                { label: "Gosto de futebol, mas só consumo", hint: "Assisto, mas nunca criei nada" },
                { label: "Quero começar mesmo sabendo pouco", hint: "Tenho interesse em aprender" },
              ]}
              analyzingLabel="Montando seu perfil de torcedor..."
              analyzingSteps={[
                "Lendo seu nível de interesse",
                "Cruzando com perfis parecidos",
                "Calculando seu potencial",
              ]}
              continueLabel="Próxima pergunta"
              onAnswer={handleProfile}
              onContinue={() => goTo("experience")}
              renderResult={(answer) => <ProfileInsight profile={answer} />}
            />
          </SceneShell>
        )

      case "experience":
        return (
          <SceneShell
            key="experience"
            stage={SCENE_STAGE.experience}
            eyebrow="Etapa 2 de 3"
            leaving={leaving}
          >
            <SceneQuestion
              intro="Agora sobre a sua experiência criando conteúdo."
              question={lead.name ? `${lead.name.split(" ")[0]}, hoje você já transforma esse interesse em conteúdo?` : "Hoje você já transforma esse interesse em conteúdo?"}
              options={[
                { label: "Já posto vídeos ou cortes", hint: "Tenho presença online ativa" },
                { label: "Já tentei algumas vezes", hint: "Postei, mas sem constância" },
                { label: "Nunca postei, mas tenho vontade", hint: "Quero aprender do começo" },
              ]}
              analyzingLabel="Analisando sua experiência..."
              analyzingSteps={[
                "Avaliando seu ponto de partida",
                "Identificando sua vantagem",
                "Definindo o próximo passo",
              ]}
              continueLabel="Última etapa"
              onAnswer={handleExperience}
              onContinue={() => goTo("goal")}
              renderResult={(answer) => <ExperienceDiagnosis experience={answer} />}
            />
          </SceneShell>
        )

      case "goal":
        return (
          <SceneShell
            key="goal"
            stage={SCENE_STAGE.goal}
            eyebrow="Etapa 3 de 3"
            leaving={leaving}
          >
            {goalPhase === "choosing" ? (
              <div className="flex flex-col">
                <p className="fm-agent-in mb-2 text-sm leading-relaxed text-muted-foreground">
                  {lead.name ? `${lead.name.split(" ")[0]}, essa é a mais importante.` : "Essa é a mais importante."}
                </p>
                <h2 className="fm-agent-in fm-d-1 mb-6 font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-foreground text-balance">
                  O que você mais busca agora?
                </h2>
                <GoalCards onSelect={handleGoalSelect} />
              </div>
            ) : (
              <div className="flex flex-col">
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  Seu objetivo:{" "}
                  <span className="font-semibold text-foreground">{lead.goal}</span>
                </p>
                <AnalyzingLoader
                  label="Montando seu caminho recomendado..."
                  steps={[
                    "Combinando suas 3 respostas",
                    "Selecionando a estratégia ideal",
                    "Preparando seu diagnóstico",
                  ]}
                />
              </div>
            )}
          </SceneShell>
        )

      case "method":
        return (
          <SceneShell
            key="method"
            stage={SCENE_STAGE.method}
            eyebrow="Seu caminho"
            leaving={leaving}
          >
            <SceneMethod onContinue={handleMethodContinue} name={lead.name} />
          </SceneShell>
        )

      case "video":
        return (
          <SceneShell
            key="video"
            stage={SCENE_STAGE.video}
            eyebrow="Recompensa liberada"
            leaving={leaving}
          >
            <SceneVideo
              onWatched={handleVideoWatched}
              onContinue={() => {
                track("result_viewed")
                goTo("result")
              }}
            />
          </SceneShell>
        )

      case "result":
        return (
          <SceneShell
            key="result"
            stage={SCENE_STAGE.result}
            eyebrow="Seu resultado"
            leaving={leaving}
          >
            <SceneResult
              profile={lead.profile}
              experience={lead.contentExperience}
              goal={lead.goal}
              name={lead.name}
              onPhoneCaptured={handlePhoneCaptured}
              onCheckout={onLpClick}
            />
          </SceneShell>
        )
    }
  }

  return renderScene()
}
