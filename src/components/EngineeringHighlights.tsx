import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  Server, 
  Database, 
  ShieldCheck, 
  Layers,
  CheckCircle2
} from 'lucide-react';
import { ENGINEERING_HIGHLIGHTS } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface EngineeringHighlightsProps {
  isDark?: boolean;
}

export const EngineeringHighlights: React.FC<EngineeringHighlightsProps> = () => {
  const [activeHighlightId, setActiveHighlightId] = useState<string>(ENGINEERING_HIGHLIGHTS[0].id);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const activeHighlight = ENGINEERING_HIGHLIGHTS.find((h) => h.id === activeHighlightId) || ENGINEERING_HIGHLIGHTS[0];

  const handleCopyCode = (code?: string) => {
    if (!code) return;
    soundFx.playClick(1000);
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="engineering" className="relative py-28 bg-slate-100/60 dark:bg-dark-900/40 border-t border-b border-slate-200/80 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-mono">
            <Code2 className="w-3.5 h-3.5" />
            <span>05 // Architectural Patterns &amp; Code Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Enterprise backend architecture &amp; database design.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Real code patterns and architectural systems drawn from my production work at Alphonsol and full-stack projects.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
          {ENGINEERING_HIGHLIGHTS.map((item) => {
            const isActive = activeHighlightId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundFx.playClick(700);
                  setActiveHighlightId(item.id);
                }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105'
                    : 'bg-white dark:bg-dark-950/60 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none'
                }`}
              >
                {item.icon === 'Server' && <Server className="w-3.5 h-3.5" />}
                {item.icon === 'Database' && <Database className="w-3.5 h-3.5" />}
                {item.icon === 'Shield' && <ShieldCheck className="w-3.5 h-3.5" />}
                {item.icon === 'Layers' && <Layers className="w-3.5 h-3.5" />}
                <span>{item.title.split('&')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Highlight Content & Interactive Code Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Conceptual Breakdown */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-950/80 border border-slate-200/90 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-2xl space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-700 dark:text-indigo-400 font-bold">
                Pattern Deep Dive
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                {activeHighlight.title}
              </h3>
              <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold">
                {activeHighlight.subtitle}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeHighlight.description}
            </p>

            {/* Bullet Points */}
            <div className="space-y-2.5 pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block">
                Key Architectural Tenets:
              </span>
              {activeHighlight.bulletPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-white/5">
              {activeHighlight.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-dark-900 text-[11px] font-mono text-slate-700 dark:text-slate-400 border border-slate-200/80 dark:border-white/5 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: High-Contrast Code Sandbox */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-slate-950 dark:bg-dark-950 border border-slate-800 dark:border-white/10 shadow-2xl shadow-slate-900/20 dark:shadow-black/60 overflow-hidden font-mono text-xs">
              {/* Code Sandbox Header */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 text-xs text-slate-400">
                    {activeHighlight.id}.snippet
                  </span>
                </div>

                <button
                  onClick={() => handleCopyCode(activeHighlight.codeSnippet)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-[11px] transition-colors"
                  title="Copy code snippet"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              {/* Code Preformatted Block */}
              <div className="p-6 overflow-x-auto text-slate-200 leading-relaxed text-xs max-h-[460px] scrollbar-thin">
                <pre>
                  <code>{activeHighlight.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
