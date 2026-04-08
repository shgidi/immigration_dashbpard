import { PartialAnswers } from './types'

export function encodeAnswers(answers: PartialAnswers): string {
  try {
    return btoa(encodeURIComponent(JSON.stringify(answers)))
  } catch {
    return ''
  }
}

export function decodeAnswers(hash: string): PartialAnswers | null {
  try {
    return JSON.parse(decodeURIComponent(atob(hash)))
  } catch {
    return null
  }
}
