import { WizardAnswers, CountryScore, Country } from './types'
import { COUNTRIES } from '@/data/countries'

const ANNOYANCE_TO_FIX: Record<string, string> = {
  cost: 'יוקר',
  stress: 'לחץ',
  bureaucracy: 'ביורוקרטיה',
  traffic: 'אלימות בכביש',
  weather: 'קור (בחורף)', // they want to escape heat → we DON'T give cold fix
  rudeness: 'חוסר תרבות',
  density: 'צפיפות',
  boredom: 'שעמום',
  taxes: 'מיסים',
  security: 'ביטחון',
}

const CLIMATE_MAP: Record<string, string[]> = {
  sunny: ['warm', 'sunny'],
  cold: ['cold', 'snow'],
  mild: ['varied'],
  tropical: ['hot', 'tropical'],
  whatever: [],
}

const BUDGET_TO_COST: Record<string, string[]> = {
  broke: ['low'],
  modest: ['low', 'medium'],
  comfortable: ['medium', 'high'],
  rich: ['high', 'insane'],
}

const PROFESSION_MAP: Record<string, string[]> = {
  tech: ['הייטק'],
  freelance: ['פרילנס'],
  medical: ['רפואה'],
  finance: ['פיננסים'],
  art: ['אומנות', 'עיצוב', 'מוזיקה'],
  academia: ['אקדמיה'],
  startup: ['סטארטאפ', 'יזמות'],
  nomad: ['דיגיטל נומד', 'פרילנס'],
  other: [],
}

const LANG_MAP: Record<string, string> = {
  english: 'אנגלית',
  spanish: 'ספרדית',
  french: 'צרפתית',
  german: 'גרמנית',
  russian: 'רוסית',
  portuguese: 'פורטוגזית',
  arabic: 'ערבית',
}

const PRIORITY_MAP: Record<string, string[]> = {
  safety: ['ביטחון'],
  nature: ['טבע', 'ירוק'],
  food: ['אוכל'],
  nightlife: ['מסיבות'],
  career: ['קריירה', 'שאפתנות'],
  freedom: ['חופש'],
  order: ['סדר'],
  culture: ['תרבות', 'היסטוריה'],
  beach: ['ים', 'שמש'],
  cheap: ['זול', 'זול יחסית'],
}

function scoreCountry(country: Country, answers: WizardAnswers): CountryScore {
  let score = 0
  const reasons: string[] = []

  // Annoyance fixes (big weight, multiple)
  const annoyances = answers.annoyances ?? []
  let annoyanceHits = 0
  for (const a of annoyances) {
    const fix = ANNOYANCE_TO_FIX[a]
    if (fix && country.annoyanceFix.includes(fix)) {
      annoyanceHits++
    }
  }
  if (annoyanceHits > 0) {
    score += 12 * annoyanceHits
    reasons.push(annoyanceHits > 1 ? `פותר ${annoyanceHits} דברים שמעצבנים אותך` : 'פותר את מה שמעצבן אותך')
  }

  // Climate match
  const wantedClimates = CLIMATE_MAP[answers.climate] || []
  if (wantedClimates.length === 0) {
    score += 5 // "whatever" gets a small bump everywhere
  } else {
    const climateMatch = wantedClimates.some((c) => country.climate.includes(c))
    if (climateMatch) {
      score += 15
      reasons.push('אקלים מתאים')
    }
  }

  // Budget match
  const okCosts = BUDGET_TO_COST[answers.budget] || []
  if (okCosts.includes(country.costOfLiving)) {
    score += 15
    reasons.push('מתאים לתקציב')
  } else if (
    answers.budget === 'broke' &&
    (country.costOfLiving === 'high' || country.costOfLiving === 'insane')
  ) {
    score -= 10
  }

  // Profession match
  const profTags = PROFESSION_MAP[answers.profession] || []
  const profMatch = profTags.some((p) => country.goodFor.some((g) => g.includes(p)))
  if (profMatch) {
    score += 12
    reasons.push('מתאים למקצוע שלך')
  }

  // Language match
  if (answers.languages?.length) {
    const langNames = answers.languages.map((l) => LANG_MAP[l]).filter(Boolean)
    const langMatch = langNames.some((l) => country.languages.includes(l))
    if (langMatch) {
      score += 10
      reasons.push('מדברים שפה שאתה יודע')
    }
  }

  // Family considerations
  if (answers.familyStatus === 'family_small' || answers.familyStatus === 'family_big') {
    if (country.vibes.includes('משפחה') || country.vibes.includes('ביטחון')) {
      score += 8
      reasons.push('מתאים למשפחות')
    }
    if (country.costOfLiving === 'insane') score -= 5
  }
  if (answers.familyStatus === 'solo' && country.vibes.includes('מסיבות')) {
    score += 5
  }

  // Priorities
  if (answers.priorities?.length) {
    for (const p of answers.priorities) {
      const tags = PRIORITY_MAP[p] || []
      const match = tags.some((t) => country.vibes.includes(t))
      if (match) {
        score += 6
        const label = tags[0]
        if (!reasons.includes(label)) reasons.push(label)
      }
    }
  }

  // Visa ease bonus for serious people
  if (answers.seriousness === 'packed' || answers.seriousness === 'planning') {
    if (country.visaEase === 'easy') {
      score += 8
      reasons.push('ויזה קלה יחסית')
    } else if (country.visaEase === 'nightmare') {
      score -= 5
    }
  }

  return {
    country,
    score,
    reasons: reasons.slice(0, 4),
    ropiReason: generateRopiReason(country, answers),
  }
}

