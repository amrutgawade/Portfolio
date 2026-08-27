import React from 'react';
import { Radio, Zap, Target, Laptop } from 'lucide-react';
import { NOW_DATA } from '../data/portfolioData';

interface NowSectionProps {
  isDark?: boolean;
}

export const NowSection: React.FC<NowSectionProps> = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-dark-950/90 border border-slate-200/90 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-2xl space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                  Currently Engineering &amp; Exploring
                </h3>
                <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold">
                  Live Radar // Active Focus &amp; Technical Interests
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Updated Frequently</span>
            </div>
          </div>

          {/* Grid of Now items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NOW_DATA.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 space-y-3 hover:border-indigo-500/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20">
                    {item.status}
                  </span>
                  {idx === 0 && <Zap className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />}
                  {idx === 1 && <Laptop className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                  {idx === 2 && <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                </div>

                <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {item.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-white dark:bg-dark-950 text-[10px] font-mono text-slate-700 dark:text-slate-400 border border-slate-200 dark:border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
