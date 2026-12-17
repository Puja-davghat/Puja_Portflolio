import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Calendar,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Maximize2,
  X,
  FileCheck,
  Building,
  Sparkles,
  Download,
  ShieldCheck
} from 'lucide-react';

export const Certificates = ({ certificates = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalCert, setActiveModalCert] = useState(null);

  const categories = [
    'All',
    'Scholarship & Mentoring',
    'Engineering & Incubation',
    'Hackathons & Competitions'
  ];

  const filteredCertificates =
    selectedCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === selectedCategory);

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-surface-light dark:bg-surface-dark">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Honors & Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight">
            Recognitions & Achievements
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Official certifications received for excellence in residential summer schools, software incubation, hackathons, and rigorous technical capacity building.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20 font-semibold'
                    : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60'
                }`}
              >
                {cat}
                {cat === 'All'
                  ? ` (${certificates.length})`
                  : ` (${certificates.filter((c) => c.category === cat).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence>
            {filteredCertificates.map((cert) => (
              <motion.div
                key={cert._id || cert.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-brand-500/40 transition-all duration-300 overflow-hidden"
              >
                {/* Certificate Preview Banner / Image with Hover Overlay */}
                <div
                  className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800/60 overflow-hidden cursor-pointer"
                  onClick={() => setActiveModalCert(cert)}
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Award Type Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-semibold bg-white/90 dark:bg-slate-900/90 text-brand-600 dark:text-brand-300 backdrop-blur-md shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
                      {cert.awardType}
                    </span>
                  </div>

                  {/* Inspect Button in Top Right */}
                  <div className="absolute top-3 right-3 opacity-90 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalCert(cert);
                      }}
                      className="p-2 rounded-xl bg-slate-900/70 hover:bg-brand-600 text-white backdrop-blur-md transition-colors shadow-md"
                      title="Inspect full certificate"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Overlay Bottom Title info */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] font-medium text-brand-300 uppercase tracking-wide block drop-shadow">
                      {cert.program || cert.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white drop-shadow-md line-clamp-1">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Certificate Content Body */}
                <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Issuer & Location meta */}
                    <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                        <Building className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span>{cert.issuer}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{cert.issueDate}</span>
                      </div>
                      {cert.location && (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{cert.location}</span>
                        </div>
                      )}
                    </div>

                    {/* Recognition Scope Description */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4">
                      {cert.description}
                    </p>

                    {/* Signatory Highlight */}
                    {cert.signatories && cert.signatories.length > 0 && (
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800 mb-4 text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-2">
                        <FileCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-200">Endorsed by: </span>
                          <span>{cert.signatories.join(' • ')}</span>
                        </div>
                      </div>
                    )}

                    {/* Skill / Focus Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {cert.tags?.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action footer */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified Recipient
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveModalCert(cert)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / High-Resolution Certificate Modal */}
      <AnimatePresence>
        {activeModalCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalCert(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
            >
              {/* Modal Header */}
              <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 dark:text-white leading-tight">
                      {activeModalCert.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {activeModalCert.issuer} • {activeModalCert.issueDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeModalCert.imageUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Download original certificate"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setActiveModalCert(null)}
                    className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    aria-label="Close dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Content: Image Display & Details */}
              <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
                {/* Full Resolution Certificate Image Frame */}
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950/5 dark:bg-slate-950/40 p-2 sm:p-3 flex justify-center items-center">
                  <img
                    src={activeModalCert.imageUrl}
                    alt={activeModalCert.title}
                    className="w-full max-h-[55vh] object-contain rounded-lg shadow-md"
                  />
                </div>

                {/* Details Breakdown Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase block mb-1">
                      Awarded To
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                      {activeModalCert.recipient}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase block mb-1">
                      Program / Initiative
                    </span>
                    <span className="font-semibold text-brand-600 dark:text-brand-400">
                      {activeModalCert.program || activeModalCert.category}
                    </span>
                  </div>
                </div>

                {/* Full Description & Signatories */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase block mb-1.5">
                    Citation & Scope
                  </span>
                  {activeModalCert.description}
                </div>

                {activeModalCert.signatories?.length > 0 && (
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Authorized Signatories: </span>
                    {activeModalCert.signatories.join(' | ')}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-200/80 dark:border-slate-800 flex justify-end gap-3 bg-slate-50/50 dark:bg-slate-800/30">
                <a
                  href={activeModalCert.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 shadow-sm transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full Resolution</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
