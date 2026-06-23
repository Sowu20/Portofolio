'use client'

const SOCIALS = [
  { label:'GitHub', href: 'https://github.com/Sowu20' },
  { label:'LinkedIn', href: 'https://www.linkedin.com/in/kelly-sowu-10084238b/' },
  { label:'X', href: 'https://x.com/KellySowu89729' },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 0', marginTop: '6rem' }}>
      <div style={{ maxWidth: 1024, margin: '0 auto', padding: '0 1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
          &copy; {new Date().getFullYear()} SOWU Koffi Kelly &mdash; construit avec{' '}
          <span style={{ color: 'var(--indigo)' }}>Next.js</span>
        </p>
        <div style={{ display: 'flex', gap: 20 }}>
          {SOCIALS.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}
              onMouseOver={e => e.target.style.color='var(--indigo)'}
              onMouseOut={e => e.target.style.color='var(--muted)'}
            >{label}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}