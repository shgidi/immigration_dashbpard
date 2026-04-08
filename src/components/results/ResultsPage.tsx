'use client'

import { useMemo, useEffect } from 'react'
import { track } from '@vercel/analytics'
import { useWizardStore } from '@/lib/store'
import { calculateResults } from '@/lib/calculator'
import { WizardAnswers, CountryScore } from '@/lib/types'
import { encodeAnswers } from '@/lib/share'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const VISA_COLORS = {
  easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  hard: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  nightmare: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
}

const VISA_LABELS = {
  easy: 'קל',
  medium: 'בינוני',
  hard: 'קשה',
  nightmare: 'סיוט',
}

const COST_LABELS = {
  low: 'זול',
  medium: 'סביר',
  high: 'יקר',
  insane: 'מטורף',
}

function CountryCard({ result, rank }: { result: CountryScore; rank: number }) {
  const { country } = result
  const isTop = rank === 1

  return (
    <Card className={isTop ? 'border-primary border-2 shadow-lg' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{country.emoji}</span>
            <div>
              <CardTitle className="text-xl">
                {isTop && <span className="text-primary">🏆 </span>}
                {country.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">{country.tagline}</p>
            </div>
          </div>
          {isTop && (
            <Badge variant="default" className="text-xs shrink-0">
              ההמלצה שלנו
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-base italic text-muted-foreground">
          &quot;{result.ropiReason}&quot;
        </p>

        {result.reasons.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {result.reasons.map((r) => (
              <Badge key={r} variant="secondary" className="text-xs">
                {r}
              </Badge>
            ))}
          </div>
        )}

        <Separator />

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-muted-foreground">עלות חודשית</span>
            <p className="font-bold">${country.monthlyEstimate}</p>
          </div>
          <div>
            <span className="text-muted-foreground">יוקר מחיה</span>
            <p className="font-bold">{COST_LABELS[country.costOfLiving]}</p>
          </div>
          <div>
            <span className="text-muted-foreground">קושי ויזה</span>
            <Badge className={`${VISA_COLORS[country.visaEase]} text-xs`}>
              {VISA_LABELS[country.visaEase]}
            </Badge>
          </div>
          <div>
            <span className="text-muted-foreground">שפות</span>
            <p className="font-bold text-xs">{country.languages.join(', ')}</p>
          </div>
        </div>

        <div className="text-sm">
          <span className="text-muted-foreground">ויזה: </span>
          <span>{country.visaInfo}</span>
        </div>

        <div className="text-sm bg-muted/50 p-3 rounded-lg">
          <span className="font-medium">🤓 עובדה: </span>
          {country.funFact}
        </div>
      </CardContent>
    </Card>
  )
}

export function ResultsPage() {
  const { answers, reset } = useWizardStore()

  const results = useMemo(
    () => calculateResults(answers as WizardAnswers),
    [answers]
  )

  const top5 = results.slice(0, 5)

  useEffect(() => {
    if (top5[0]) {
      track('quiz_completed', { top_country: top5[0].country.id })
    }
  }, [top5])

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const hash = encodeAnswers(answers)
    return `${window.location.origin}${window.location.pathname}#${hash}`
  }, [answers])

  const shareText = useMemo(() => {
    if (!top5[0]) return ''
    return `לפי המחשבון, המדינה שהכי מתאימה לי היא ${top5[0].country.emoji} ${top5[0].country.name}\n\nגלו לאן אתם צריכים לברוח:\n${shareUrl}`
  }, [top5, shareUrl])

  const copyShare = () => {
    navigator.clipboard.writeText(shareText)
    track('share_copy')
  }

  const tweetUrl = useMemo(() => {
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`
  }, [shareText])

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">התוצאות שלך</h2>
        <p className="text-muted-foreground">
          על סמך התשובות שלך, הנה 5 המדינות שהכי מתאימות לך
        </p>
      </div>

      {top5.map((result, i) => (
        <CountryCard key={result.country.id} result={result} rank={i + 1} />
      ))}

      <Separator />

      <div className="flex flex-col gap-3">
        <a href={tweetUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('share_twitter')}>
          <Button size="lg" className="h-12 w-full cursor-pointer">
            שתף בטוויטר 🐦
          </Button>
        </a>
        <Button onClick={copyShare} variant="outline" size="lg" className="h-12 cursor-pointer">
          העתק טקסט לשיתוף
        </Button>
        <Button onClick={reset} variant="ghost" size="lg" className="h-12 cursor-pointer">
          התחל מחדש
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        * השאלון הזה הוא לצורכי בידור ומידע כללי. נתוני ויזות ועלויות הם משוערים ומשתנים.
        <br />
        אל תמכרו את הדירה בגלל שאלון באינטרנט. או שכן. מה אנחנו, ההורים שלכם?
      </p>
    </div>
  )
}
