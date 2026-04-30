import type { Metadata } from 'next'
import { Playfair_Display, Great_Vibes, Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})
const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-vibes',
  display: 'swap',
})
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sarah & Michael — June 14, 2025',
  description: 'Join us as we celebrate our wedding in Napa Valley, California.',
  openGraph: {
    title: 'Sarah & Michael are getting married! 💍',
    description: 'Saturday, June 14, 2025 · The Grand Vineyard, Napa Valley',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${greatVibes.variable} ${inter.variable}`}>
      <body className="font-inter bg-warm-white text-charcoal overflow-x-hidden">
        <Toaster
          position="top-center"
          toastOptions={{
            style: { fontFamily: 'var(--font-inter)', fontSize: '0.85rem' },
          }}
        />
        {children}
      </body>
    </html>
  )
}
