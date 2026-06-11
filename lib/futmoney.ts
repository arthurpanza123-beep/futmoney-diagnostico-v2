// FutMoney - Tipos, eventos mockados e pontuação de lead
// Pronto para conectar depois: banco, eventos, WhatsApp, checkout.

export type FMEventType =
  | "page_view"
  | "started_diagnosis"
  | "selected_profile"
  | "selected_content_stage"
  | "selected_goal"
  | "method_revealed"
  | "watched_video"
  | "result_viewed"
  | "captured_name"
  | "captured_phone"
  | "clicked_checkout"

export interface FMEvent {
  type: FMEventType
  at: number
  data?: Record<string, string>
}

export const EVENT_SCORES: Record<FMEventType, number> = {
  page_view: 5,
  started_diagnosis: 10,
  selected_profile: 20,
  selected_content_stage: 20,
  selected_goal: 20,
  method_revealed: 15,
  watched_video: 25,
  result_viewed: 10,
  captured_name: 20,
  captured_phone: 40,
  clicked_checkout: 30,
}

/** Destino do CTA final */
export const CHECKOUT_URL = "https://futmoney.f9store.com.br"

export type FMStep =
  | "start"
  | "chat"
  | "video"
  | "qualification"
  | "capture"
  | "success"

export interface MockLead {
  name: string
  phone: string
  profile: string
  contentExperience: string
  goal: string
  watchedVideo: boolean
  score: number
  currentStep: FMStep
}

export const initialLead: MockLead = {
  name: "",
  phone: "",
  profile: "",
  contentExperience: "",
  goal: "",
  watchedVideo: false,
  score: 0,
  currentStep: "start",
}

// ---- Callbacks mockados (Codex conecta depois) ----

export function onLeadCaptured(lead: MockLead) {
  console.log("[FutMoney] onLeadCaptured:", lead)
}

export function onStepCompleted(step: FMStep, lead: MockLead) {
  console.log("[FutMoney] onStepCompleted:", step, lead)
}

export function onVideoWatched(lead: MockLead) {
  console.log("[FutMoney] onVideoWatched:", lead)
}

export function onCheckoutClick(lead: MockLead) {
  console.log("[FutMoney] onCheckoutClick:", lead)
}

export function onWhatsAppClick(lead: MockLead) {
  console.log("[FutMoney] onWhatsAppClick:", lead)
}

// ---- Validação de WhatsApp brasileiro ----

export function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export function isValidBrazilianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "")
  return /^[1-9]{2}9?\d{8}$/.test(digits) && digits.length >= 10
}

export function buildWhatsAppLink(name: string): string {
  const message = encodeURIComponent(
    `Olá, quero entender o FutMoney.${name ? ` Meu nome é ${name}.` : ""}`,
  )
  return `https://wa.me/5500000000000?text=${message}`
}
