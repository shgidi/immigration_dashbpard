export interface WizardAnswers {
  // Step 1: מה מעצבן (multi)
  annoyances: string[]
  // Step 2: אקלים
  climate: string
  // Step 3: תקציב / סגנון חיים
  budget: string
  // Step 4: מקצוע
  profession: string
  // Step 5: שפות
  languages: string[]
  // Step 6: משפחה
  familyStatus: string
  // Step 7: מה חשוב לך
  priorities: string[]
  // Step 8: כמה רציני
  seriousness: string
}

export type PartialAnswers = Partial<WizardAnswers>

export interface CountryScore {
  country: Country
  score: number
  reasons: string[]
  ropiReason: string // a funny one-liner why this country
}

export interface Country {
  id: string
  name: string
  emoji: string
  tagline: string // funny one-liner
  climate: string[]
  costOfLiving: 'low' | 'medium' | 'high' | 'insane'
  monthlyEstimate: number // single person, USD
  visaEase: 'easy' | 'medium' | 'hard' | 'nightmare'
  visaInfo: string
  languages: string[]
  goodFor: string[] // profession tags
  vibes: string[] // lifestyle/priority tags
  annoyanceFix: string[] // what Israeli annoyances it fixes
  funFact: string
  subreddit?: string
}

export const STEP_LABELS = [
  'פתיחה',
  'מה מעצבן',
  'אקלים',
  'כסף',
  'מקצוע',
  'שפות',
  'משפחה',
  'סדר עדיפויות',
  'רצינות',
  'תוצאות',
] as const

export const TOTAL_STEPS = STEP_LABELS.length
