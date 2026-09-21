import Image from 'next/image'
import { PROJECTS } from '@/constants'

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Portfolio sélectionné</div>
            <h2>Projets &amp; Réalisations Concrètes</h2>
          </div>
          <p>Sélection de plateformes réelles déployées, alliant rigueur backend, intégrité des données et ergonomie client.</p>
        </div>
        <div className="projects-grid">
          {PROJECTS.map(project => <ProjectCard key={project.title} {...project} />)}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ title, subtitle, description, tags, status, github, demo, image, accent }) {
  return (
    <article className={`project-card glass-card accent-${accent}`}>
      <div className="project-head">
        <div className="project-title">
          <span className="project-icon">
            {accent === 'amber' ? '◇' : accent === 'cyan' ? '⌘' : '◈'}
          </span>
          <div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
        </div>
        <span className={`status status-${status.toLowerCase()}`}>{status}</span>
      </div>
      <div className="project-preview">
        {image ? <Image className="project-image" src={image} alt={`Aperçu de ${title}`} width={320} height={86} /> : <div /> }
        <div className="project-monitor">
          <b>Production Deployment</b>
          <span>{title.toLowerCase()}.app / synced</span>
          <br />
          <span>Backend database: ready</span>
        </div>
      </div>
      <p className="project-description">{description}</p>
      <div className="project-tags">
        {tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
      </div>
      <div className="project-links">
        {github && <a href={github} target="_blank" rel="noopener noreferrer">&lt;/&gt; GitHub Repo</a>}
        {demo && <a href={demo} target="_blank" rel="noopener noreferrer">↗ Live Demo</a>}
      </div>
    </article>
  )
}