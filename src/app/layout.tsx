import type { Metadata, Viewport } from 'next'
import { Big_Shoulders_Display, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const display = Big_Shoulders_Display({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-disp',
  display: 'swap',
})

const sans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#ff3b1d',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://amit-das.com'),
  title: 'Amit Das — Product Engineer',
  description: 'Product Engineer with 4+ years building Gen AI solutions and distributed systems at scale. Currently at Yellow.ai.',
  openGraph: {
    title: 'Amit Das — Product Engineer & Gen AI',
    description: '4+ years building platforms that scale to 1.5M msg/min. Gen AI, distributed systems, data pipelines.',
    type: 'website',
    url: 'https://amit-das.com/',
    siteName: 'Amit Das',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
