import { FOOTER_STACK, SOCIALS } from '@/constants'

export default function Footer() {
  return (
    <footer className="site-footer">
        <div className="shell footer-grid">
            <div>
                <strong className="footer-brand">SOWU Koffi Kelly <span>Backend &amp; Fullstack</span></strong>
                <p>Ingénieur spécialisé en architectures backend distribuées, APIs haute performance et applications web robustes axées sur la fiabilité et la scalabilité.</p>
            </div>
            <div>
                <h4>Stack principale</h4>
                <div className="footer-tags">{FOOTER_STACK.map(item => <span className="tag" key={item}>{item}</span>)}</div>
            </div>
            <div>
                <h4>Réseaux &amp; code</h4>
                <div className="footer-socials">{SOCIALS.map(social => <a href={social.href} target="_blank" rel="noopener noreferrer" key={social.label}>{social.label}</a>)}</div>
            </div>
        </div>
        <div className="shell footer-bottom">
            <span>© {new Date().getFullYear()} SOWU Koffi Kelly — construit avec Next.js</span>
            <span>Systèmes opérationnels • Latence nominale</span>
        </div>
    </footer>
  )
}