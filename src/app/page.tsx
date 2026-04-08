'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useWizardStore } from '@/lib/store'
import { decodeAnswers } from '@/lib/share'
import { TOTAL_STEPS } from '@/lib/types'
import { ProgressBar } from '@/components/wizard/ProgressBar'
import { IntroStep } from '@/components/steps/IntroStep'
import { AnnoyanceStep } from '@/components/steps/AnnoyanceStep'
import { ClimateStep } from '@/components/steps/ClimateStep'
import { BudgetStep } from '@/components/steps/BudgetStep'
import { ProfessionStep } from '@/components/steps/ProfessionStep'
import { LanguageStep } from '@/components/steps/LanguageStep'
import { FamilyStep } from '@/components/steps/FamilyStep'
import { PriorityStep } from '@/components/steps/PriorityStep'
import { SeriousnessStep } from '@/components/steps/SeriousnessStep'
import { ResultsPage } from '@/components/results/ResultsPage'
import { DarkModeToggle } from '@/components/DarkModeToggle'

const STEPS = [
  IntroStep,       // 0: פתיחה
  AnnoyanceStep,   // 1: מה מעצבן
  ClimateStep,     // 2: אקלים
  BudgetStep,      // 3: כסף
  ProfessionStep,  // 4: מקצוע
  LanguageStep,    // 5: שפות
  FamilyStep,      // 6: משפחה
  PriorityStep,    // 7: סדר עדיפויות
  SeriousnessStep, // 8: רצינות
  ResultsPage,     // 9: תוצאות
]

export default function Home() {
  const { currentStep, setAnswers, goToStep } = useWizardStore()

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) {
      const decoded = decodeAnswers(hash)
      if (decoded) {
        setAnswers(decoded)
        goToStep(TOTAL_STEPS - 1)
        window.location.hash = ''
      }
    }
  }, [setAnswers, goToStep])

  const StepComponent = STEPS[currentStep] ?? IntroStep

  return (
    <main className="flex-1 flex flex-col items-center bg-background">
      <div className="w-full max-w-lg mx-auto px-4 py-6 md:py-12">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-sm font-medium text-muted-foreground">לאן בורחים? ✈️</h1>
          <DarkModeToggle />
        </div>
        <ProgressBar />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}
