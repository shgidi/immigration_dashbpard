'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { PRIORITIES } from '@/data/questions'
import { useState } from 'react'

export function PriorityStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')
  const selected = answers.priorities ?? []

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setAnswers({ priorities: selected.filter((p) => p !== id) })
    } else if (selected.length < 3) {
      setAnswers({ priorities: [...selected, id] })
    }
  }

  const validate = () => {
    if (selected.length === 0) {
      setError('בחר/י לפחות דבר אחד')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="מה הכי חשוב לך בחיים החדשים?"
      subtitle="בחר/י עד 3 — כי אי אפשר הכל (אלא אם אתה עשיר)"
    >
      <div className="grid grid-cols-2 gap-2">
        {PRIORITIES.map((p) => {
          const isSelected = selected.includes(p.id)
          const isDisabled = !isSelected && selected.length >= 3
          return (
            <Label
              key={p.id}
              className={`flex flex-col items-center gap-1 p-4 rounded-xl border cursor-pointer transition-colors text-center ${
                isSelected
                  ? 'border-primary bg-primary/5'
                  : isDisabled
                    ? 'opacity-40 cursor-not-allowed'
                    : 'hover:bg-muted'
              }`}
              onClick={() => !isDisabled && toggle(p.id)}
            >
              <span className="text-2xl">{p.emoji}</span>
              <span className="text-sm">{p.label}</span>
            </Label>
          )
        })}
      </div>

      <p className="text-sm text-muted-foreground text-center">
        {selected.length}/3 נבחרו
      </p>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} />
    </Question>
  )
}
