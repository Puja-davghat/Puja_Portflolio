import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';

export const Experience = ({ experience = [] }) => {
  return (
    <section id="experience" className="py-20 md:py-28 relative bg-slate-50/50 dark:bg-surface-darker/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Experience & Activities
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Internships, startup incubation team memberships, and hands-on software development initiatives.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="mt-16 max-w-3xl mx-auto relative">
          {/* Vertical central timeline line */}
          <div className="absolute left-4 sm:left-6 top-3 bottom-3 w-0.5 bg-gradient-to-b from-brand-600 via-accent-cyan to-brand-300 dark:from-brand-500 dark:via-accent-cyan dark:to-slate-800" />

          <div className="space-y-12">
            {experience.map((item, idx) => (
              <motion.div
                key={item._id || idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pl-12 sm:pl-16 group"
              >
                {/* Node icon pill on timeline */}
                <div className="absolute left-1.5 sm:left-3.5 top-1.5 -translate-x-1/2 w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center ring-4 ring-white dark:ring-surface-darker shadow-md group-hover:scale-110 transition-transform">
                  <Briefcase className="w-3 h-3" />
                </div>

                {/* Timeline Card */}
                <div className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/40 transition-all duration-200 hover:shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-200/60 dark:border-slate-800/80">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900 dark:text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mt-0.5">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">
                        <Calendar className="w-3 h-3 text-brand-500" />
                        {item.startDate} – {item.endDate || 'Present'}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 px-2 py-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  {item.responsibilities && item.responsibilities.length > 0 && (
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
