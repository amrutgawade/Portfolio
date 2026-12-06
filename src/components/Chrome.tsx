'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { PERSON } from '../data/site';
import { EASE, useSmooth } from '../lib/hooks';
import { SECTIONS, useGoTo, useMumbaiTime } from '../lib/nav';

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive(null);
    window.addEventListener('scroll', top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', top);
    };
  }, [enabled]);
  return active;
}

/** Switches between the light studio and the dark one. Follows the system until the visitor chooses. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`group inline-flex items-center gap-2 py-2 ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="transition-transform duration-700 ease-out group-hover:rotate-180">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5Z" fill="currentColor" />
      </svg>
      <span className="w-[2.6em] text-left">{mounted ? (dark ? 'Light' : 'Dark') : 'Theme'}</span>
    </button>
  );
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const active = useActiveSection(isHome);
  const goTo = useGoTo();
  const time = useMumbaiTime();
  const [open, setOpen] = useState(false);
  const { lenis } = useSmooth();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, lenis]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] text-[#E9EAE7] mix-blend-difference">
        <div className="shell flex h-[72px] items-center justify-between gap-6 text-[15px]">
          <Link
            href="/"
            translate="no"
            className="font-medium tracking-[-0.01em]"
            aria-label="Amrut Gawade, home"
            onClick={() => isHome && lenis?.scrollTo(0)}
          >
            Amrut Gawade
          </Link>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-8">
              {SECTIONS.map((s) => (
                <li key={s.id} className="relative">
                  <a
                    href={`/#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(s.id);
                    }}
                    aria-current={active === s.id ? 'true' : undefined}
                    className="block py-2 opacity-80 transition-opacity duration-300 hover:opacity-100 aria-[current]:opacity-100"
                  >
                    {s.label}
                  </a>
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-current"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-6 md:flex lg:gap-7">
            <span className="tnum hidden min-w-[6.6em] opacity-70 lg:inline" title="Local time in Mumbai">
              {PERSON.city} {time}
            </span>
            <ThemeToggle />
            <a href={PERSON.cvUrl} target="_blank" rel="noreferrer" className="link-line">
              Résumé
            </a>
          </div>
          <div className="flex items-center gap-5 md:hidden">
            <ThemeToggle />
            <button type="button" className="py-2" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between overscroll-contain bg-night px-[var(--gutter)] pb-10 pt-28 text-night-ink md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {SECTIONS.map((s, i) => (
                  <li key={s.id} className="overflow-hidden">
                    <motion.a
                      href={`/#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        setTimeout(() => goTo(s.id), 350);
                      }}
                      className="display block py-1 text-[3.4rem]"
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                    >
                      {s.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-end justify-between text-[15px] text-night-slate">
              <span className="tnum">
                {PERSON.city} {time}
              </span>
              <a href={PERSON.cvUrl} target="_blank" rel="noreferrer" className="text-night-ink">
                Résumé
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-marigold" style={{ scaleX }} />;
}

/** A short opening once per visit: the name sets itself, then the curtain lifts. */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce || sessionStorage.getItem('ag-seen')) {
      setShow(false);
      onDone();
      return;
    }
    sessionStorage.setItem('ag-seen', '1');
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1100);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 180);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="ag-loader fixed inset-0 z-[90] flex flex-col justify-between bg-night px-[var(--gutter)] py-8 text-night-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <span className="text-[15px] text-night-slate">Portfolio, 2026</span>
          <div className="overflow-hidden">
            <motion.p className="display text-[clamp(3rem,10vw,9rem)]" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE }}>
              Amrut Gawade
            </motion.p>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-[15px] text-night-slate">Mumbai</span>
            <span className="tnum display text-[2.5rem] leading-none">{count}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Lifts a curtain off each new page. Rendered by app/template.tsx, which remounts on every navigation. */
export function Curtain() {
  const reduce = useReducedMotion();
  const { lenis } = useSmooth();
  useEffect(() => {
    if (window.location.hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [lenis]);
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] bg-night"
      initial={{ clipPath: 'inset(0% 0 0 0)' }}
      animate={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
    />
  );
}

export function Footer() {
  const time = useMumbaiTime();
  const { scrollTo } = useSmooth();
  return (
    <footer className="bg-night text-night-slate">
      <div className="shell flex flex-col gap-6 border-t border-night-rule py-10 text-[14px] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Amrut Gawade. Designed and built in Mumbai.</p>
        <div className="flex items-center gap-8">
          <span className="tnum">Mumbai {time} IST</span>
          <button type="button" className="link-line text-night-ink" onClick={() => scrollTo(0)}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
