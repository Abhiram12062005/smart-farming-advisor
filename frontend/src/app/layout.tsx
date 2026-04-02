import type { Metadata } from 'next'
import { Lora, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const displayFont = Lora({
  subsets:  ['latin'],
  variable: '--font-display',
  display:  'swap',
})

const bodyFont = DM_Sans({
  subsets:  ['latin'],
  variable: '--font-body',
  display:  'swap',
  weight:   ['300', '400', '500', '600'],
})

const monoFont = JetBrains_Mono({
  subsets:  ['latin'],
  variable: '--font-mono',
  display:  'swap',
  weight:   ['400', '500'],
})

export const metadata: Metadata = {
  title:       'SmartFarm AI — Agricultural Advisor',
  description: 'Fine-tuned TinyLlama 1.1B model for smart farming advice',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body>{children}</body>
    </html>
  )
}
