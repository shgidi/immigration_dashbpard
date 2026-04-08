'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { CLIMATES } from '@/data/questions'
import { useState } from 'react'

export function ClimateStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')

  const validate = () => {
    if (!answers.climate) {
      setError('בחר/י אקלים')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="איזה אקלים אתה רוצה?"
      subtitle="זכור/י — אתה בורח מ-42 מעלות באוגוסט"
    >
      <RadioGroup
        value={answers.climate ?? ''}
        onValueChange={(v) => setAnswers({ climate: v as string })}
        className="flex flex-col gap-2"
      >
        {CLIMATES.map((c) => (
          <Label
            key={c.id}
            className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted transition-colors has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
          >
            <RadioGroupItem value={c.id} />
            <span className="text-lg">{c.emoji}</span>
            <span className="text-base">{c.label}</span>
          </Label>
        ))}
      </RadioGroup>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} />
    </Question>
  )
}
