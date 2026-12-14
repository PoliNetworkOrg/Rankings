export type Phase = {
  raw: string
  stripped: string
  primary: number
  secondary: number
  language: "IT" | "EN"
  isExtraEu: boolean
}

export type PhaseLink = Phase & { id: string }
