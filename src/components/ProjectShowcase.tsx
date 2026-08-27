import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  CheckCircle2, 
  ArrowUpRight, 
  Maximize2, 
  X, 
  AlertCircle, 
  Cpu, 
  Lock, 
  RotateCw, 
  ExternalLink
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { soundFx } from '../utils/audio';

interface ProjectShowcaseProps {
  isDark?: boolean;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  // Track reload keys for iframes
  const [iframeReloadKeys, setIframeReloadKeys] = useState<Record<number, number>>({});

  const categories = ['All', 'Full-Stack', 'Spring Boot', 'Frontend'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const openProjectModal = (project: Project) => {
    soundFx.playClick(900);
    setActiveModalProject(project);
  };

  const closeProjectModal = () => {
    soundFx.playClick(500);
    setActiveModalProject(null);
  };

  const reloadIframe = (projectId: number) => {
    soundFx.playClick(850);
    setIframeReloadKeys(prev => ({
      ...prev,
      [projectId]: (prev[projectId] || 0) + 1
    }));
  };

  const getCleanDomain = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
  };

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>04 // Verified Production Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Live products, client architectures &amp; full-stack systems.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Explore production web platforms with interactive live web previews, problem/solution breakdowns, measurable impact, and verified source code.
          </p>

          {/* Filter Categories */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundFx.playClick(750);
                  setSelectedCategory(cat);
                }}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 scale-105'
                    : 'bg-white dark:bg-dark-950/60 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Asymmetric Case Studies Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project, idx) => {
            const isReverse = idx % 2 !== 0;
            const hasLive = Boolean(project.liveUrl && project.liveUrl !== '#' && project.hasLivePreview);
            const reloadKey = iframeReloadKeys[project.id] || 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative rounded-3xl bg-white dark:bg-dark-950/80 border border-slate-200/90 dark:border-white/10 overflow-hidden shadow-lg shadow-slate-200/50 dark:shadow-2xl hover:border-indigo-500/50 transition-all duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10 ${
                  isReverse ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Left Project Visual Mockup / Live Preview Browser Window */}
                  <div className={`lg:col-span-6 relative rounded-2xl overflow-hidden bg-slate-900 dark:bg-dark-900 border border-slate-300 dark:border-white/15 shadow-xl ${
                    isReverse ? 'lg:order-2' : 'lg:order-1'
                  }`}>
                    {/* Sleek Browser Header Bar */}
                    <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-950/95 border-b border-slate-800 text-xs font-mono select-none">
                      {/* Window Dots */}
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                      </div>

                      {/* Address Bar Pill */}
                      {hasLive ? (
                        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 max-w-[200px] sm:max-w-[260px] truncate">
                          <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">{getCleanDomain(project.liveUrl!)}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                          <span>Local Production Archive</span>
                        </div>
                      )}

                      {/* Header Actions */}
                      <div className="flex items-center gap-1.5">
                        {hasLive ? (
                          <>
                            <button
                              onClick={() => reloadIframe(project.id)}
                              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                              title="Reload Live Site"
                              aria-label="Reload live preview"
                            >
                              <RotateCw className="w-3.5 h-3.5" />
                            </button>

                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                              title="Open live site in new tab"
                              aria-label="Open live site"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </>
                        ) : (
                          <span className="text-[10px] text-slate-500 font-mono">Archive</span>
                        )}
                      </div>
                    </div>

                    {/* Live Preview / Screenshot Area */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                      {hasLive ? (
                        <iframe
                          key={reloadKey}
                          src={project.liveUrl}
                          title={`${project.title} Live Preview`}
                          className="w-full h-full border-0 bg-white"
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                          loading="lazy"
                        />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                          loading="lazy"
                        />
                      )}
                    </div>

                    {/* Bottom Status Bar */}
                    <div className="px-3.5 py-2 bg-slate-950/95 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        {hasLive ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            LIVE SITE ACTIVE
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px]">
                            LOCAL ARCHIVE
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openProjectModal(project)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 text-[11px] border border-slate-700 hover:bg-indigo-600 hover:text-white transition-colors shadow-sm"
                          aria-label={`View full case study of ${project.title}`}
                        >
                          <Maximize2 className="w-3 h-3" />
                          <span>Deep Dive</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Project Details */}
                  <div className={`lg:col-span-6 space-y-4 ${
                    isReverse ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-[11px] font-mono font-bold">
                        {project.projectType}
                      </span>
                      {project.metrics && (
                        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          {project.metrics}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-mono text-cyan-700 dark:text-cyan-400 font-semibold">
                      {project.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Architecture highlights bullet points */}
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block">
                        Architectural Highlights:
                      </span>
                      {project.architectureHighlights.slice(0, 2).map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3">
                      {project.technologies.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-dark-900/80 border border-slate-200/80 dark:border-white/5 text-[11px] font-mono text-slate-800 dark:text-slate-300 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-4">
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => soundFx.playClick(900)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors"
                        >
                          <span>Live Platform</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => soundFx.playClick(800)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-dark-900/80 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-900 dark:text-white rounded-xl text-xs font-semibold border border-slate-200 dark:border-white/10 transition-colors"
                        >
                          <FaGithub className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}

                      <button
                        onClick={() => openProjectModal(project)}
                        className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors pl-2 font-medium"
                      >
                        Read Full Case Study →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Case Study Modal with Live Browser Window */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 dark:bg-dark-950/80 backdrop-blur-xl animate-fadeIn">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-dark-950 border border-slate-200 dark:border-white/15 rounded-3xl shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
                <div>
                  <span className="px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 text-xs font-mono font-semibold">
                    {activeModalProject.projectType} // Architecture Deep Dive
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-2">
                    {activeModalProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-cyan-700 dark:text-cyan-400 font-medium">
                    {activeModalProject.tagline}
                  </p>
                </div>

                <button
                  onClick={closeProjectModal}
                  className="p-2 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Visual Area: Live Interactive Browser Frame */}
              <div className="rounded-2xl overflow-hidden border border-slate-300 dark:border-white/15 bg-slate-900 relative shadow-xl">
                {/* Browser Header Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/95 border-b border-slate-800 text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  </div>

                  {activeModalProject.liveUrl && activeModalProject.liveUrl !== '#' && activeModalProject.hasLivePreview ? (
                    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                      <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{activeModalProject.liveUrl}</span>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-400">
                      Local Archive Architecture
                    </div>
                  )}

                  <div className="text-xs text-slate-500 font-mono">
                    {activeModalProject.hasLivePreview ? 'Live Preview' : 'Archive'}
                  </div>
                </div>

                {/* Viewport: Live iframe or Archive Graphic */}
                <div className="relative aspect-[16/9] w-full max-h-[460px] bg-slate-950">
                  {activeModalProject.liveUrl && activeModalProject.liveUrl !== '#' && activeModalProject.hasLivePreview ? (
                    <iframe
                      src={activeModalProject.liveUrl}
                      title={`${activeModalProject.title} Interactive Frame`}
                      className="w-full h-full border-0 bg-white"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  ) : (
                    <img
                      src={activeModalProject.image}
                      alt={activeModalProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 space-y-2">
                  <span className="text-xs font-mono text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Problem Statement
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeModalProject.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 space-y-2">
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Engineered Solution
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeModalProject.solution}
                  </p>
                </div>
              </div>

              {/* Full Architectural Specifications */}
              <div className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-dark-900/40 border border-slate-200/80 dark:border-white/5">
                <span className="text-xs font-mono uppercase text-indigo-700 dark:text-indigo-400 font-semibold flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" />
                  Technical Implementation &amp; Architecture:
                </span>
                <div className="space-y-2">
                  {activeModalProject.architectureHighlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 font-semibold block">
                  Technology Stack:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-dark-900 text-xs font-mono text-indigo-700 dark:text-indigo-300 border border-slate-200 dark:border-indigo-500/20 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-3">
                  {activeModalProject.liveUrl && activeModalProject.liveUrl !== '#' && (
                    <a
                      href={activeModalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md transition-colors"
                    >
                      <span>Launch Live Platform</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {activeModalProject.githubUrl && (
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-slate-100 dark:bg-dark-900 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-800 dark:text-white rounded-xl text-xs font-semibold border border-slate-200 dark:border-white/15 transition-colors"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>View GitHub Repo</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={closeProjectModal}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-mono transition-colors"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
