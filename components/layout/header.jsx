'use client'


import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV = [
  { label: 'Projets', href: '#projects' },
  { label: 'A propos', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hdr = {
    position: 'sticky', top: 0, zIndex: 50,
    background: scrolled ? 'rgba(248,247,255,0.85)' : 'transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'background 0.3s, border-color 0.3s',
  }

  return (
    <header style={hdr}>
      <div style={{ maxWidth: 1024, margin: '0 auto', padding: '0 1.5rem', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        <Link href="/" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 500, color: 'var(--indigo)', textDecoration: 'none' }}>
          sowu.dev
        </Link>

        <nav className="nav-desktop">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} className="nav-link">{n.label}</Link>
          ))}
          <a href="/doc/cv.pdf" download className="nav-cv">CV</a>
        </nav>

        <button onClick={() => setMenuOpen(o => !o)} aria-label="Menu" className="nav-burger">
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && (
        <div className="nav-mobile-drawer">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="nav-mobile-link">{n.label}</Link>
          ))}
          <a href="/cv.pdf" download className="nav-mobile-link" style={{ color: 'var(--indigo)' }}>Telecharger le CV</a>
        </div>
      )}

      <style>{`
        .nav-desktop { display: flex; align-items: center; gap: 28px; }
        .nav-link { font-size: 14px; color: var(--muted); text-decoration: none; transition: color .2s; }
        .nav-link:hover { color: var(--indigo); }
        .nav-cv { font-size: 14px; padding: 6px 16px; border: 1px solid var(--indigo); color: var(--indigo); border-radius: 8px; text-decoration: none; transition: background .2s, color .2s; }
        .nav-cv:hover { background: var(--indigo); color: #fff; }
        .nav-burger { display: none; background: none; border: none; cursor: pointer; padding: 4px; flex-direction: column; gap: 5px; }
        .nav-burger span { display: block; width: 20px; height: 1.5px; background: var(--text); border-radius: 2px; }
        .nav-mobile-drawer { background: var(--surface); border-top: 1px solid var(--border); padding: 1rem 1.5rem; display: flex; flex-direction: column; gap: 16px; }
        .nav-mobile-link { font-size: 15px; color: var(--text); text-decoration: none; }
        @media (max-width: 640px) {
          .nav-desktop { display: none; }
          .nav-burger  { display: flex; }
        }
        @media (prefers-color-scheme: dark) {
          header { background: rgba(10,10,15,0.85) !important; }
        }
      `}</style>
    </header>
  )
}