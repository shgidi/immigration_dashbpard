'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { BUDGETS } from '@/data/questions'
import { useState } from 'react'

export function BudgetStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')

  const validate = () => {
    if (!answers.budget) {
      setError('בחר/י תקציב')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="מה המצב הכלכלי?"
      subtitle="לא שופטים, רק רוצים לדעת אם להציע טביליסי או קופנהגן"
    >
      <RadioGroup
        value={answers.budget ?? ''}
        onValueChange={(v) => setAnswers({ budget: v as string })}
        className="flex flex-col gap-2"
      >
        {BUDGETS.map((b) => (
          <Label
            key={b.id}
            className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted transition-colors has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
          >
            <RadioGroupItem value={b.id} />
            <span className="text-lg">{b.emoji}</span>
            <span className="text-base">{b.label}</span>
          </Label>
        ))}
      </RadioGroup>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} />
    </Question>
  )
}
