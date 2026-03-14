import type { Metadata } from 'next'
import { Playfair_Display, Source_Serif_4 } from 'next/font/google'
import '../styles/globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-playfair',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-source-serif',
})

export const metadata: Metadata = {
  title: 'Stop the Mansion Tax — Campaign Against HVCTS',
  description: 'An independent campaign calling for the reconsideration of the High Value Council Tax Surcharge (HVCTS). Sign the open letter and take action.',
  keywords: ['HVCTS', 'mansion tax', 'council tax surcharge', 'campaign', 'UK property tax'],
  openGraph: {
    title: 'Stop the Mansion Tax — Campaign Against HVCTS',
    description: 'The High Value Council Tax Surcharge is poorly designed, unfair in its application, and harmful to established communities.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSerif.variable}`}>
      <body>{children}</body>
    </html>
  )
}