function generateRopiReason(country: Country, answers: WizardAnswers): string {
  const lines: Record<string, string> = {
    berlin: 'כי אתה כבר יודע להגיד "דאנקה" אחרי כל ביס של שניצל',
    lisbon: 'כי פשטל דה נאטה זה הרוגלך של אירופה',
    toronto: 'כי תגיד "sorry" גם כשמישהו ידרוך לך על הרגל',
    nyc: 'כי אתה כבר ישראלי — ניו יורק זה אותו דבר עם יותר קומות',
    amsterdam: 'כי אפשר לנסוע באופניים בלי פחד שמישהו יפתח דלת עליך',
    bangkok: 'כי תגלה שאפשר לאכול 4 ארוחות ביום ועדיין לחסוך כסף',
    vienna: 'כי השטרודל שם שווה את הקור',
    tbilisi: 'כי חצ\'פורי עם ביצה זה הסיבה שמטוסים המציאו',
    barcelona: 'כי סיאסטה זה לא עצלנות, זה תרבות',
    melbourne: 'כי הקפה שם באמת טוב, לא מה שאתה חושב שטוב',
    tallinn: 'כי כל המדינה עובדת על WiFi, כולל הממשלה',
    montevideo: 'כי לשתות מטה על החוף ב-2 בצהריים זה עכשיו העבודה שלך',
    prague: 'כי בירה עולה שם פחות ממים. תקרא לזה חיסכון.',
    dubai: 'כי שם לפחות החום הגיוני — הוא בא עם בריכה על הגג',
    bali: 'כי וילה עם בריכה פרטית עולה פחות מחדר בפלורנטין',
    mexico_city: 'כי טאקו אל פסטור ב-5 ש"ח משנה את החיים',
    copenhagen: 'כי דנים לא צועקים, לא חותכים בתור, ולא מדברים בטלפון באוטובוס',
    bucharest: 'כי אינטרנט גיגה עולה 50 ש"ח וזה כל מה שצריך',
    auckland: 'כי יש שם יותר כבשים מאנשים, וזה שיפור',
    athens: 'כי סוביאקי ב-15 ש"ח עם נוף לאקרופוליס',
    cyprus: 'כי 45 דקות טיסה, אותו מזג אוויר, ואפשר לחזור לארוחת שישי',
  }
  return lines[country.id] || country.tagline
}

export function calculateResults(answers: WizardAnswers): CountryScore[] {
  return COUNTRIES.map((c) => scoreCountry(c, answers))
    .sort((a, b) => b.score - a.score)
}
