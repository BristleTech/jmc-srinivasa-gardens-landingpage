import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'JMC Srinivasa Garden | RERA Approved Plots in Chittoor',
  description: 'RERA & municipal approved premium plotted venture in Chittoor, Andhra Pradesh, 500 m from SITAMS Engineering College. Wide 30 & 40 ft roads, park, 24×7 water and CCTV security.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
