import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  FileText,
  ExternalLink,
  Download,
  Calendar,
  Users,
  Building,
  CheckCircle2,
  Sparkles,
  Search,
  Maximize2,
  X,
  Layers,
  Cpu
} from 'lucide-react';

export const Publications = ({ publications = [] }) => {
  const [activeModalPub, setActiveModalPub] = useState(null);

  return (
    <section id="publications" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/40">
      {/* Decorative gradient glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Scholarly Research</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight">
            Research Publications
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Academic papers published in peer-reviewed international journals, documenting research in AI, computer vision (CNN), virtual try-on technology, and predictive retail commerce.
          </p>
        </div>

        {/* Publications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {publications.map((paper, idx) => (
            <motion.article
              key={paper._id || idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group relative flex flex-col justify-between bg-white dark:bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-purple-500/40 transition-all duration-300"
            >
              <div>
                {/* Journal & Citation Banner */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/60 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                    <span>Peer-Reviewed Journal</span>
                  </div>

                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{paper.publicationDate}</span>
                  </span>
                </div>

                {/* Paper Title */}
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors leading-snug">
                  {paper.title}
                </h3>

                {/* Journal Meta */}
                <div className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-1">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {paper.journal}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    ISSN: <span className="font-mono font-medium">{paper.issn}</span> • {paper.volume}, {paper.issue} • Pages {paper.pages}
                  </p>
                </div>

                {/* Authors */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <Users className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-200">Authors: </span>
                    <span>{paper.authors.join(' • ')}</span>
                  </div>
                </div>

                {/* Abstract Preview */}
                <div className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Abstract
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">
                    {paper.abstract}
                  </p>
                </div>

                {/* Key Research Highlights */}
                {paper.keyHighlights && paper.keyHighlights.length > 0 && (
                  <div className="mt-5 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                      Key Highlights & Contributions
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {paper.keyHighlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Keywords */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {paper.keywords?.slice(0, 6).map((kw, kwIdx) => (
                    <span
                      key={kwIdx}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {kw}
                    </span>
                  ))}
                  {paper.keywords?.length > 6 && (
                    <span className="px-2 py-1 rounded-lg text-[11px] font-medium text-slate-400">
                      +{paper.keywords.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalPub(paper)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Read Full Paper Details</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-sm transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View PDF</span>
                  </a>

                  <a
                    href={paper.pdfUrl}
                    download
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                    title="Download Published PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal / Paper Detail Viewer */}
      <AnimatePresence>
        {activeModalPub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalPub(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
            >
              {/* Modal Header */}
              <div className="p-5 sm:p-6 border-b border-slate-200/80 dark:border-slate-800 flex items-start justify-between bg-slate-50/50 dark:bg-slate-800/40">
                <div className="pr-4">
                  <span className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400">
                    {activeModalPub.journal} • {activeModalPub.publicationDate}
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold font-heading text-slate-900 dark:text-white leading-tight">
                    {activeModalPub.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    ISSN: {activeModalPub.issn} | {activeModalPub.volume}, {activeModalPub.issue} | Pages: {activeModalPub.pages}
                  </p>
                </div>

                <button
                  onClick={() => setActiveModalPub(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-5 sm:p-6 space-y-6 text-xs sm:text-sm">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Research Abstract
                  </h4>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800">
                    {activeModalPub.abstract}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Author Affiliations
                  </h4>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white mb-1">
                      {activeModalPub.authors.join(' • ')}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {activeModalPub.department}
                    </p>
                  </div>
                </div>

                {activeModalPub.keyHighlights?.length > 0 && (
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">
                      Key Research Contributions & Novelty
                    </h4>
                    <div className="space-y-2">
                      {activeModalPub.keyHighlights.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/50 dark:border-purple-900/30">
                          <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-200">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Indexed Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalPub.keywords?.map((kw, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
                <a
                  href={activeModalPub.journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-500 hover:text-purple-600 flex items-center gap-1 font-medium"
                >
                  <span>Journal Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href={activeModalPub.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={activeModalPub.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-sm transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Full PDF</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
