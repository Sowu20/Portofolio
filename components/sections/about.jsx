'use client'

const STACK = [
  { cat: 'Frontend', items: ['Next.js','Vue.js'] },
  { cat: 'Backend',  items: ['Node.js','Django','MongoDB'] },
]

export default function About() {
  return (
    <section id="about" style={{ maxWidth: 1024, margin: '0 auto', padding: '5rem 1.5rem', borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 500, marginBottom: 20 }}>A propos</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: 16, fontSize: 15 }}>
            1 ans d’experience a construire des solutions web du prototype au deploiement. Je met en place des fonctionnalités et sécurités à travers des APIRest pour le bon fonction des interfaces web.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
            Base à Tsévié, disponible en remote ou hybride.
          </p>
          <a href="#contact" style={{ fontSize: 13, color: 'var(--indigo)', textDecoration: 'none', fontWeight: 500 }}>
            Travailler ensemble
          </a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {STACK.map(({ cat, items }) => (
            <div key={cat}>
              <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{cat}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {items.map(item => (
                  <span key={item} style={{ fontSize: 12, padding: '5px 11px', border: '1px solid var(--border)', borderRadius: 7, color: 'var(--text)', background: 'var(--surface)' }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}