import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Shout Unfair Tax - Campaign Against the HVCTS',
    short_name: 'Shout Unfair Tax',
    description:
      'An independent campaign calling for the reconsideration of the High Value Council Tax Surcharge (HVCTS).',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf9f6',
    theme_color: '#0f1f3d',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
