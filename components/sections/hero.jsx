import { STACK_TAGS } from '@/constants'

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="shell">
        <div className="hero-status animate-fade-up">
            <span className="animate-pulse-dot" /> 
            Disponible pour de nouveaux projets
        </div>
        <div className="hero-location animate-fade-up">
            Tsévié (Togo) [GMT+0] <span>•</span> Remote &amp; Hybride
        </div>
        <div className="hero-grid">
          <div className="hero-copy animate-fade-up">
            <div className="hero-kicker">
                <span>Portfolio Personnel</span>
                <span>v2.5.0</span>
            </div>
            <h1>SOWU Koffi Kelly <strong>Développeur Web &amp; Backend</strong></h1>
            <p>Je conçois des architectures backend fiables, des APIs performantes et des interfaces web modernes et réactives. Fort d’une expertise pratique en Node.js, Django, Next.js et Vue.js, j’accompagne vos projets du prototype à la mise en production sécurisée.</p>
            <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                    Voir mes projets <span>→</span>
                </a>
                <a href="#contact" className="btn btn-secondary">◇ Me contacter</a>
            </div>
            <div className="hero-stack">
                <span>Technologies de prédilection</span>
                {STACK_TAGS.map(tag => <span className="tag" key={tag}>{tag}</span>)}
            </div>
          </div>
          <div className="code-window glass-card animate-fade-up">
            <div className="code-window-top">
                <span>kelly@engine: ~/services/api</span>
                <b>200 OK</b>
            </div>
            <pre><code>{`// Production Ready Handler • Node.js / Express
import { Router, Request, Response } from 'express';
import { verifyJWT, rateLimiter } from '@guard/auth';

const api = Router();
api.use(rateLimiter({ windowMs: 15 * 60 * 1000, max: 100 }));

api.post('/v1/orders', verifyJWT, async (req, res) => {
  const { menuId, client, amount } = req.body;
  await redisQueue.publish('order:created', { menuId });
  return res.status(201).json({ status: "dispatched", latency_ms: 14.8, worker: "cluster-sowu-prod-01" });
});`}</code></pre>
            <div className="code-window-bottom">
                <span>● Socket Stream: Active</span>
                <small>TypeScript 5.x</small>
            </div>
            <div className="latency">
                <span>↯</span>
                <div>
                    <small>Latence API moyenne</small><strong>&lt; 25ms nominale</strong>
                </div>
            </div>
          </div>
        </div>
        <div className="stats-grid">
            <div className="stat-card glass-card">
                <span>⌘</span>
                <div>
                    <strong>1+ an</strong><small>D&apos;expérience concrète : du prototype au déploiement live</small>
                </div>
            </div>
            <div className="stat-card glass-card">
                <span>↗</span>
                <div>
                    <strong>3+ projets</strong><small>Déployés avec succès en environnement live et production</small>
                </div>
            </div>
            <div className="stat-card glass-card">
                <span>◈</span>
                <div>
                    <strong>Backend &amp; APIs</strong><small>Fiabilité des données, architecture REST et WebSockets</small>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}