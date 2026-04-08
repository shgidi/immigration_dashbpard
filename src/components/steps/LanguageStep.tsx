'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { LANGUAGES } from '@/data/questions'
import { useState } from 'react'

export function LanguageStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')
  const selected = answers.languages ?? []

  const toggle = (id: string) => {
    if (id === 'none') {
      setAnswers({ languages: ['none'] })
      return
    }
    const without = selected.filter((l) => l !== 'none')
    if (without.includes(id)) {
      setAnswers({ languages: without.filter((l) => l !== id) })
    } else {
      setAnswers({ languages: [...without, id] })
    }
  }

  const validate = () => {
    if (selected.length === 0) {
      setError('בחר/י לפחות שפה אחת')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="באיזה שפות אתה מסתדר?"
      subtitle="סימון מרובה — תסמן הכל שאתה יודע (גם אם רק לקלל)"
    >
      <div className="flex flex-col gap-2">
        {LANGUAGES.map((lang) => {
          const isSelected = selected.includes(lang.id)
          return (
            <Label
              key={lang.id}
              className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted transition-colors ${
                isSelected ? 'border-primary bg-primary/5' : ''
              }`}
              onClick={() => toggle(lang.id)}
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
              <span className="text-base">{lang.label}</span>
            </Label>
          )
        })}
      </div>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} />
    </Question>
  )
}
