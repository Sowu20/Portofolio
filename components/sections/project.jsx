'use client'

import Image from "next/image"

const PROJECTS = [
  { 
    title: 'Zamora', 
    description: "Développement backend d'une application de gestions de restaurents, menu, repas", 
    tags: ['Node.js','MongoDB','Cloudinary'], 
    status: 'Live', 
    github: 'https://github.com/Sowu20/resto-back', 
    demo: 'https://zamora-app.netlify.app/', 
    image:'/image/zamora.jpg' 
  },
  { 
    title: 'TeraTech', 
    description: "Développement d'un site web pour l'enteprise d'intégrateur de solution IT 'TERATECH'", 
    tags: ['WordPress'], 
    status: 'Live', 
    demo: 'https://teratechtg.com/',
    image:'/image/teratech.jpg' 
  },
  { 
    title: 'Posey', 
    description: "Développement d'un site de mise en relation entre client et prestataires", 
    tags: ['Django','Vue.js','Cloudinary','Channel_Redis'], 
    status: 'Beta', github: 'https://github.com/Sowu20/posey-frontend', 
    demo: 'https://posey-frontend.vercel.app/',
    image:'/image/posey.jpg' 
  },
  {
    title: 'Cybell_Domas',
    description: "Développement d'un site web pour une association de sensibilisation de santé à travers des jeux",
    tags: ['Next.js', 'Resend'],
    status: 'Live', github: 'https://github.com/Sowu20/Cybell-Domas',
    demo: 'https://cybell-domas.vercel.app/',
    image: '/image/cybell_domas.jpg'
  },
]

const STATUS = {
  Live: { bg: '#ECFDF5', color: '#065F46', border: '#A7F3D0' },
  Beta: { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' },
}

export default function Projects() {
  return (
    <section id="projects" style={{ maxWidth: 1024, margin: '0 auto', padding: '5rem 1.5rem', borderTop: '1px solid var(--border)' }}>
      <h2 style={{ fontSize: 24, fontWeight: 500, marginBottom: 40 }}>Projets selectionnes</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
        {PROJECTS.map(p => <Card key={p.title} {...p} />)}
      </div>
    </section>
  )
}

function Card({ title, description, tags, status, github, demo, image }) {
  const s = STATUS[status] || STATUS.Beta
  return (
    <article style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '1.25rem', border: '1px solid var(--border)', borderRadius: 16, background: 'var(--surface)', transition: 'border-color .2s, transform .2s' }}
      onMouseOver={e => { e.currentTarget.style.borderColor='var(--indigo-light)'; e.currentTarget.style.transform='translateY(-2px)' }}
      onMouseOut={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='none' }}
    >
      {image && (
        <div style={{ width: 'calc(100% + 2.5rem)', margin: '-1.25rem -1.25rem 0 -1.25rem', height: 160, overflow: 'hidden' }}>
          <Image 
            src={image} 
            alt={`Aperçu du projet ${title}`}
            width={200}
            height={200}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            priority
          />
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>{title}</h3>
        <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', padding: '3px 8px', borderRadius: 999, background: s.bg, color: s.color, border: `1px solid ${s.border}`, whiteSpace: 'nowrap', marginLeft: 8 }}>{status}</span>
      </div>
      <p style={{ fontSize: 13, color: 'var(--muted)', flex: 1, lineHeight: 1.65, margin: 0 }}>{description}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tags.map(t => <span key={t} style={{ fontSize: 10, fontFamily: 'var(--font-mono)', padding: '3px 7px', background: 'var(--indigo-muted)', color: 'var(--indigo)', borderRadius: 5 }}>{t}</span>)}
      </div>
      <div style={{ display: 'flex', gap: 14, marginTop: 4 }}>
        {github && <a href={github} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}>GitHub</a>}
        {demo   && <a href={demo}   target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'var(--indigo)', textDecoration: 'none', fontWeight: 500 }}>Demo live</a>}
      </div>
    </article>
  )
}