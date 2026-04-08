'use client'

import { ReactNode } from 'react'

interface QuestionProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export function Question({ title, subtitle, children }: QuestionProps) {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div>
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        {subtitle && (
          <p className="text-muted-foreground text-base">{subtitle}</p>
        )}
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  )
}
