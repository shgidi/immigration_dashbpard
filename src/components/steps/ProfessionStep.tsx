'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { PROFESSIONS } from '@/data/questions'
import { useState } from 'react'

export function ProfessionStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')

  const validate = () => {
    if (!answers.profession) {
      setError('בחר/י מקצוע')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="מה אתה עושה בחיים?"
      subtitle="(חוץ מלגלול בטוויטר)"
    >
      <RadioGroup
        value={answers.profession ?? ''}
        onValueChange={(v) => setAnswers({ profession: v as string })}
        className="flex flex-col gap-2"
      >
        {PROFESSIONS.map((p) => (
          <Label
            key={p.id}
            className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted transition-colors has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
          >
            <RadioGroupItem value={p.id} />
            <span className="text-base">{p.label}</span>
          </Label>
        ))}
      </RadioGroup>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} />
    </Question>
  )
}
