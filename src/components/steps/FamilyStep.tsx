'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { FAMILY_OPTIONS } from '@/data/questions'
import { useState } from 'react'

export function FamilyStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')

  const validate = () => {
    if (!answers.familyStatus) {
      setError('בחר/י מצב משפחתי')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="עם מי בורחים?"
      subtitle="כי לעזוב לבד זה הרפתקה, עם 3 ילדים זה לוגיסטיקה"
    >
      <RadioGroup
        value={answers.familyStatus ?? ''}
        onValueChange={(v) => setAnswers({ familyStatus: v as string })}
        className="flex flex-col gap-2"
      >
        {FAMILY_OPTIONS.map((f) => (
          <Label
            key={f.id}
            className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted transition-colors has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
          >
            <RadioGroupItem value={f.id} />
            <span className="text-lg">{f.emoji}</span>
            <span className="text-base">{f.label}</span>
          </Label>
        ))}
      </RadioGroup>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} />
    </Question>
  )
}
