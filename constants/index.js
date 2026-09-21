export const NAV = [
  { label: 'Projets', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Expérience', href: '#experience' },
  { label: 'À propos', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const STACK_TAGS = ['Next.js', 'Node.js', 'Vue.js', 'Django', 'PostgreSQL']

export const STACK = [
  { title: 'Frontend Engineering', note: 'Interfaces réactives & modernes', icon: '▣', items: [['Next.js', 'SSR • App Router'], ['Vue.js', 'Composition API']] },
  { title: 'Backend & APIs', note: 'Logique métier & réseaux', icon: '⬡', items: [['Node.js / Express', 'REST & Middlewares'], ['Django & DRF', 'ORM & Auth Guard'], ['Architecture REST', 'Standard OpenAPI']] },
  { title: 'Data & Déploiement', note: 'Persistance & services tierces', icon: '◈', items: [['MongoDB', 'NoSQL & Mongoose'], ['Cloudinary & Resend', 'CDN & Transactional']] },
]

export const EXPERIENCE = [
  ['Développeur Web Backend & Intégration API', 'Numerum Dev Center', 'Nov. 2025 — Juin 2026', 'Conception et implémentation de couches logiques backend, sécurisation des flux de données et optimisation des points d’accès API.', ['Node.js', 'REST Architecture', 'MongoDB']],
  ['Développeur Web Full-Stack', 'KOF CORPORATION', 'Juin 2025 — Sept. 2025', 'Développement complet d’interfaces utilisateurs et de services web associés. Réduction des temps de chargement et sécurisation des authentifications.', ['Vue.js', 'Django', 'SQLLite']],
  ['Développeur Web & Solutions Informatiques', 'TERATECH', 'Oct. 2024 — Févr. 2025', 'Mise en place et intégration de plateformes informatiques pour les clients de l’entreprise, avec maintenance corrective et audits de performance.', ['WordPress', 'Solutions IT', 'SEO Strategy']],
  ['Informatique de Gestion & Génie Logiciel', 'École Supérieure des Affaires (ESA)', '2021 — 2023', 'Formation en algorithmique, modélisation de bases relationnelles, programmation objet et cycle de vie logiciel.', []],
]

export const PROJECTS = [
  { title: 'Zamora', subtitle: 'Food Tech & Order Management', description: 'Développement backend d’une application de gestion de restaurants, menus et commandes en temps réel.', tags: ['Node.js', 'MongoDB', 'Cloudinary', 'REST API'], status: 'Live', github: 'https://github.com/Sowu20/resto-back', demo: 'https://zamora-app.netlify.app/', image: '/image/zamora.jpg', accent: 'cyan' },
  { title: 'TeraTech', subtitle: 'Corporate Platform & IT Integrator', description: 'Développement et intégration du site corporate pour un intégrateur de solutions IT, avec optimisation SEO et architecture CMS.', tags: ['WordPress', 'SEO Performance'], status: 'Live', demo: 'https://teratechtg.com/', image: '/image/teratech.jpg', accent: 'green' },
  { title: 'Cybell_Domas', subtitle: 'Health Education & Gamification', description: 'Plateforme de sensibilisation à la santé à travers des mécaniques de jeux, formulaires interactifs et emails transactionnels.', tags: ['Next.js', 'Tailwind CSS', 'Resend API'], status: 'Live', github: 'https://github.com/Sowu20/Cybell-Domas', demo: 'https://cybell-domas.vercel.app/', image: '/image/cybell_domas.jpg', accent: 'green' },
]

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Sowu20' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kelly-sowu-10084238b/' },
  { label: 'X', href: 'https://x.com/KellySowu89729' },
]

export const FOOTER_STACK = ['Node.js', 'MongoDB', 'Next.js']

export const CONTACT_TYPES = [
  'Mission Freelance / Développement Backend',
  'Opportunité Embauche / Recrutement',
  'Conseil Architecture API & Base de données',
  'Autre demande',
]

export const INITIAL_CONTACT_FORM = { name: '', email: '', type: CONTACT_TYPES[0], message: '' }