import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, Building, Sparkles } from 'lucide-react';

export const Education = ({ education = [] }) => {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Education
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Formal foundations in computer engineering, polytechnic diploma, and science curricula.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Education Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {education.map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/40 transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <Calendar className="w-3 h-3 text-brand-500" />
                    {item.startYear} – {item.endYear}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.institution}</span>
                  </p>
                  {item.board && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Board / University: {item.board}
                    </p>
                  )}
                </div>
              </div>

              {/* Percentage Badge (respects showPercentage) */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">Score / Status</span>
                {item.showPercentage && item.percentage ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                    <Award className="w-3.5 h-3.5" />
                    {item.percentage}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {item.expected ? 'In Progress' : 'Completed'}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
