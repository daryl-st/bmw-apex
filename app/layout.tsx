import type { Metadata } from 'next'
import { Inter, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BMW XM 2023 — Experience',
  description:
    'A premium cinematic web experience showcasing the BMW XM 2023 — M Hybrid V8 performance in Cape York Green Metallic.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="bg-[#050505] font-body text-white antialiased">{children}</body>
    </html>
  )
}
