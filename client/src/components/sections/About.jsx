import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Rocket, Zap, MapPin, Mail, Sparkles, CheckCircle2 } from 'lucide-react';

export const About = ({ profile }) => {
  const highlights = [
    {
      icon: <Layers className="w-5 h-5 text-brand-500" />,
      title: 'End-to-End Development',
      description:
        'Experienced in bridging responsive frontend UI with secure REST APIs, authentication, and database schemas.'
    },
    {
      icon: <Rocket className="w-5 h-5 text-accent-cyan" />,
      title: 'Real Deployed Projects',
      description:
        'Hands-on building and shipping real products like MealBook canteen manager and CityPulse urban guide on cloud platforms.'
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      title: 'Fast Learner & Adaptable',
      description:
        'Quick to master new frameworks, toolchains, and AI integrations with a high academic foundation (89.88% Diploma).'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Background & Mindset</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="w-12 h-1 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Content Box */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Story Paragraphs */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white">
              Engineering Practical Web Solutions
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              {profile?.about ||
                "I'm a Computer Engineering student and Full-Stack Developer who enjoys building practical, user-friendly web applications. I have hands-on experience with React.js, Node.js, MongoDB, MySQL, PHP, Python and Django, and I've built food-ordering platforms, a blogging system, an e-commerce app, a city-discovery platform and AI-powered features."}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              During my internship at <strong>SUMAGO INFOTECH</strong> I worked on frontend development, backend integration and API testing. As a member of the <strong>Incubation Center at D. Y. Patil College of Engineering & Innovation</strong>, I help build and deploy real-world software. My goal is to build scalable, efficient and intuitive digital products while continuously growing as a developer.
            </p>

            {/* Quick meta details */}
            <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>
                  <strong>Location:</strong> {profile?.location || 'Pune, Maharashtra, India'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-brand-500" />
                <span>
                  <strong>Email:</strong> {profile?.email || 'davghatpooja@gmail.com'}
                </span>
              </div>
            </div>
          </div>

          {/* 3 Highlight Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/40 transition-all hover:-translate-y-1 shadow-xs"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
