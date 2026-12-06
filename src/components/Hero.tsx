'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CAPABILITIES, PERSON } from '../data/site';
import { EASE } from '../lib/hooks';
import { useGoTo } from '../lib/nav';
import { SystemMap } from './Diagrams';
import { Magnetic } from './Motion';

export function Hero() {
  const goTo = useGoTo();
  const reduce = useReducedMotion();
  const up = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: EASE, delay: 0.05 + i * 0.08 },
        };

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      {/* a faint wash of the signal colours behind the map, stronger in the dark */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[-20%] h-[80vh] w-[70vw] opacity-[calc(0.35+var(--glow)*0.4)]"
        style={{
          background:
            'radial-gradient(closest-side, rgb(var(--violet) / 0.16), transparent), radial-gradient(closest-side at 30% 70%, rgb(var(--cyan) / 0.1), transparent)',
        }}
      />
      <div className="shell relative grid min-h-[100svh] items-center gap-x-16 gap-y-14 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr] lg:pb-20">
        <div>
          <motion.p {...up(0)} className="inline-flex items-center gap-2 rounded-full border border-line/[0.1] bg-surface/60 py-1 pl-2.5 pr-3.5 text-[13px] text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-cyan" />
              <span className="relative h-2 w-2 rounded-full bg-cyan" />
            </span>
            {PERSON.role} at {PERSON.company}
          </motion.p>

          <motion.h1 {...up(1)} className="display mt-7 text-[clamp(3.2rem,7.6vw,6.4rem)]" translate="no">
            Amrut Gawade
          </motion.h1>
          <motion.p {...up(2)} className="mt-5 max-w-[24ch] text-[clamp(1.5rem,2.6vw,2.15rem)] font-medium leading-[1.15] tracking-[-0.03em] text-muted [text-wrap:balance]">
            Full-stack software engineer. I turn ideas into complete, working products.
          </motion.p>

          <motion.ul {...up(3)} className="mt-8 flex max-w-[34rem] flex-wrap gap-2" aria-label="What I build">
            {CAPABILITIES.map((c) => (
              <li key={c.id}>
                <a
                  href="/#capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('capability', { detail: c.id }));
                    goTo('capabilities');
                  }}
                  className="inline-flex rounded-full border border-line/[0.1] px-3 py-1 text-[13px] text-muted transition-colors duration-300 hover:border-cyan/50 hover:text-fg"
                >
                  {c.title}
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.div {...up(4)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button
                type="button"
                onClick={() => goTo('work')}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[14px] font-medium text-bg transition-transform duration-200 active:scale-[0.97]"
              >
                See the work
                <ArrowDown size={15} strokeWidth={2} aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </Magnetic>
            <a
              href={PERSON.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line/[0.14] px-5 text-[14px] transition-colors duration-300 hover:bg-fg/[0.05]"
            >
              Résumé
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="panel grid-bg relative p-5 sm:p-7"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
        >
          <div className="mb-4 flex items-center justify-between gap-4 text-[12px] text-faint">
            <span>How a request moves through a system I build</span>
            <span className="hidden sm:inline">Point at any part</span>
          </div>
          <SystemMap />
        </motion.div>
      </div>
    </section>
  );
}
