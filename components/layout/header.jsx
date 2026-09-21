'use client'


import { useState, useEffect } from 'react'
import Link from 'next/link'
import { NAV } from '@/constants'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell header-inner">
        <Link href="/" className="brand">
          <span>&gt;_</span>
          <strong>sowu.dev</strong>
          <small>SOWU Koffi Kelly</small>
        </Link>

        <nav className="nav-desktop">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} className="nav-link">{n.label}</Link>
          ))}
          <a href="/doc/cv.pdf" download className="nav-cv">$ CV.pdf</a>
        </nav>

        <button onClick={() => setMenuOpen(o => !o)} aria-label="Menu" className="nav-burger">
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && (
        <div className="nav-mobile-drawer shell">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="nav-mobile-link">
              {n.label}
            </Link>
          ))}
          <a href="/doc/cv.pdf" download className="nav-mobile-link">$ Télécharger le CV</a>
        </div>
      )}

    </header>
  )
}