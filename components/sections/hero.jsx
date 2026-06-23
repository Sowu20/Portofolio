'use client'

const STACK_TAGS = ['Next.js','Node.js','Vue.js','Django']

export default function Hero() {
  return (
    <section style={{ maxWidth: 1024, margin: '0 auto', padding: '7rem 1.5rem 5rem' }}>
      <div style={{ marginBottom: 32 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12, fontFamily: 'var(--font-mono)', padding: '5px 14px', borderRadius: 999, background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0' }}>
          <span className="animate-pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
          Disponible pour de nouveaux projets
        </span>
      </div>

      <h1 className="animate-fade-up" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: 24, animationDelay: '0.05s' }}>
        Développeur Web{' '}
        {/* <span style={{ color: 'var(--indigo)' }}>Next.js</span> */}
      </h1>

      <p className="animate-fade-up" style={{ fontSize: 18, color: 'var(--muted)', maxWidth: 500, marginBottom: 44, animationDelay: '0.15s' }}>
        Je suis développeur web spécialisé dans les technologies backend, avec une expérience en Vue.js, Django et Node.js. Au cours de ma courte expérience professionnelle, j’ai contribué à des projets d’optimisation des performances et d’amélioration de l’expérience utilisateur. Que vous ayez besoin d’une solution fiable pour votre application web ou que vous souhaitiez améliorer des projets existants, je suis à votre disposition. Parlons-en et voyons comment je peux concrétiser votre vision.
      </p>

      <div className="animate-fade-up" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 64, animationDelay: '0.25s' }}>
        <a href="#projects" className="btn-primary">Voir mes projets</a>
        <a href="#contact"  className="btn-outline">Me contacter</a>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {STACK_TAGS.map(tag => (
          <span key={tag} style={{ fontSize: 11, fontFamily: 'var(--font-mono)', padding: '4px 10px', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--muted)' }}>
            {tag}
          </span>
        ))}
      </div>

      <style>{`
        .btn-primary { padding: 12px 26px; background: var(--indigo); color: #fff; font-size: 14px; font-weight: 500; border-radius: 10px; text-decoration: none; transition: opacity .2s; }
        .btn-primary:hover { opacity: .85; }
        .btn-outline { padding: 12px 26px; border: 1px solid var(--border); color: var(--text); font-size: 14px; border-radius: 10px; text-decoration: none; transition: border-color .2s, color .2s; }
        .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); }
      `}</style>
    </section>
  )
}