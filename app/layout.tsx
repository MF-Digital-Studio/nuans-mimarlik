import type { Metadata, Viewport } from 'next'
import { Libre_Caslon_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { BRAND_LOGO, BRAND_NAME } from '@/lib/brand'
import './globals.css'

const libreCaslon = Libre_Caslon_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-libre-caslon'
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: `${BRAND_NAME} | Mimari ve Mobilya Tasarım Stüdyosu`,
  description: 'Mekanları tasarlamıyoruz, deneyimler yaratıyoruz. Premium iç mimari ve özel mobilya tasarımı.',
  generator: 'v0.app',
  keywords: ['iç mimari', 'mobilya tasarımı', 'özel tasarım', 'lüks tasarım', 'istanbul'],
  icons: {
    icon: [
      {
        url: BRAND_LOGO,
        type: 'image/svg+xml',
      },
    ],
    apple: BRAND_LOGO,
  },
}

export const viewport: Viewport = {
  themeColor: '#f7f5f2',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={`${libreCaslon.variable} ${inter.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
