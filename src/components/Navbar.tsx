import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  FileText, 
  Search, 
  ArrowUpRight 
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface NavbarProps {
  isDark: boolean;
  setIsDark: (val: boolean) => void;
  openCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, setIsDark, openCommandPalette }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(soundFx.isEnabled());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'journey', 'stack', 'projects', 'engineering', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    soundFx.playClick(600);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleSound = () => {
    const newState = soundFx.toggle();
    setSoundEnabled(newState);
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'journey', label: 'Journey' },
    { id: 'stack', label: 'Tech Stack' },
    { id: 'projects', label: 'Live Projects' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-white/90 dark:bg-dark-950/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-sm dark:shadow-lg dark:shadow-black/20'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
            aria-label="Amrut Gawade Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md group-hover:scale-105 transition-transform duration-200">
              AG
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                Amrut Gawade
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                SDE @ Health India TPA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/80 dark:bg-dark-900/60 px-3 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 relative ${
                    isActive
                      ? 'text-white bg-indigo-600 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Utilities & Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Quick Command Palette Button */}
            <button
              onClick={() => {
                soundFx.playClick(900);
                openCommandPalette();
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500/50 shadow-sm dark:shadow-none transition-all duration-200"
              title="Open Command Palette (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-white/10 rounded border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300">
                ⌘K
              </kbd>
            </button>

            {/* Sound FX Toggle */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-xl bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500/50 shadow-sm dark:shadow-none transition-colors"
              title={soundEnabled ? 'Mute audio feedback' : 'Enable tactile audio feedback'}
              aria-label="Toggle sound feedback"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => {
                soundFx.playClick(750);
                setIsDark(!isDark);
              }}
              className="p-2 rounded-xl bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500/50 shadow-sm dark:shadow-none transition-colors"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {/* Download Resume / CV CTA */}
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick(1000)}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 rounded-xl shadow-md shadow-indigo-600/20 border border-indigo-400/30 transition-all duration-200"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => {
                soundFx.playClick(900);
                openCommandPalette();
              }}
              className="p-2 rounded-xl bg-white dark:bg-dark-900/60 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 shadow-sm"
              aria-label="Search command palette"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                soundFx.playClick(750);
                setIsDark(!isDark);
              }}
              className="p-2 rounded-xl bg-white dark:bg-dark-900/60 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 shadow-sm"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              onClick={() => {
                soundFx.playClick(500);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl bg-indigo-600 text-white shadow-md focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-white/95 dark:bg-dark-950/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between animate-fadeIn">
          <div className="space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-4">
              // Navigation Index
            </p>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all flex items-center justify-between ${
                  activeSection === link.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono opacity-60">#{link.id}</span>
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-3">
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-indigo-600/30"
            >
              <FileText className="w-4 h-4" />
              Download Resume (PDF)
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-2 pt-2 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Health India TPA (SDE)
              </span>
              <button
                onClick={toggleSound}
                className="flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
                <span>{soundEnabled ? 'Audio On' : 'Audio Off'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
