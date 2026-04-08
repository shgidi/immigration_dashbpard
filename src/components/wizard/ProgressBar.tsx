'use client'

import { STEP_LABELS } from '@/lib/types'
import { useWizardStore } from '@/lib/store'

export function ProgressBar() {
  const currentStep = useWizardStore((s) => s.currentStep)
  const total = STEP_LABELS.length

  // Don't show on intro or results
  if (currentStep === 0 || currentStep === total - 1) return null

  const progress = ((currentStep) / (total - 2)) * 100

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between mb-2 text-xs text-muted-foreground">
        <span>{STEP_LABELS[currentStep]}</span>
        <span>שלב {currentStep} מתוך {total - 2}</span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
