import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight } from 'lucide-react';
import { PROJECTS, PERSONAL } from './data/portfolio-data';

const statusBadge: Record<string, string> = {
  'Working Prototype':
    'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'In Development': 'bg-amber-500/10 text-amber-400 border-amber-500/30',
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-black/40 -z-20" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Featured Projects
            </h2>
            <div className="w-20 h-1.5 bg-brand-cyan rounded-full" />
          </div>
          <a
            href={PERSONAL.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white flex items-center gap-2 hover:underline"
          >
            <Github size={18} />
            View GitHub Profile <ExternalLink size={16} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="glass-card rounded-2xl p-6 group flex flex-col h-full hover:border-brand-cyan/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]"
            >
              {/* Status & Domain */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full border ${
                    statusBadge[project.status] ??
                    'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {project.status}
                </span>
                <span className="text-xs text-slate-400">{project.domain}</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-brand-cyan transition-colors">
                {project.title}
              </h3>
              <p className="text-brand-blue text-sm font-medium mb-3">
                {project.tagline}
              </p>
              <p className="text-slate-300 text-sm mb-5 flex-1 leading-relaxed">
                {project.description}
              </p>

              {/* Implemented Features */}
              {project.features && (
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Features
                  </p>
                  <ul className="space-y-1.5">
                    {project.features.map((f, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-300 flex items-start gap-1.5"
                      >
                        <ChevronRight
                          size={14}
                          className="text-brand-cyan mt-0.5 shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Planned Features */}
              {project.plannedFeatures && (
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Planned Direction
                  </p>
                  <ul className="space-y-1.5">
                    {project.plannedFeatures.map((f, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-400 flex items-start gap-1.5"
                      >
                        <ChevronRight
                          size={14}
                          className="text-slate-500 mt-0.5 shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Technologies */}
              {project.technologies && (
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {project.technologies.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Links — only rendered when real URLs exist */}
              {(project.githubUrl || project.demoUrl) && (
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-brand-cyan transition-colors flex items-center gap-1.5 text-sm"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-brand-cyan transition-colors flex items-center gap-1.5 text-sm"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
