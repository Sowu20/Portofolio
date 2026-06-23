'use client'

import Image from "next/image"

const STACK_TAGS = ['Next.js','Node.js','Vue.js','Django']

export default function Hero() {
  return (
    <section style={{ maxWidth: 1024, margin: '0 auto', padding: '7rem 1.5rem 5rem', background: '#0a0b10' }}>
      
      <div style={{ marginBottom: 32 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12, fontFamily: 'var(--font-mono)', padding: '5px 14px', borderRadius: 999, background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0' }}>
          <span className="animate-pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
          Disponible pour de nouveaux projets
        </span>
      </div>

      <h1 className="animate-fade-up" style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 40, color: 'white', animationDelay: '0.05s' }}>
        Développeur Web
      </h1>

      <div className="animate-fade-up" style={{ position: 'relative', marginBottom: 44, animationDelay: '0.15s', width: '100%' }}>
        <span style={{ fontSize: 22, color: 'var(--indigo)', opacity: 0.7, position: 'absolute', top: -35, left: 0 }}>&lt;/&gt;</span>
        <div style={{ 
          float: 'right', 
          marginLeft: 40, 
          marginBottom: 20, 
          position: 'relative', 
          width: 240,
          height: 240, 
          borderRadius: '50%', 
          overflow: 'hidden', 
          border: '6px solid var(--indigo-light)', 
          boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.5)',
          marginTop: 10 
        }}>
          <Image 
            src="/image/profil.jpg" 
            alt="Profil"
            fill
            sizes="240px"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>

        <div style={{ color: 'var(--muted)', fontSize: 18, lineHeight: 1.6, maxWidth: 700 }}>
          <p style={{ margin: 0 }}>
            Je suis développeur web spécialisé dans les technologies backend, avec une expérience en Vue.js, Django et Node.js. Au cours de ma courte expérience professionnelle, j’ai contribué à des projets d’optimisation des performances et d’amélioration de l’expérience utilisateur. Que vous ayez besoin d’une solution fiable pour votre application web ou que vous souhaitiez améliorer des projets existants, je suis à votre disposition. Parlons-en et voyons comment je peux concrétiser votre vision.
          </p>
        </div>

        <div style={{ clear: 'both' }}></div>
        <span style={{ fontSize: 22, color: 'var(--indigo)', opacity: 0.7, display: 'block', marginTop: 15, textAlign: 'left' }}>&lt;/&gt;</span>
      </div>

      {/* Boutons CTA */}
      <div className="animate-fade-up" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 64, animationDelay: '0.25s' }}>
        <a href="#projects" className="btn-primary">Voir mes projets</a>
        <a href="#contact"  className="btn-outline">Me contacter</a>
      </div>

      {/* Stack Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {STACK_TAGS.map(tag => (
          <span key={tag} style={{ fontSize: 11, fontFamily: 'var(--font-mono)', padding: '4px 10px', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--muted)' }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Styles CSS */}
      <style>{`
        :root {
          --indigo: #6366f1;
          --indigo-light: rgba(99, 102, 241, 0.2);
          --muted: #b0b0cc;
          --border: #333344;
          --text: #eee;
        }

        .btn-primary { padding: 14px 30px; background: var(--indigo); color: #fff; font-size: 15px; font-weight: 500; border-radius: 12px; text-decoration: none; transition: opacity .2s; }
        .btn-primary:hover { opacity: .85; }
        .btn-outline { padding: 14px 30px; border: 1px solid var(--border); color: var(--text); font-size: 15px; border-radius: 12px; text-decoration: none; transition: border-color .2s, color .2s; }
        .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .animate-pulse-dot { animation: pulse-dot 1.5s infinite; }
      `}</style>
    </section>
  )
}