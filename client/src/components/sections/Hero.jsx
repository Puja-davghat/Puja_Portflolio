import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, Github, Linkedin, Sparkles, Code2, Award, Briefcase, GraduationCap, BookOpen } from 'lucide-react';

export const Hero = ({ profile }) => {
  const typingOptions = profile?.typingTexts?.length
    ? profile.typingTexts
    : ['Full-Stack Developer', 'React & Node.js Specialist', 'Computer Engineering Student'];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = typingOptions[currentTextIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        if (currentText === word) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % typingOptions.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, typingOptions]);

  const stats = [
    {
      icon: <Code2 className="w-5 h-5 text-brand-500" />,
      label: 'Projects Built',
      value: `${profile?.stats?.projectsCount || 6}+`
    },
    {
      icon: <BookOpen className="w-5 h-5 text-purple-500" />,
      label: 'Research Papers',
      value: `${profile?.stats?.publicationsCount || 2} Published`
    },
    {
      icon: <Award className="w-5 h-5 text-amber-500" />,
      label: 'Certifications',
      value: `${profile?.stats?.certificatesCount || 4} Verified`
    },
    {
      icon: <Briefcase className="w-5 h-5 text-accent-cyan" />,
      label: 'Internship Completed',
      value: '1 at Sumago'
    },
    {
      icon: <GraduationCap className="w-5 h-5 text-emerald-500" />,
      label: 'Diploma Score',
      value: profile?.stats?.diplomaScore || '89.88%'
    },
    {
      icon: <Award className="w-5 h-5 text-indigo-500" />,
      label: 'DYPCOEI Incubation',
      value: 'Active Member'
    }
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid-pattern">
      {/* Background radial highlight glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{profile?.availabilityText || 'Open to internships and junior roles'}</span>
            </div>

            {/* Intro & Name */}
            <div>
              <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400">
                Hi, I'm <span className="text-slate-900 dark:text-white font-semibold">Puja Davghat</span>
              </p>
              <h1 className="mt-2 text-3xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Full-Stack Developer building{' '}
                <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan bg-clip-text text-transparent">
                  practical digital experiences.
                </span>
              </h1>
            </div>

            {/* Dynamic Typewriter text */}
            <div className="h-8 flex items-center justify-center lg:justify-start gap-2 text-base sm:text-xl font-medium text-slate-700 dark:text-slate-300">
              <span className="text-slate-400">I am a</span>
              <span className="text-brand-600 dark:text-brand-400 font-semibold">{currentText}</span>
              <span className="w-0.5 h-5 bg-brand-500 animate-pulse" />
            </div>

            {/* Subtext */}
            <p className="max-w-2xl text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              {profile?.summary ||
                'I turn ideas into functional web applications through clean frontend interfaces, reliable backend systems and thoughtful user experiences.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={profile?.resumeUrl || "/resume.pdf"}
                download="Puja_Davghat_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border border-slate-300 dark:border-slate-700 hover:border-brand-500/50 bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 hover:-translate-y-0.5 shadow-xs transition-all duration-200"
              >
                <FileText className="w-4 h-4 text-brand-500" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border border-transparent hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons row */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-3 text-slate-500 dark:text-slate-400">
              <span className="text-xs uppercase tracking-wider font-semibold">Connect:</span>
              <a
                href={profile?.github || 'https://github.com/Puja-davghat'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile?.linkedin || 'https://linkedin.com/in/puja-davghat'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile?.email || 'davghatpooja@gmail.com'}`}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Send direct email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Profile Card / Avatar Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-accent-cyan opacity-35 group-hover:opacity-70 blur-xl transition duration-500" />
              <div className="relative glass-card rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden text-center">
                {/* Large Portrait Photo Frame */}
                <div className="w-56 h-72 sm:w-64 sm:h-80 mx-auto rounded-2xl bg-gradient-to-tr from-brand-500 via-indigo-600 to-accent-cyan p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-[14px] bg-slate-900 overflow-hidden relative group/img">
                    <img
                      src={profile?.photoUrl || '/puja-photo.jpg'}
                      alt="Puja Anil Davghat"
                      className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/puja-photo.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-center p-3">
                      <span className="text-[11px] text-white font-medium px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm">
                        Puja Davghat
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-5 font-heading font-bold text-xl text-slate-900 dark:text-white">
                  Puja Davghat
                </h3>
                <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
                  Computer Engineering @ DYPCOEI
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-center gap-1">
                  <span>📍</span> Pune, Maharashtra, India
                </p>

                <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-xs">
                  <div className="text-left">
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Focus</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">MERN & AI</span>
                  </div>
                  <div className="text-center">
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Incubation</span>
                    <span className="font-semibold text-brand-600 dark:text-brand-400 text-xs">Member</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Status</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-xs">Available</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stat Row with counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-200/60 dark:border-slate-800/80 hover:border-brand-500/30 transition-all hover:-translate-y-0.5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                  {stat.icon}
                </div>
                <div>
                  <div className="font-heading font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
