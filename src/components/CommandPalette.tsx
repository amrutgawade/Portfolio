import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Terminal, 
  FileText, 
  ArrowRight, 
  FolderGit2, 
  Cpu, 
  User, 
  Mail, 
  GitBranch,
  Globe
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const defaultActions = [
    {
      id: 'resume',
      title: 'Download Resume (PDF)',
      subtitle: 'Amrut Gawade CV — SDE at Health India TPA Services Pvt. Ltd.',
      icon: FileText,
      category: 'Documents',
      action: () => {
        window.open(PERSONAL_INFO.cvUrl, '_blank');
      }
    },
    {
      id: 'about',
      title: 'Navigate to About Me',
      subtitle: 'Computer Engineering (Mumbai Univ) & background',
      icon: User,
      category: 'Navigation',
      action: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'journey',
      title: 'Navigate to Career Journey',
      subtitle: 'Health India TPA, Alphonsol (1 Year), FreakDevs & milestones',
      icon: GitBranch,
      category: 'Navigation',
      action: () => {
        document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'stack',
      title: 'Navigate to Tech Stack Arsenal',
      subtitle: 'C#, ASP.Net Core, Java, Spring Boot, React, SQL',
      icon: Cpu,
      category: 'Navigation',
      action: () => {
        document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'projects',
      title: 'Navigate to Live Projects',
      subtitle: 'PeerFlux, The Illume, OptivaCare, Dattakrupa',
      icon: FolderGit2,
      category: 'Navigation',
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'live-peerflux',
      title: 'Open PeerFlux Video SaaS (Landing)',
      subtitle: 'peerflux.in — WebRTC Telehealth & Video SaaS',
      icon: Globe,
      category: 'Live Websites',
      action: () => {
        window.open('https://peerflux.in/', '_blank');
      }
    },
    {
      id: 'live-theillume',
      title: 'Open The Illume by REGA (Live)',
      subtitle: 'theillumebyrega.in — Luxury Handcrafted Atelier',
      icon: Globe,
      category: 'Live Websites',
      action: () => {
        window.open('https://theillumebyrega.in/', '_blank');
      }
    },
    {
      id: 'live-optivacare',
      title: 'Open OptivaCare Healthcare (Live)',
      subtitle: 'optivacare.in — Clinical Services Portal',
      icon: Globe,
      category: 'Live Websites',
      action: () => {
        window.open('https://optivacare.in/', '_blank');
      }
    },
    {
      id: 'live-dattakrupa',
      title: 'Open Dattakrupa Jewellers (Live)',
      subtitle: 'dattakrupajewellers.in — Commercial Storefront',
      icon: Globe,
      category: 'Live Websites',
      action: () => {
        window.open('https://dattakrupajewellers.in/', '_blank');
      }
    },
    {
      id: 'live-freakdevs',
      title: 'Open FreakDevs Hub (Live)',
      subtitle: 'freakdevs.in — Agency Digital Portal',
      icon: Globe,
      category: 'Live Websites',
      action: () => {
        window.open('https://freakdevs.in/', '_blank');
      }
    },
    {
      id: 'engineering',
      title: 'Navigate to Engineering Sandbox',
      subtitle: 'C# architecture, SQL indexing, Spring JPA & JWT',
      icon: Terminal,
      category: 'Navigation',
      action: () => {
        document.getElementById('engineering')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'contact',
      title: 'Navigate to Contact Gateway',
      subtitle: 'Transmit message or initiate direct inquiry',
      icon: Mail,
      category: 'Navigation',
      action: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'github',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/amrutgawade',
      icon: FaGithub,
      category: 'External Links',
      action: () => {
        window.open(PERSONAL_INFO.githubUrl, '_blank');
      }
    },
    {
      id: 'linkedin',
      title: 'Open LinkedIn Profile',
      subtitle: 'linkedin.com/in/amrut-gawade',
      icon: FaLinkedin,
      category: 'External Links',
      action: () => {
        window.open(PERSONAL_INFO.linkedinUrl, '_blank');
      }
    },
    {
      id: 'whatsapp',
      title: 'Direct WhatsApp Line',
      subtitle: '+91 7741941681',
      icon: FaWhatsapp,
      category: 'External Links',
      action: () => {
        window.open(PERSONAL_INFO.whatsappUrl, '_blank');
      }
    },
    ...PROJECTS_DATA.map((p) => ({
      id: `project-${p.id}`,
      title: `Project: ${p.title}`,
      subtitle: `${p.category} // ${p.tagline}`,
      icon: FolderGit2,
      category: 'Case Studies',
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    }))
  ];

  const filtered = defaultActions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        soundFx.playClick(900);
        if (isOpen) {
          onClose();
        }
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        soundFx.playKey();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        soundFx.playKey();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          soundFx.playClick(1000);
          filtered[selectedIndex].action();
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6 bg-slate-950/70 dark:bg-dark-950/80 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-dark-950 border border-slate-200 dark:border-white/15 rounded-3xl shadow-2xl overflow-hidden font-mono text-xs">
        {/* Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-dark-900/50">
          <Search className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, section name, or project..."
            className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs font-mono"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    soundFx.playClick(1000);
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-dark-900 text-indigo-600 dark:text-indigo-400'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className={`font-semibold ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                        {item.title}
                      </div>
                      <div className={`text-[11px] ${isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase px-2 py-0.5 rounded ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                    }`}>
                      {item.category}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-slate-500 text-xs">
              No matching actions found for "{query}".
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-dark-900/50 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Execute</span>
            <span>ESC Close</span>
          </div>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
