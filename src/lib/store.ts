'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PartialAnswers, TOTAL_STEPS } from './types'

interface WizardStore {
  currentStep: number
  answers: PartialAnswers
  setAnswer: <K extends keyof PartialAnswers>(key: K, value: PartialAnswers[K]) => void
  setAnswers: (partial: PartialAnswers) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  reset: () => void
}

export const useWizardStore = create<WizardStore>()(
  persist(
    (set) => ({
      currentStep: 0,
      answers: {},
      setAnswer: (key, value) =>
        set((state) => ({ answers: { ...state.answers, [key]: value } })),
      setAnswers: (partial) =>
        set((state) => ({ answers: { ...state.answers, ...partial } })),
      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, TOTAL_STEPS - 1),
        })),
      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 0),
        })),
      goToStep: (step) => set({ currentStep: step }),
      reset: () => set({ currentStep: 0, answers: {} }),
    }),
    { name: 'emigration-wizard' }
  )
)
