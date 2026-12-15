import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, type LucideIcon } from 'lucide-react';

interface TimelineItem {
  id: number;
  type: 'experience' | 'education';
  badge: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights?: string[];
  icon: LucideIcon;
  color: string;
}

const PARCOURS_DATA: TimelineItem[] = [
  {
    id: 1,
    type: 'experience',
    badge: 'Stage Technique',
    title: 'Développeur Full-Stack (Stage)',
    organization:
      "Ministère de l'Aménagement du Territoire National, de l'Urbanisme, de l'Habitat et de la Politique de la Ville",
    location: 'Division des Systèmes d’Information • Hay Riad, Rabat',
    period: 'Juin 2026 – Juillet 2026',
    description:
      "Conception, modélisation UML et développement d'une application web complète de Gestion des Archives et Documents numériques au sein de la DSI.",
    highlights: ['Laravel', 'React', 'MinIO', 'Docker', 'UML'],
    icon: Briefcase,
    color: 'from-accent-cyan to-blue-500',
  },
  {
    id: 2,
    type: 'education',
    badge: 'Spécialisation IA',
    title: "Cycle d'Ingénieur en Génie Informatique (CI2) — Option IA",
    organization: "ISMAGI — Institut Supérieur de Management et d'Ingénierie",
    location: 'Hay Riad, Rabat',
    period: '2025 – Présent',
    description:
      "Spécialisation en Intelligence Artificielle & Data Science : Machine Learning, Deep Learning, LLM/RAG, explicabilité XAI, systèmes distribués, génie logiciel et administration réseau.",
    highlights: ['Intelligence Artificielle', 'Machine Learning & XAI', 'Génie Logiciel', 'Systèmes Distribués'],
    icon: GraduationCap,
    color: 'from-accent-purple to-pink-500',
  },
  {
    id: 3,
    type: 'education',
    badge: 'Classes Préparatoires',
    title: 'Classes Préparatoires Intégrées',
    organization: "ISMAGI — Institut Supérieur de Management et d'Ingénierie",
    location: 'Hay Riad, Rabat',
    period: '2023 – 2025',
    description:
      "Acquisition des bases scientifiques et techniques en algorithmique, structures de données, programmation orientée objet, mathématiques appliquées et architecture des ordinateurs.",
    highlights: ['Algorithmique', 'C / C++', 'Mathématiques', 'Architecture'],
    icon: GraduationCap,
    color: 'from-emerald-500 to-teal-500',
  },
];

export default function Parcours() {
  return (
    <section
      id="parcours"
      className="relative py-24 px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a0e27 0%, #090d24 50%, #080c20 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-accent-cyan text-sm font-medium uppercase tracking-widest"
          >
            Expérience & Formation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4"
          >
            Mon <span className="text-gradient">Parcours</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Mon cheminement académique en ingénierie informatique et mon expérience pratique en développement logiciel.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Gradient Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan via-accent-purple to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {PARCOURS_DATA.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Icon */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg ring-4 ring-[#0a0e27]`}
                    >
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Spacer for Desktop Alternating Layout */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card */}
                  <div
                    className={`w-full pl-16 md:pl-0 md:w-1/2 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="glass-panel rounded-2xl p-6 hover:border-white/20 transition-all duration-500 group">
                      {/* Top Meta: Badge & Date */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${item.color} text-white`}
                        >
                          {item.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                          {item.period}
                        </span>
                      </div>

                      {/* Title & Organization */}
                      <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-accent-cyan transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-300 mb-2">
                        {item.organization}
                      </p>

                      {/* Location */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
                        <MapPin className="w-3.5 h-3.5 text-accent-purple flex-shrink-0" />
                        <span>{item.location}</span>
                      </div>

                      {/* Description */}
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Tags */}
                      {item.highlights && (
                        <div className="flex flex-wrap gap-2">
                          {item.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}