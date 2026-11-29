import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from './data/portfolio-data';

const Education: React.FC = () => (
  <section id="education" className="py-24 bg-slate-900/20">
    <div className="container mx-auto px-6 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Education
        </h2>
        <div className="w-20 h-1.5 bg-brand-blue rounded-full" />
      </motion.div>

      <div className="space-y-6">
        {EDUCATION.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 md:p-8 rounded-2xl hover:border-brand-blue/40 transition-all"
          >
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="p-3.5 rounded-xl bg-brand-blue/10 text-brand-blue shrink-0">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {edu.degree}
                </h3>
                <p className="text-brand-cyan font-medium mb-1">
                  Specialization: {edu.specialization}
                </p>
                <p className="text-slate-300 mb-3">{edu.institution}</p>
                <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-brand-blue/10 text-brand-blue border border-brand-blue/30">
                  {edu.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
