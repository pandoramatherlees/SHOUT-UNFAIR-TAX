import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-playfair',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-source-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://shoutunfairtax.uk'),
  title: {
    default: 'Shout Unfair Tax - Campaign Against the HVCTS Mansion Tax',
    template: '%s | Shout Unfair Tax',
  },
  description:
    'An independent campaign calling for the reconsideration of the High Value Council Tax Surcharge (HVCTS). The mansion tax affects 165,000 homeowners with charges up to £7,500 annually. Sign the petition and take action.',
  keywords: [
    'HVCTS',
    'mansion tax',
    'council tax surcharge',
    'high value council tax',
    'UK property tax',
    'property tax campaign',
    'housing tax',
    'Budget 2025',
    'Stop mansion tax',
  ],
  authors: [{ name: 'Shout Unfair Tax Campaign' }],
  creator: 'Shout Unfair Tax Campaign',
  publisher: 'Shout Unfair Tax Campaign',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://shoutunfairtax.uk',
    siteName: 'Shout Unfair Tax',
    title: 'Shout Unfair Tax - Campaign Against the HVCTS Mansion Tax',
    description:
      'The High Value Council Tax Surcharge imposes annual charges up to £7,500 on homeowners. This policy is poorly designed, unfair, and harmful to communities. Join 165,000 affected homeowners.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shout Unfair Tax - Stop the Mansion Tax Campaign',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shout Unfair Tax - Campaign Against the HVCTS Mansion Tax',
    description:
      'An independent campaign calling for the reconsideration of the HVCTS. Sign the petition and take action.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://shoutunfairtax.uk',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f1f3d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSerif.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>{children}</body>
    </html>
  )
}
