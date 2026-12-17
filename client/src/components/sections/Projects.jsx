import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Clock, Info, CheckCircle2, Terminal } from 'lucide-react';
import { ProjectModal } from './ProjectModal';

export const Projects = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categoryLabels = {
    all: 'All Projects',
    fullstack: 'Full-Stack',
    ecommerce: 'E-Commerce',
    ai: 'AI & Systems'
  };

  const projectCategories = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
  const filterTabs = [
    { label: 'All Projects', value: 'all' },
    ...projectCategories.map((cat) => ({
      label: categoryLabels[cat] || (cat.charAt(0).toUpperCase() + cat.slice(1)),
      value: cat
    }))
  ];

  const activeCategory = filterTabs.some((t) => t.value === selectedCategory)
    ? selectedCategory
    : 'all';

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Projects & Case Studies
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Real deployed web platforms and applications built across the full stack with modern design systems and scalable backend architectures.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setSelectedCategory(tab.value)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                    : 'glass-panel text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => {
              const isRender = project.liveUrl?.includes('onrender.com');
              const isLive = project.status === 'live' && project.liveUrl;

              return (
                <motion.div
                  key={project._id || project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    {/* Visual Card Header / Mockup Frame */}
                    <div className="h-44 bg-gradient-to-br from-slate-100 via-slate-200 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-brand-950/40 relative p-5 flex flex-col justify-between overflow-hidden border-b border-slate-200/60 dark:border-slate-800/80">
                      {/* Ambient background blur */}
                      <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

                      <div className="flex items-center justify-between relative z-10">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-brand-600 dark:text-brand-400 shadow-2xs border border-white/20">
                          {project.category}
                        </span>

                        {project.status === 'coming-soon' ? (
                          <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                            Coming Soon
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Live Demo
                          </span>
                        )}
                      </div>

                      {/* Mockup Title Display */}
                      <div className="relative z-10">
                        <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                          <Terminal className="w-3.5 h-3.5" />
                          <span className="font-mono text-[11px] truncate">{project.slug}.web</span>
                        </div>
                        <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 space-y-4">
                      {/* One line pitch */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed min-h-[40px]">
                        {project.shortDescription}
                      </p>

                      {/* 3 to 4 Feature Bullets */}
                      {project.features && project.features.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                          {project.features.slice(0, 3).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech stack tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack?.slice(0, 4).map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack?.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] text-slate-400">
                            +{project.techStack.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Render note */}
                      {isRender && isLive && (
                        <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 text-[11px] text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>Free hosting. May take ~30s to wake up.</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-6 pt-0 border-t border-slate-200/50 dark:border-slate-800/50 mt-2 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 transition-colors"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}

                      {isLive ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-xs transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Coming soon</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Dialog */}
      <ProjectModal
        project={activeModalProject}
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
