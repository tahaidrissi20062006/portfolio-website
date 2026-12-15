import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Code2,
  Layers,
  Network,
  Globe,
  BookOpen,
  Brain,
  Droplets,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

interface ProjectItem {
  id: number;
  title: string;
  badge?: string;
  highlightMetric?: string;
  description: string;
  technologies: string[];
  image: string;
  githubLink?: string;
  pdfLink?: string;
  urlLink?: string;
  icon: LucideIcon;
  color: string;
  gradientBg: string;
  featured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'FolioMind — Studio de Recherche Documentaire & RAG IA',
    badge: 'IA Générative • En ligne',
    highlightMetric: 'RAG Hybride (RRF) • OCR Vision • Citations & Export Multi-formats',
    description:
      "Application SaaS full-stack d'analyse intelligente de documents volumineux (AR / FR / EN). Intègre un moteur RAG hybride avec citations exactes par page, OCR Vision, génération de résumés, cartes mentales, quiz interactifs et export PDF/Word/Markdown.",
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL (pgvector)', 'Gemini API', 'Docker'],
    image: '/images/project-foliomind.png',
    urlLink: 'https://folio-mind-eight.vercel.app/',
    githubLink: 'https://github.com/tahaidrissi20062006/FolioMind',
    icon: Brain,
    color: 'from-violet-500 to-fuchsia-500',
    gradientBg: 'from-violet-500/15 to-fuchsia-500/15',
    featured: true,
  },
  {
    id: 2,
    title: 'HYDRO-MAROC — IA Prédictive & Aide à la Décision Hydrique',
    badge: 'Machine Learning & 3D WebGL',
    highlightMetric: '16 Barrages • R² = 0,9991 (J+30) • F1 = 99,72% (ACP & SMOTE)',
    description:
      "Plateforme décisionnelle dédiée au suivi en temps réel et à la prévision du stress hydrique au Maroc. Combine scraping multi-sources, pipeline ML (ACP, SMOTE, XAI), simulateur « What-If », visualisation spatiale 3D WebGL et assistant hybride Gemini AI.",
    technologies: ['Python', 'Scikit-Learn', 'ACP & SMOTE', 'C# .NET 8 (WPF)', 'WebGL 3D', 'Gemini API', 'Docker'],
    image: '/images/project-hydromaroc.png',
    githubLink: 'https://github.com/tahaidrissi20062006/HydroMaroc-AI-Decision',
    icon: Droplets,
    color: 'from-cyan-500 to-blue-600',
    gradientBg: 'from-cyan-500/15 to-blue-600/15',
    featured: true,
  },
  {
    id: 3,
    title: 'FraudShield SOC — Détection Hybride de Fraude & Cybersécurité',
    badge: 'IA, BI & Conformité Loi 09-08',
    highlightMetric: '284 807 Transactions • Recall 97,97% • -88,4% Pertes (1,2M MAD sauvés)',
    description:
      "Système hybride de détection de fraude bancaire associant Machine Learning calibré (SMOTE, Random Forest, SHAP Waterfall), règles comportementales SOC, API FastAPI sécurisée (X-API-Key, Rate Limit) et conformité CNDP Loi 09-08 (SHA-256).",
    technologies: ['Python', 'FastAPI', 'Scikit-Learn', 'SHAP / XAI', 'C# .NET 8 (WPF)', 'Docker', 'Loi 09-08'],
    image: '/images/project-fraudshield.png',
    githubLink: 'https://github.com/tahaidrissi20062006/credit-card-fraud-detection',
    icon: ShieldCheck,
    color: 'from-emerald-500 to-teal-600',
    gradientBg: 'from-emerald-500/15 to-teal-600/15',
    featured: true,
  },
  {
    id: 4,
    title: "L'Époque — Magazine Numérique",
    badge: 'Full-Stack Web • En ligne',
    description:
      "Plateforme web de magazine numérique complète avec gestion des rôles (administrateur et utilisateurs), publication d'articles par catégories, commentaires, listes de lecture et tableau de bord analytique.",
    technologies: ['Laravel', 'PHP', 'MySQL', 'Docker', 'Tailwind CSS'],
    image: '/images/project-magazine.jpg',
    urlLink: 'https://magazine-numerique-six.vercel.app/',
    icon: BookOpen,
    color: 'from-amber-500 to-rose-500',
    gradientBg: 'from-amber-500/10 to-rose-500/10',
  },
  {
    id: 5,
    title: 'Application Web de Réservation de Coworking',
    description:
      "Conception et développement d'une plateforme web dynamique pour la gestion automatisée des réservations d'espaces de travail, basée sur une architecture robuste en couches.",
    technologies: ['C#', 'ASP.NET MVC', 'SQL Server', 'Architecture N-Tiers'],
    image: '/images/project-coworking.jpg',
    pdfLink: '/images/coworking-project.pdf',
    icon: Globe,
    color: 'from-purple-500 to-pink-500',
    gradientBg: 'from-purple-500/10 to-pink-500/10',
  },
  {
    id: 6,
    title: 'Système de Gestion de Parking',
    description:
      "Conception et développement d'une application desktop pour l'automatisation du suivi des entrées et sorties des véhicules. Interface graphique intuitive avec gestion en temps réel des places de parking.",
    technologies: ['C++', 'C++ Builder', 'MySQL'],
    image: '/images/project-parking.jpg',
    pdfLink: '/images/parking-project.pdf',
    icon: Layers,
    color: 'from-blue-500 to-cyan-500',
    gradientBg: 'from-blue-500/10 to-cyan-500/10',
  },
  {
    id: 7,
    title: 'Projets Réseaux & Analyse de Trafic',
    description:
      "Conception de topologies réseau complexes et simulation de protocoles (VLAN, OSPF, routage). Mise en place d'infrastructures réseau virtuelles avec analyse de trafic et diagnostic.",
    technologies: ['Cisco Packet Tracer', 'Wireshark', 'TCP/IP', 'OSPF'],
    image: '/images/project-network.jpg',
    pdfLink: '/images/network-project.pdf',
    icon: Network,
    color: 'from-teal-500 to-green-500',
    gradientBg: 'from-teal-500/10 to-green-500/10',
  },
  {
    id: 8,
    title: 'Portfolio Spatial 3D',
    description:
      "Ce portfolio interactif que vous explorez actuellement. Conception et développement d'une expérience web immersive avec effets 3D WebGL et animations fluides.",
    technologies: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
    image: '/images/project-portfolio.jpg',
    githubLink: 'https://github.com/tahaidrissi20062006/portfolio-website',
    pdfLink: '/images/cv-professionnel.pdf',
    icon: Code2,
    color: 'from-orange-500 to-red-500',
    gradientBg: 'from-orange-500/10 to-red-500/10',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen py-24 px-6"
      style={{
        background: 'linear-gradient(180deg, #080c20 0%, #0a0e27 50%, #0c1025 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-accent-cyan text-sm font-medium uppercase tracking-widest"
          >
            Réalisations & Ingénierie
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4"
          >
            Mes <span className="text-gradient">Projets</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Une sélection de projets phares en Intelligence Artificielle, Data Science,
            Cybersécurité et développement Full-Stack.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: (index % 2) * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative glass-panel rounded-2xl overflow-hidden transition-all duration-500 flex flex-col ${
                project.featured
                  ? 'border-accent-cyan/25 hover:border-accent-cyan/50'
                  : 'hover:border-white/20'
              }`}
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradientBg} opacity-60`}
                />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/20 to-transparent" />

                {/* Icon Badge */}
                <div
                  className={`absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}
                >
                  <project.icon className="w-5 h-5 text-white" />
                </div>

                {/* Category / Status Pill */}
                {project.badge && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0a0e27]/85 backdrop-blur-md border border-white/15 text-xs font-medium text-slate-200 flex items-center gap-1.5">
                    {project.featured && <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />}
                    <span>{project.badge}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>

                  {/* Key Engineering Metric Banner */}
                  {project.highlightMetric && (
                    <div className="mb-3 px-3 py-1.5 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-medium">
                      {project.highlightMetric}
                    </div>
                  )}

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-5 pt-3 border-t border-white/5">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-accent-cyan transition-colors group/btn"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code GitHub</span>
                    </a>
                  )}
                  {project.urlLink && (
                    <a
                      href={project.urlLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-accent-cyan hover:text-white transition-colors group/btn"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Démo en ligne</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  )}
                  {project.pdfLink && (
                    <a
                      href={project.pdfLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-accent-cyan hover:text-white transition-colors group/btn"
                    >
                      <span>Voir le dossier</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              </div>

              {/* Glow Effect on Hover */}
              <div
                className={`absolute -inset-px rounded-2xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}