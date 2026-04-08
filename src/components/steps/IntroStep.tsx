'use client'

import { Button } from '@/components/ui/button'
import { useWizardStore } from '@/lib/store'

export function IntroStep() {
  const nextStep = useWizardStore((s) => s.nextStep)

  return (
    <div className="flex flex-col items-center text-center gap-8 py-8">
      <div className="text-7xl">✈️</div>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">
        לאן לעזאזל לעזוב?
      </h1>
      <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
        שאלון קצר, קצת מצחיק, קצת רציני — שיעזור לך להבין איזו מדינה מתאימה לך.
        <br />
        <span className="text-sm">(כולל מידע אמיתי על ויזות ועלויות)</span>
      </p>
      <Button onClick={nextStep} size="lg" className="text-xl h-16 px-12 cursor-pointer">
        יאללה, לאן בורחים
      </Button>
      <p className="text-xs text-muted-foreground">
        * לצורכי בידור ומידע כללי בלבד. אל תמכרו את הדירה בגלל שאלון.
      </p>
    </div>
  )
}
