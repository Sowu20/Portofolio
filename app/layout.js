import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { JetBrains_Mono } from 'next/font/google'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  title: 'SOWU Koffi Kelly - Développeur Web',
  description: 'Portfolio Next.js — projets, stack et contact.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning className={jetbrainsMono.variable}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}