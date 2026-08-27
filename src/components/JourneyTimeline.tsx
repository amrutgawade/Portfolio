import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GitBranch, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2,
  Clock
} from 'lucide-react';
import { TIMELINE_DATA } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface JourneyTimelineProps {
  isDark?: boolean;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  return (
    <section id="journey" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-3 mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono">
            <GitBranch className="w-3.5 h-3.5" />
            <span>02 // Verified Career Progression</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Professional journey &amp; technical evolution.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            A chronological timeline of my engineering roles at Health India TPA Services Pvt. Ltd., Alphonsol, FreakDevs, and academic milestones at Mumbai University and MSBTE.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Center Track Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-indigo-500 via-cyan-500 to-indigo-500/20"></div>

          <div className="space-y-12 md:space-y-16">
            {TIMELINE_DATA.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isSelected = selectedMilestone === idx;

              // Parse date range and experience duration tag
              const tagMatch = milestone.period.match(/^(.*?)\s*\((.*?)\)$/);
              const dateRange = tagMatch ? tagMatch[1] : milestone.period;
              const experienceTag = tagMatch ? tagMatch[2] : null;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left or Right Card Content */}
                  <div className="w-full md:w-1/2">
                    <div
                      onClick={() => {
                        soundFx.playClick(650 + idx * 50);
                        setSelectedMilestone(idx);
                      }}
                      className={`group cursor-pointer p-6 sm:p-7 rounded-3xl transition-all duration-300 ${
                        isSelected
                          ? 'bg-white dark:bg-dark-950/90 border-2 border-indigo-600 dark:border-indigo-500 shadow-xl shadow-indigo-500/10'
                          : 'bg-white/80 dark:bg-dark-950/60 border border-slate-200 dark:border-white/10 hover:border-indigo-500/50 shadow-sm dark:shadow-none'
                      }`}
                    >
                      {/* Card Header Info with Distinct Date Range & Experience Calculation */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-dark-900 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200">
                            <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            {dateRange}
                          </span>

                          {experienceTag && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wide bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 shadow-xs">
                              <Clock className="w-3 h-3" />
                              {experienceTag}
                            </span>
                          )}
                        </div>

                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {milestone.location}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {milestone.role}
                      </h3>

                      <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
                        {milestone.organization}
                      </p>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        {milestone.description}
                      </p>

                      {/* Key Achievements Bullet Points */}
                      <div className="space-y-2 mb-5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block">
                          Key Deliverables &amp; Responsibilities:
                        </span>
                        {milestone.achievements.map((item, aIdx) => (
                          <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-white/5">
                        {milestone.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-dark-900/80 border border-slate-200/80 dark:border-white/5 text-[11px] font-mono text-slate-700 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-slate-200 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Node Marker */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-dark-950 border-2 border-indigo-600 dark:border-indigo-500 shadow-md shadow-indigo-500/30 z-20 group-hover:scale-110 transition-transform">
                    {milestone.type === 'education' ? (
                      <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    ) : milestone.type === 'experience' ? (
                      <Briefcase className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    ) : (
                      <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </div>

                  {/* Empty Spacer Column for layout symmetry */}
                  <div className="hidden md:block w-1/2"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
