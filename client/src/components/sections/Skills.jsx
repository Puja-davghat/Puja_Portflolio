import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Server, Database, Wrench, Binary, Sparkles } from 'lucide-react';
import {
  SiJavascript,
  SiPython,
  SiPhp,
  SiC,
  SiCplusplus,
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender
} from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { MdDevices } from 'react-icons/md';
import { TbApi, TbChartDots3 } from 'react-icons/tb';
import { LuBoxes, LuDatabase, LuBinary } from 'react-icons/lu';

// Icon resolver helper
const renderSkillIcon = (iconName) => {
  const iconMap = {
    SiJavascript: <SiJavascript className="w-5 h-5 text-amber-400" />,
    SiPython: <SiPython className="w-5 h-5 text-sky-400" />,
    SiPhp: <SiPhp className="w-5 h-5 text-indigo-400" />,
    FaJava: <FaJava className="w-5 h-5 text-red-500" />,
    SiC: <SiC className="w-5 h-5 text-blue-500" />,
    SiCplusplus: <SiCplusplus className="w-5 h-5 text-blue-600" />,
    SiReact: <SiReact className="w-5 h-5 text-cyan-400 animate-spin-slow" />,
    SiHtml5: <SiHtml5 className="w-5 h-5 text-orange-500" />,
    SiCss3: <FaCss3Alt className="w-5 h-5 text-blue-500" />,
    SiTailwindcss: <SiTailwindcss className="w-5 h-5 text-teal-400" />,
    SiBootstrap: <SiBootstrap className="w-5 h-5 text-purple-500" />,
    MdDevices: <MdDevices className="w-5 h-5 text-emerald-400" />,
    SiNodedotjs: <SiNodedotjs className="w-5 h-5 text-green-500" />,
    SiExpress: <SiExpress className="w-5 h-5 text-slate-400" />,
    SiDjango: <SiDjango className="w-5 h-5 text-emerald-600" />,
    TbApi: <TbApi className="w-5 h-5 text-brand-400" />,
    SiMongodb: <SiMongodb className="w-5 h-5 text-green-500" />,
    SiMysql: <SiMysql className="w-5 h-5 text-blue-500" />,
    SiPostgresql: <SiPostgresql className="w-5 h-5 text-sky-600" />,
    SiGit: <SiGit className="w-5 h-5 text-orange-600" />,
    SiGithub: <SiGithub className="w-5 h-5 text-slate-300" />,
    VscVscode: <VscVscode className="w-5 h-5 text-blue-500" />,
    SiPostman: <SiPostman className="w-5 h-5 text-orange-500" />,
    SiRender: <SiRender className="w-5 h-5 text-cyan-400" />,
    SiVercel: <SiVercel className="w-5 h-5 text-slate-200" />,
    TbChartDots3: <TbChartDots3 className="w-5 h-5 text-amber-500" />,
    LuBoxes: <LuBoxes className="w-5 h-5 text-brand-400" />,
    LuDatabase: <LuDatabase className="w-5 h-5 text-indigo-400" />,
    LuBinary: <LuBinary className="w-5 h-5 text-cyan-400" />
  };

  return iconMap[iconName] || <Code className="w-5 h-5 text-brand-500" />;
};

const categoryIcons = {
  Languages: <Code className="w-4 h-4 text-brand-500" />,
  Frontend: <Layout className="w-4 h-4 text-accent-cyan" />,
  Backend: <Server className="w-4 h-4 text-emerald-500" />,
  Databases: <Database className="w-4 h-4 text-indigo-400" />,
  'Tools & Platforms': <Wrench className="w-4 h-4 text-amber-500" />,
  'CS Fundamentals': <Binary className="w-4 h-4 text-purple-400" />
};

export const Skills = ({ skillsGrouped }) => {
  const categories = [
    'Languages',
    'Frontend',
    'Backend',
    'Databases',
    'Tools & Platforms',
    'CS Fundamentals'
  ];

  return (
    <section id="skills" className="py-20 md:py-28 relative bg-slate-50/50 dark:bg-surface-darker/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Proficiencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Skills & Technologies
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Categorized technical capabilities applied across frontend, backend, databases, and core computer science.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Skills Category Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, idx) => {
            const list = skillsGrouped?.[category] || [];
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/30 transition-all hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 dark:border-slate-800/80">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                        {categoryIcons[category]}
                      </div>
                      <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                        {category}
                      </h3>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {list.length} skills
                    </span>
                  </div>

                  {/* Skills badges */}
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {list.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-white dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-[1.03] transition-all duration-200 shadow-2xs"
                      >
                        <span className="shrink-0">{renderSkillIcon(skill.icon)}</span>
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
