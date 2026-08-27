import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Database, 
  Terminal, 
  Code2, 
  Zap, 
  Server,
  Layout
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillItem } from '../types/portfolio';
import { soundFx } from '../utils/audio';

interface TechStackProps {
  isDark?: boolean;
}

export const TechStack: React.FC<TechStackProps> = () => {
  const [activeCategory, setActiveCategory] = useState<string>('backend');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const selectedCategoryObj = SKILL_CATEGORIES.find((cat) => cat.id === activeCategory) || SKILL_CATEGORIES[0];

  const marqueeSkills = [
    "C#", "ASP.Net Core", "Java", "Spring Boot", "React.js", "Next.js", "TypeScript", 
    "SQL Server", "MySQL", "MongoDB", "Hibernate", "Node.js", "Express.js", 
    "Framer Motion", "Tailwind CSS", "Git", "Postman", "Vite.js"
  ];

  return (
    <section id="stack" className="relative py-28 bg-slate-100/60 dark:bg-dark-900/40 border-t border-b border-slate-200/80 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>03 // Technical Arsenal &amp; Hierarchy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Structured full-stack engineering proficiency.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Grouped by enterprise backend architecture, database systems, modern frontend development, and verified tools.
          </p>
        </motion.div>

        {/* Animated Marquee Strip */}
        <div className="mb-14 relative overflow-hidden py-3 bg-white dark:bg-dark-950/60 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="flex w-max animate-marquee space-x-8 text-xs font-mono text-slate-600 dark:text-slate-400 font-medium">
            {marqueeSkills.concat(marqueeSkills).map((name, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"></span>
                <span className="text-slate-800 dark:text-slate-300 font-semibold">{name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 mb-12">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundFx.playClick(700);
                  setActiveCategory(cat.id);
                  setHoveredSkill(null);
                }}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 scale-105'
                    : 'bg-white dark:bg-dark-950/60 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none'
                }`}
              >
                {cat.id === 'backend' && <Server className="w-3.5 h-3.5" />}
                {cat.id === 'frontend' && <Layout className="w-3.5 h-3.5" />}
                {cat.id === 'databases' && <Database className="w-3.5 h-3.5" />}
                {cat.id === 'tools' && <Terminal className="w-3.5 h-3.5" />}
                <span>{cat.title.split('&')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Matrix & Live Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Skills Grid */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {selectedCategoryObj.skills.map((skill, idx) => {
                  const isHovered = hoveredSkill?.name === skill.name;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      onMouseEnter={() => {
                        soundFx.playClick(1000 + idx * 40);
                        setHoveredSkill(skill);
                      }}
                      className={`group p-5 rounded-2xl transition-all duration-200 cursor-pointer ${
                        isHovered
                          ? 'bg-white dark:bg-dark-950 border-2 border-indigo-600 dark:border-indigo-500 shadow-xl shadow-indigo-500/10'
                          : 'bg-white dark:bg-dark-950/70 border border-slate-200 dark:border-white/5 hover:border-indigo-400/50 shadow-sm dark:shadow-none'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 font-mono font-bold text-xs">
                            &lt;/&gt;
                          </div>
                          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {skill.name}
                          </h3>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-white/5 text-[10px] font-mono text-indigo-700 dark:text-cyan-400 border border-indigo-200 dark:border-white/5 font-semibold">
                          {skill.proficiencyLevel}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {skill.productionUsage}
                      </p>

                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 dark:border-white/5 text-[11px] font-mono text-slate-500">
                        <span className="text-indigo-600 dark:text-slate-400 font-medium">{skill.tier}</span>
                        <span className="text-slate-700 dark:text-slate-300">{skill.experienceYears}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Live Skill Inspector Panel */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="p-6 rounded-3xl bg-white dark:bg-dark-950/90 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-2xl space-y-4 font-mono">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  // Skill Telemetry Inspector
                </span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/20 font-bold">
                  VERIFIED
                </span>
              </div>

              {hoveredSkill ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block">Technology</span>
                    <h4 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                      {hoveredSkill.name}
                    </h4>
                    <span className="text-xs text-cyan-600 dark:text-cyan-400 font-semibold">{hoveredSkill.category}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-dark-900/80 border border-slate-200/80 dark:border-white/5 space-y-1">
                    <span className="text-[10px] uppercase text-slate-500 block font-semibold">Production Application</span>
                    <p className="text-xs text-slate-800 dark:text-slate-300 leading-relaxed font-sans">
                      {hoveredSkill.productionUsage}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/5">
                      <span className="text-[10px] text-slate-500 block">Tier</span>
                      <span className="text-slate-900 dark:text-white font-semibold">{hoveredSkill.tier}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/5">
                      <span className="text-[10px] text-slate-500 block">Experience</span>
                      <span className="text-slate-900 dark:text-white font-semibold">{hoveredSkill.experienceYears}</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="py-12 text-center text-slate-500 space-y-2">
                  <Code2 className="w-8 h-8 mx-auto text-indigo-500/50 dark:text-indigo-400/50 animate-pulse" />
                  <p className="text-xs">Hover over any technology on the left to inspect real-world production application context and verified usage.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
