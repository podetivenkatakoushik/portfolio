import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Users, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS } from './data/portfolio-data';

const cfg: Record<string, { Icon: React.FC<{ size?: number }>; color: string }> = {
  award: { Icon: Trophy, color: 'bg-amber-500/10 text-amber-400' },
  milestone: { Icon: Target, color: 'bg-brand-cyan/10 text-brand-cyan' },
  participation: { Icon: Users, color: 'bg-brand-blue/10 text-brand-blue' },
};

const Achievements: React.FC = () => (
  <section id="achievements" className="py-24 relative">
    <div className="container mx-auto px-6 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Achievements &amp; Activities
        </h2>
        <div className="w-20 h-1.5 bg-brand-cyan rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((item, idx) => {
          const { Icon, color } = cfg[item.type] ?? cfg.participation;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-brand-blue/40 transition-all hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-lg shrink-0 ${color}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-sm mb-1">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-brand-cyan hover:underline mt-2 font-medium"
                    >
                      View Profile <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Achievements;
