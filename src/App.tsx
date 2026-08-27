import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { InteractiveCanvas } from './components/InteractiveCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { JourneyTimeline } from './components/JourneyTimeline';
import { TechStack } from './components/TechStack';
import { ProjectShowcase } from './components/ProjectShowcase';
import { EngineeringHighlights } from './components/EngineeringHighlights';
import { NowSection } from './components/NowSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('portfolio_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return true; // Default to dark mode for technical aesthetic
    }
    return true;
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background Interactive Particle Canvas */}
      <InteractiveCanvas isDark={isDark} />

      {/* Global Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: isDark ? '#0b1226' : '#ffffff',
            color: isDark ? '#f8fafc' : '#0f172a',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '13px',
          },
        }}
      />

      {/* Top Floating Glass Navigation */}
      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        openCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <JourneyTimeline isDark={isDark} />
        <TechStack isDark={isDark} />
        <ProjectShowcase isDark={isDark} />
        <EngineeringHighlights isDark={isDark} />
        <NowSection isDark={isDark} />
        <Contact isDark={isDark} />
      </main>

      {/* Footer */}
      <Footer isDark={isDark} />

      {/* Command Palette (Cmd+K) Modal */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        isDark={isDark}
      />
    </div>
  );
}

export default App;
