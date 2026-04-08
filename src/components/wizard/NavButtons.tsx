'use client'

import { Button } from '@/components/ui/button'
import { useWizardStore } from '@/lib/store'
import { TOTAL_STEPS } from '@/lib/types'

interface NavButtonsProps {
  onNext?: () => boolean | void // return false to prevent navigation
  nextLabel?: string
  hideBack?: boolean
  hideNext?: boolean
}

export function NavButtons({ onNext, nextLabel, hideBack, hideNext }: NavButtonsProps) {
  const { currentStep, nextStep, prevStep } = useWizardStore()

  const handleNext = () => {
    if (onNext) {
      const result = onNext()
      if (result === false) return
    }
    nextStep()
  }

  return (
    <div className="flex gap-3 mt-8 w-full">
      {!hideNext && currentStep < TOTAL_STEPS - 1 && (
        <Button onClick={handleNext} size="lg" className="flex-1 text-lg h-14">
          {nextLabel ?? 'המשך'}
        </Button>
      )}
      {!hideBack && currentStep > 0 && (
        <Button onClick={prevStep} variant="outline" size="lg" className="h-14 px-6">
          חזרה
        </Button>
      )}
    </div>
  )
}
