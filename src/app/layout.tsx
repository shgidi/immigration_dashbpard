import type { Metadata } from 'next'
import { Heebo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const heebo = Heebo({
  variable: '--font-heebo',
  subsets: ['hebrew', 'latin'],
})

export const metadata: Metadata = {
  title: 'לאן בורחים? — מחשבון הגירה מישראל',
  description: 'שאלון קצר, קצת מצחיק, קצת רציני — שיעזור לך להבין לאיזו מדינה כדאי לעזוב',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-heebo)]">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
