import './globals.css'
import '@/styles/header.css'
import '@/styles/hero.css'
import '@/styles/projects.css'
import '@/styles/about.css'
import '@/styles/contact.css'
import '@/styles/footer.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google'

const hankenGrotesk = Hanken_Grotesk({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800'], 
  variable: '--font-sans', display: 'swap' 
})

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
    <html lang="fr" suppressHydrationWarning className={`${hankenGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}