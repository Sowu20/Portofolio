import { EXPERIENCE, STACK } from '@/constants'

export default function About() {
  return <>
    <section id="stack" className="section stack-section">
        <div className="shell">
            <div className="section-heading">
                <div>
                    <div className="eyebrow">Stack &amp; écosystème</div>
                    <h2>Maîtrise Technique &amp; Stack de Production</h2>
                </div>
                <p>Des outils éprouvés pour garantir performance, lisibilité du code et maintenabilité logicielle.</p>
            </div>
            <div className="stack-grid">
                {STACK.map(group => 
                    <div className="stack-card glass-card" key={group.title}>
                        <div className="stack-card-title">
                            <span>{group.icon}</span>
                            <div>
                                <h3>{group.title}</h3>
                                <small>{group.note}</small>
                            </div>
                        </div>
                        <div className="stack-items">
                            {group.items.map(item => <div key={item[0]}>
                                <strong>{item[0]}</strong>
                                <small>{item[1]}</small>
                        </div>)}
                    </div>
                </div>)}
            </div>
        </div>
    </section>
    
    <section id="experience" className="section experience-section">
        <div className="shell">
            <div className="section-heading">
                <div>
                    <div className="eyebrow">Parcours professionnel</div>
                    <h2>Expériences &amp; Étapes Clés</h2>
                </div>
                <p>Des missions orientées produit et infrastructure, de la modélisation jusqu’à la mise en production.</p>
            </div>
            <div className="timeline">
                {EXPERIENCE.map(item => (
                    <article className="timeline-item" key={`${item[0]}-${item[1]}`}>
                        <div className="timeline-dot" />
                        <div className="timeline-head">
                            <h3>{item[0]} <span>• {item[1]}</span></h3>
                            <time>{item[2]}</time>
                        </div>
                        <p>{item[3]}</p>
                        <div className="project-tags">
                            {item[4].map(tag => (
                                <span className="tag" key={tag}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>

    <section id="about" className="section about-section">
        <div className="shell about-grid">
            <div>
                <div className="eyebrow">À propos de moi</div>
                <h2>Concevoir des architectures fiables et pérennes.</h2>
                <p>1 an d’expérience à construire des solutions web du prototype au déploiement. Je mets en place des fonctionnalités et sécurités à travers des API REST pour le bon fonctionnement des interfaces web.</p>
                <p>Mon approche combine rigueur technique dans la modélisation backend et attention aux détails d’intégration côté client.</p>
                <div className="about-facts">
                    <span>⌖ <b>Tsévié (Togo)</b></span>
                    <span>◷ <b>GMT+0</b></span>
                    <span>◉ <b>Remote ou Hybride</b></span>
                </div>
            </div>
            <div className="quality-card glass-card">
                <span className="eyebrow">Code &amp; qualité</span>
                <h3>Engagement &amp; Qualité</h3>
                <p>Code propre, architecture scalable, livraisons documentées et tests d’intégration systématiques.</p>
                <a href="#contact" className="btn btn-secondary">
                    Discuter d’une mission ↗
                </a>
            </div>
        </div>
    </section>
  </>
}