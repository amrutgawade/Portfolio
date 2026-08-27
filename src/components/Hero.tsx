import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal as TerminalIcon, 
  ArrowRight, 
  MessageSquare, 
  Layers, 
  Cpu, 
  Copy, 
  Check
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface HeroProps {
  isDark?: boolean;
}

export const Hero: React.FC<HeroProps> = () => {
  // Terminal state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<Array<{ command: string; output: string | React.ReactNode }>>([
    {
      command: 'whoami',
      output: `Amrut Gawade — SDE at ${PERSONAL_INFO.currentCompany} (Mumbai, India)`
    },
    {
      command: 'system-status --verbose',
      output: 'PRIMARY STACK: C# / ASP.Net Core / Java Spring Boot / React / SQL Server | STATUS: 100% Operational'
    }
  ]);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playKey();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let output: string | React.ReactNode = '';

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-slate-300">
            <p className="text-cyan-400 font-semibold">Available Commands:</p>
            <p><span className="text-indigo-400">whoami</span> — Display engineer credentials &amp; current role</p>
            <p><span className="text-indigo-400">experience</span> — View roles at Health India TPA, Alphonsol &amp; FreakDevs</p>
            <p><span className="text-indigo-400">skills</span> — List core backend, frontend &amp; database stacks</p>
            <p><span className="text-indigo-400">projects</span> — Summary of production platforms &amp; live web apps</p>
            <p><span className="text-indigo-400">education</span> — B.E. Computer Engg (Mumbai Univ) details</p>
            <p><span className="text-indigo-400">contact</span> — Get direct communication channels</p>
            <p><span className="text-indigo-400">cat cv.md</span> — Print verified resume summary</p>
            <p><span className="text-indigo-400">clear</span> — Wipe terminal output</p>
          </div>
        );
        break;
      case 'whoami':
        output = `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role} at ${PERSONAL_INFO.currentCompany}. B.E. Computer Engineering from Mumbai University (CGPA 8.50/10). Specializing in enterprise backend architectures (C#, ASP.Net Core, Java Spring Boot) and high-performance React frontends.`;
        break;
      case 'experience':
        output = `1. Software Development Engineer (SDE) @ Health India TPA Services Pvt. Ltd. (Aug 2026 - Present): Healthcare TPA Claims Architecture, C#, ASP.Net Core, SQL Server. 2. Software Developer @ Alphonsol Pvt. Ltd. (Aug 2024 - Aug 2026, 2 Years Experience): C#, ASP.Net, SQL Server, REST APIs. 3. Full-Stack Developer @ FreakDevs (Dec 2022 - Aug 2024, 1.8+ Years Experience).`;
        break;
      case 'skills':
        output = 'CORE: C#, ASP.Net Core, Java, Spring Boot, React.js, Next.js, TypeScript, SQL Server, MySQL, MongoDB | MOTION: Framer Motion | TOOLS: Git, GitHub, Postman, Vite';
        break;
      case 'projects':
        output = `Featured Deliveries: 1. PeerFlux (peerflux.in - Healthcare Video Conf SaaS) 2. The Illume by REGA (theillumebyrega.in) 3. OptivaCare Healthcare (optivacare.in) 4. Dattakrupa Jewellers (dattakrupajewellers.in) 5. FreakDevs Hub (freakdevs.in) 6. Portfolio (amrut.is-a.dev) 7. FreakDevs Invoice SaaS`;
        break;
      case 'education':
        output = `Bachelor of Engineering in Computer Engineering (2020-2024), Mumbai University, CGPA 8.50/10 | Diploma in Computer Engineering (MSBTE), 89.66%`;
        break;
      case 'contact':
        output = `Email: ${PERSONAL_INFO.email} | WhatsApp: ${PERSONAL_INFO.phone} | GitHub: github.com/amrutgawade | LinkedIn: linkedin.com/in/amrut-gawade`;
        break;
      case 'cat cv.md':
      case 'cv':
        output = `[RESUME SUMMARY] Name: Amrut Gawade | Current: SDE @ Health India TPA Services Pvt. Ltd. | Degree: B.E. Computer Engg (Mumbai Univ, 8.50 CGPA) | Stack: C#, ASP.Net Core, Java, Spring Boot, React, SQL Server`;
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        output = `Command not recognized: "${cmd}". Type "help" to view all available commands.`;
        break;
    }

    setTerminalHistory((prev) => [...prev, { command: terminalInput, output }]);
    setTerminalInput('');
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const copyEmail = () => {
    soundFx.playClick(1100);
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-500/15 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Status HUD */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-dark-900/80 border border-slate-200/90 dark:border-white/10 text-xs font-mono shadow-sm dark:shadow-none backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-700 dark:text-slate-300">
              SDE @ <strong className="text-indigo-600 dark:text-indigo-400">Health India TPA Services Pvt. Ltd.</strong>
            </span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span className="text-slate-500 dark:text-slate-400">Mumbai, IN</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              C#, ASP.Net Core &amp; Spring Boot
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              React, Next.js &amp; SQL Server
            </span>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Headline & Personal Branding) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-[2px] w-8 bg-indigo-600 dark:bg-indigo-400"></div>
                <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">
                  Software Development Engineer (SDE)
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Architecting enterprise backend systems &amp; live web platforms.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl">
              I am <strong className="text-slate-900 dark:text-white font-semibold">{PERSONAL_INFO.name}</strong>, a Software Development Engineer (SDE) at <strong>Health India TPA Services Pvt. Ltd.</strong> (previously at Alphonsol and FreakDevs) with a Computer Engineering degree from <span className="text-indigo-600 dark:text-indigo-400 font-medium">Mumbai University (CGPA 8.50/10)</span>. I specialize in high-throughput <span className="font-mono text-sm text-indigo-600 dark:text-cyan-400 font-semibold">C# &amp; ASP.Net Core</span> services, <span className="font-mono text-sm text-indigo-600 dark:text-cyan-400 font-semibold">Java Spring Boot</span> architectures, optimized <span className="font-mono text-sm text-indigo-600 dark:text-cyan-400 font-semibold">SQL Server / MySQL</span> databases, and reactive <span className="font-mono text-sm text-indigo-600 dark:text-indigo-400 font-semibold">React &amp; Next.js</span> web applications.
            </p>

            {/* CTAs and Direct Connect */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                onClick={() => soundFx.playClick(900)}
                className="group flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Explore Live Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                onClick={() => soundFx.playClick(700)}
                className="flex items-center gap-2 px-6 py-3.5 bg-white dark:bg-dark-900/60 text-slate-800 dark:text-white rounded-xl font-semibold text-sm border border-slate-200 dark:border-white/10 hover:border-indigo-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 shadow-sm dark:shadow-none transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Let's Connect</span>
              </a>

              <button
                onClick={copyEmail}
                className="flex items-center gap-2 px-4 py-3.5 bg-white dark:bg-dark-900/40 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-300 dark:hover:border-white/20 shadow-sm dark:shadow-none transition-colors"
                title="Click to copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                <span>{copiedEmail ? 'Copied' : 'amrutgawade.08@gmail.com'}</span>
              </button>
            </div>

            {/* Social Proof & Quick Link Badges */}
            <div className="pt-3 flex flex-wrap items-center gap-3 text-slate-500 dark:text-slate-400 text-sm">
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500">Profiles:</span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-white/10 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 shadow-sm dark:shadow-none transition-colors"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-white/10 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 shadow-sm dark:shadow-none transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-white/10 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 shadow-sm dark:shadow-none transition-colors"
                aria-label="WhatsApp Contact"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 pl-2">
                SDE @ Health India TPA
              </span>
            </div>
          </motion.div>

          {/* Right Column: Live Interactive Developer CLI Sandbox */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-slate-950 dark:bg-dark-950/95 border border-slate-800 dark:border-white/15 shadow-2xl shadow-slate-900/20 dark:shadow-black/60 overflow-hidden font-mono text-xs text-slate-100">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900 dark:bg-dark-900/90 border-b border-slate-800 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 text-[11px] text-slate-400 flex items-center gap-1">
                    <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" />
                    amrut@healthindiatpa: ~/engineering-shell
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  v2.5.0
                </span>
              </div>

              {/* Terminal Body */}
              <div className="p-4 h-[320px] overflow-y-auto space-y-3 scrollbar-thin text-slate-200">
                <div className="text-[11px] text-slate-400 border-b border-slate-800 pb-2">
                  Shell v2.5 initialized. Type <span className="text-cyan-400">help</span> to view commands.
                </div>

                {terminalHistory.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <span className="text-emerald-400">amrut@sde:~$</span>
                      <span className="text-white font-semibold">{item.command}</span>
                    </div>
                    <div className="text-slate-300 text-[11px] leading-relaxed pl-2 border-l border-indigo-500/30">
                      {item.output}
                    </div>
                  </div>
                ))}

                <div ref={terminalEndRef} />
              </div>

              {/* Terminal Input Line */}
              <form
                onSubmit={handleTerminalSubmit}
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/90 dark:bg-dark-900/80 border-t border-slate-800 dark:border-white/10 text-slate-100"
              >
                <span className="text-emerald-400">amrut:~$</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="type 'help', 'skills', 'projects', 'cat cv'..."
                  className="flex-1 bg-transparent border-none outline-none text-xs text-white placeholder-slate-500 font-mono"
                  spellCheck={false}
                />
                <button
                  type="submit"
                  className="px-2 py-0.5 rounded bg-indigo-600/40 text-[10px] text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  RUN
                </button>
              </form>
            </div>

            {/* Quick Command Suggestion Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
              <span className="text-slate-400 dark:text-slate-500">Quick run:</span>
              {['experience', 'skills', 'projects', 'education', 'cat cv.md'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => {
                    setTerminalInput(cmd);
                    soundFx.playKey();
                  }}
                  className="px-2 py-1 rounded-lg bg-white dark:bg-dark-900/60 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-indigo-400/50 hover:text-indigo-600 dark:hover:text-indigo-300 shadow-sm dark:shadow-none transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Technical Telemetry Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-slate-200/80 dark:border-white/10"
        >
          <div className="p-4 rounded-2xl bg-white dark:bg-dark-900/40 border border-slate-200/90 dark:border-white/5 shadow-sm dark:shadow-none backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">
              {PERSONAL_INFO.yearsExperience}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono uppercase tracking-wider">
              Experience &amp; Delivery
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-dark-900/40 border border-slate-200/90 dark:border-white/5 shadow-sm dark:shadow-none backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyan-600 dark:text-cyan-400">
              {PROJECTS_DATA.length}+
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono uppercase tracking-wider">
              Production Projects
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-dark-900/40 border border-slate-200/90 dark:border-white/5 shadow-sm dark:shadow-none backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-emerald-600 dark:text-emerald-400">
              8.50 / 10
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono uppercase tracking-wider">
              B.E. Computer CGPA
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-dark-900/40 border border-slate-200/90 dark:border-white/5 shadow-sm dark:shadow-none backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400 truncate" title="Health India TPA">
              Health India TPA
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono uppercase tracking-wider">
              Current Company (SDE)
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
