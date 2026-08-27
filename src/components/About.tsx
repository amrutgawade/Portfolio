import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  MapPin, 
  Workflow,
  ArrowRight,
  Award,
  BookOpen
} from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface AboutProps {
  isDark?: boolean;
}

export const About: React.FC<AboutProps> = () => {
  const engineeringPrinciples = [
    {
      icon: Cpu,
      title: "Backend Robustness & High-Throughput Pipelines",
      desc: "At Health India TPA and across past enterprise projects, I focus on relational database schemas, ACID transactions, stored procedures, and low-latency C# / Spring Boot API endpoints."
    },
    {
      icon: Layers,
      title: "Clean, Scalable Architecture",
      desc: "Whether organizing ASP.Net Core dependency injection layers or React/Next.js component hierarchies, I design for maintainability, type safety, and clean separation of concerns."
    },
    {
      icon: ShieldCheck,
      title: "Security & Healthcare Compliance",
      desc: "Stateless JWT token verification, role guards, parameter validation, and secure tenant boundaries, ensuring data confidentiality across enterprise systems."
    },
    {
      icon: Workflow,
      title: "Pragmatic Business Execution",
      desc: "Software must solve real operational friction. I measure success by concrete outcomes — high-volume claim processing, slashing invoice turnaround by 80%, and boosting storefront engagement by 70%."
    }
  ];

  return (
    <section id="about" className="relative py-28 bg-slate-100/60 dark:bg-dark-900/30 border-t border-b border-slate-200/80 dark:border-white/5">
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
            <Terminal className="w-3.5 h-3.5" />
            <span>01 // About &amp; Engineering Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Grounded in computer engineering, building production software.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            A look into who I am, my verified technical background, and what I care about when designing full-stack systems.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Bio Card with Passport-Style (PP) Face-Cropped Profile Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur opacity-15 group-hover:opacity-30 transition duration-500"></div>
              
              <div className="relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-950/90 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-2xl space-y-6">
                {/* Passport-Photo Style (PP) Face-Cropped Presentation */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  <div className="relative shrink-0">
                    <div className="w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 border-indigo-500/60 shadow-xl bg-slate-100 dark:bg-dark-900 ring-4 ring-indigo-500/15">
                      <img
                        src={PERSONAL_INFO.profileImg}
                        alt={PERSONAL_INFO.name}
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <span 
                      className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-mono font-bold tracking-wider uppercase border-2 border-white dark:border-dark-950 shadow-sm flex items-center gap-1"
                      title="Active Status"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      ACTIVE
                    </span>
                  </div>

                  <div className="flex flex-col text-center sm:text-left justify-center pt-1">
                    <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-bold mt-1">
                      Software Development Engineer (SDE)
                    </p>
                    <p className="text-xs font-mono text-slate-700 dark:text-slate-300 font-semibold mt-0.5">
                      Health India TPA Services Pvt. Ltd.
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center sm:justify-start gap-1 mt-2 font-mono">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {PERSONAL_INFO.location}
                    </p>

                    <div className="mt-3 inline-flex items-center justify-center sm:justify-start gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[11px] font-mono font-semibold">
                      <span>Experience:</span>
                      <strong className="text-slate-900 dark:text-white">{PERSONAL_INFO.yearsExperience}</strong>
                    </div>
                  </div>
                </div>

                {/* Quick Info Matrix */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-white/10 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5">
                    <span className="text-slate-500 block text-[10px] uppercase">Current</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block" title="Health India TPA">Health India TPA</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5">
                    <span className="text-slate-500 block text-[10px] uppercase">B.E. Degree</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">CGPA 8.50 / 10</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5">
                    <span className="text-slate-500 block text-[10px] uppercase">Polytechnic</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">MSBTE (89.66%)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5">
                    <span className="text-slate-500 block text-[10px] uppercase">University</span>
                    <span className="text-indigo-600 dark:text-emerald-400 font-semibold">Mumbai Univ</span>
                  </div>
                </div>

                {/* Verified Certifications Strip */}
                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-white/10">
                  <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    Verified Certifications:
                  </span>
                  <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {CERTIFICATIONS.map((cert, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-dark-900/40 border border-slate-200/60 dark:border-white/5 text-[11px]">
                        <span className="font-medium text-slate-800 dark:text-slate-200">{cert.title}</span>
                        <span className="text-slate-500 text-[10px] font-mono">{cert.issuer} ({cert.year})</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={() => soundFx.playClick(800)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all duration-200"
                  >
                    <span>Discuss Opportunities &amp; Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative Story, Achievements & Engineering Values */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 space-y-4 text-sm sm:text-base leading-relaxed">
              <p>
                I am a <strong>Software Development Engineer (SDE)</strong> based in Mumbai with over <strong>{PERSONAL_INFO.yearsExperience} of professional engineering experience</strong> across enterprise software, scalable backends, and responsive client platforms. My academic journey began with an <strong>89.66% Distinction in Computer Engineering from MSBTE</strong>, followed by graduating with a <strong>First Class with Distinction (8.50/10 CGPA) in Computer Engineering from the University of Mumbai</strong> at Gharda Institute of Technology.
              </p>
              <p>
                Currently, at <strong>Health India TPA Services Pvt. Ltd.</strong>, I engineer mission-critical Third Party Administration healthcare software, claims processing workflows, and high-throughput backend services using <strong>C#, ASP.Net Core, and Microsoft SQL Server</strong>.
              </p>
              <p>
                Prior to Health India TPA, I spent <strong>2 full years as Software Developer at Alphonsol Pvt. Ltd. (Aug 2024 — Aug 2026)</strong> architecting enterprise web services in C# and SQL Server, following <strong>1.8+ years as Full-Stack Developer at FreakDevs (Dec 2022 — Aug 2024)</strong> delivering commercial platforms including <strong>The Illume by REGA</strong> luxury e-commerce lookbook, <strong>OptivaCare Healthcare</strong>, <strong>Dattakrupa Jewellers</strong>, and <strong>FreakDevs-Invoice SaaS</strong> (reducing billing turnaround by 80%).
              </p>
            </div>

            {/* Achievements Showcase */}
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-950/60 border border-slate-200 dark:border-white/5 space-y-3 shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                Key Achievements &amp; Hackathons:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ACHIEVEMENTS.slice(0, 4).map((ach, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 space-y-1">
                    <span className="font-semibold text-xs text-slate-900 dark:text-white block">{ach.title}</span>
                    <span className="text-[11px] text-indigo-600 dark:text-cyan-400 font-mono block">{ach.event} ({ach.year})</span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Engineering Principles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {engineeringPrinciples.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white dark:bg-dark-950/60 border border-slate-200 dark:border-white/5 space-y-2 hover:border-indigo-500/40 shadow-sm transition-colors"
                >
                  <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400">
                    <item.icon className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
