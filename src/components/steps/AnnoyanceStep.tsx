'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { ANNOYANCES } from '@/data/questions'
import { useState } from 'react'

export function AnnoyanceStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')
  const selected = answers.annoyances ?? []

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setAnswers({ annoyances: selected.filter((a) => a !== id) })
    } else if (selected.length < 3) {
      setAnswers({ annoyances: [...selected, id] })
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
      title="מה מעצבן אותך בארץ?"
      subtitle="בחר/י עד 3 — כן, אנחנו יודעים שהכל מעצבן"
    >
      <div className="flex flex-col gap-2">
        {ANNOYANCES.map((a) => {
          const isSelected = selected.includes(a.id)
          const isDisabled = !isSelected && selected.length >= 3
          return (
            <Label
              key={a.id}
              className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                isSelected
                  ? 'border-primary bg-primary/5'
                  : isDisabled
                    ? 'opacity-40 cursor-not-allowed'
                    : 'hover:bg-muted'
              }`}
              onClick={() => !isDisabled && toggle(a.id)}
            >
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  isSelected ? 'bg-primary border-primary' : 'border-muted-foreground'
                }`}
              >
                {isSelected && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" className="text-primary-foreground" />
                  </svg>
                )}
              </div>
              <span className="text-lg">{a.emoji}</span>
              <span className="text-base">{a.label}</span>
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
