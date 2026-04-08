'use client'

import { useWizardStore } from '@/lib/store'
import { Question } from '@/components/wizard/Question'
import { NavButtons } from '@/components/wizard/NavButtons'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { SERIOUSNESS } from '@/data/questions'
import { useState } from 'react'

export function SeriousnessStep() {
  const { answers, setAnswers } = useWizardStore()
  const [error, setError] = useState('')

  const validate = () => {
    if (!answers.seriousness) {
      setError('בחר/י רמת רצינות')
      return false
    }
    setError('')
    return true
  }

  return (
    <Question
      title="כמה רציני העסק הזה?"
      subtitle="אנחנו לא שופטים. גם חלומות בהקיץ הם לגיטימיים."
    >
      <RadioGroup
        value={answers.seriousness ?? ''}
        onValueChange={(v) => setAnswers({ seriousness: v as string })}
        className="flex flex-col gap-2"
      >
        {SERIOUSNESS.map((s) => (
          <Label
            key={s.id}
            className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted transition-colors has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
          >
            <RadioGroupItem value={s.id} />
            <span className="text-lg">{s.emoji}</span>
            <span className="text-base">{s.label}</span>
          </Label>
        ))}
      </RadioGroup>

      {error && <p className="text-destructive text-sm">{error}</p>}
      <NavButtons onNext={validate} nextLabel="גלה לי לאן לברוח" />
    </Question>
  )
}
