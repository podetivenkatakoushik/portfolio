import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ChevronRight } from 'lucide-react';
import { RESEARCH } from './data/portfolio-data';

const statusBadge: Record<string, string> = {
  Concept: 'bg-brand-blue/10 text-brand-blue border-brand-blue/30',
  'Research Concept': 'bg-purple-500/10 text-purple-400 border-purple-500/30',
};

const Research: React.FC = () => (
  <section id="research" className="py-24 relative">
    <div className="container mx-auto px-6 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Research &amp; Innovation
        </h2>
        <div className="w-20 h-1.5 bg-brand-blue rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {RESEARCH.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            className="glass-card rounded-2xl p-6 hover:border-brand-blue/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full border ${
                  statusBadge[item.status] ??
                  'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {item.status}
              </span>
              <Lightbulb size={20} className="text-brand-cyan/70" />
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
            <p className="text-brand-cyan text-sm font-medium mb-3">
              {item.tagline}
            </p>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              {item.description}
            </p>

            {item.plannedFeatures && (
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Research Direction
                </p>
                <ul className="space-y-1.5">
                  {item.plannedFeatures.map((f, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-300 flex items-start gap-1.5"
                    >
                      <ChevronRight
                        size={14}
                        className="text-brand-blue mt-0.5 shrink-0"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Research;
