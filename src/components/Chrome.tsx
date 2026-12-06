'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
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

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = !mounted || resolvedTheme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-fg/[0.06] hover:text-fg"
    >
      {dark ? <Sun size={16} strokeWidth={1.75} aria-hidden /> : <Moon size={16} strokeWidth={1.75} aria-hidden />}
    </button>
  );
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const active = useActiveSection(isHome);
  const goTo = useGoTo();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lenis, scrollTo } = useSmooth();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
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
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? 'border-b border-line/[0.08] bg-bg/75 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 text-[14px]">
          <Link
            href="/"
            translate="no"
            className="group flex items-center gap-2.5 font-medium tracking-[-0.01em]"
            aria-label="Amrut Gawade, home"
            onClick={() => isHome && scrollTo(0)}
          >
            <span aria-hidden className="relative grid h-6 w-6 place-items-center rounded-[7px] bg-fg text-[11px] font-semibold text-bg">
              AG
            </span>
            Amrut Gawade
          </Link>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {SECTIONS.map((s) => (
                <li key={s.id} className="relative">
                  <a
                    href={`/#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(s.id);
                    }}
                    aria-current={active === s.id ? 'true' : undefined}
                    className="relative z-10 block rounded-full px-3.5 py-1.5 text-muted transition-colors duration-300 hover:text-fg aria-[current]:text-fg"
                  >
                    {s.label}
                  </a>
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-fg/[0.07]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <a
              href={PERSON.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line/[0.14] px-4 text-fg transition-colors duration-300 hover:bg-fg/[0.06]"
            >
              Résumé
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
            </a>
          </div>
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-fg/[0.06]"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} strokeWidth={1.75} aria-hidden /> : <Menu size={18} strokeWidth={1.75} aria-hidden />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] z-40 flex flex-col justify-between overscroll-contain bg-bg/95 px-[var(--gutter)] pb-10 pt-8 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile">
              <ul>
                {SECTIONS.map((s, i) => (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                    className="border-b border-line/[0.08]"
                  >
                    <a
                      href={`/#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        setTimeout(() => goTo(s.id), 250);
                      }}
                      className="block py-4 text-[2rem] font-semibold tracking-[-0.03em]"
                    >
                      {s.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <a href={PERSON.cvUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[15px] text-muted">
              Download résumé <ArrowUpRight size={14} aria-hidden />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-cyan to-violet"
      style={{ scaleX }}
    />
  );
}

/** Fades each new page in. Rendered by app/template.tsx, which remounts on every navigation. */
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
      className="pointer-events-none fixed inset-0 z-[80] bg-bg"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    />
  );
}

export function Footer() {
  const time = useMumbaiTime();
  const { scrollTo } = useSmooth();
  return (
    <footer className="border-t border-line/[0.08]">
      <div className="shell flex flex-col gap-5 py-9 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Amrut Gawade. Designed and built in Mumbai.</p>
        <div className="flex items-center gap-6">
          <span className="tnum">Mumbai {time || '--:--'} IST</span>
          <button type="button" className="link-u text-muted hover:text-fg" onClick={() => scrollTo(0)}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
