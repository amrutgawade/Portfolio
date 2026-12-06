'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { CERTIFICATIONS, JOURNEY, OFF_SCREEN, PERSON } from '../data/site';
import { EASE } from '../lib/hooks';
import { FadeIn, RiseLines } from './Motion';

function Timeline() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const j = JOURNEY[i];
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, k: number) => {
    const n = JOURNEY.length;
    const go = (x: number) => {
      const t = (x + n) % n;
      setI(t);
      document.getElementById(`tl-${t}`)?.focus();
    };
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      go(k + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      go(k - 1);
    }
  };

  return (
    <div className="panel p-6 sm:p-8">
      {/* the track: newest on the left */}
      <div role="tablist" aria-label="Career and education" className="relative grid grid-cols-5">
        <span aria-hidden className="absolute left-[10%] right-[10%] top-[15px] h-px bg-line/[0.14]" />
        <motion.span
          aria-hidden
          className="absolute left-[10%] top-[15px] h-px origin-left bg-gradient-to-r from-cyan to-violet"
          animate={{ width: `${(i / (JOURNEY.length - 1)) * 80}%` }}
          transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
        />
        {JOURNEY.map((x, k) => {
          const on = k === i;
          const Icon = x.kind === 'work' ? Briefcase : GraduationCap;
          return (
            <button
              key={x.years}
              id={`tl-${k}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="tl-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setI(k)}
              onKeyDown={(e) => onKey(e, k)}
              className="group relative flex flex-col items-center gap-3 text-center"
            >
              <span
                className={`relative z-10 grid h-[31px] w-[31px] place-items-center rounded-full border transition-colors duration-300 ${
                  on ? 'border-cyan bg-cyan text-bg' : k < i ? 'border-cyan/60 bg-surface text-cyan' : 'border-line/[0.18] bg-surface text-faint group-hover:text-fg'
                }`}
              >
                <Icon size={14} strokeWidth={1.8} aria-hidden />
              </span>
              <span className={`text-[12px] tnum transition-colors sm:text-[13px] ${on ? 'text-fg' : 'text-faint group-hover:text-muted'}`}>{x.short}</span>
              <span className="sr-only">
                {x.title}, {x.place}
              </span>
            </button>
          );
        })}
      </div>

      <div id="tl-panel" role="tabpanel" aria-labelledby={`tl-${i}`} className="mt-8 min-h-[176px] border-t border-line/[0.08] pt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-[13px] text-cyan tnum">{j.years}</p>
            <h3 className="mt-2 text-[1.5rem] font-semibold leading-tight tracking-[-0.03em]">{j.title}</h3>
            <p className="mt-1 text-[15px] text-muted">{j.place}</p>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.6]">{j.note}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools">
              {j.stack.map((s) => (
                <li key={s} className="rounded-md bg-fg/[0.06] px-2 py-0.5 font-mono text-[11px] text-muted">
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** The studio portrait: a framed photo with a slow scroll drift and the name set over its foot. */
function Portrait() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-24, 24]);
  return (
    <figure ref={ref} className="group relative overflow-hidden rounded-2xl border border-line/[0.1] bg-raised shadow-[0_50px_100px_-50px_rgba(0,0,0,0.7)]">
      <motion.div style={{ y, scale: 1.08 }} className="relative aspect-[4/5]">
        <Image
          src={PERSON.portrait}
          alt="Amrut Gawade in a white shirt, studio portrait"
          fill
          placeholder="blur"
          sizes="(min-width: 1080px) 520px, (min-width: 640px) 70vw, 92vw"
          className="object-cover object-top"
        />
      </motion.div>
      {/* the foot of the photo fades into the page so the caption reads in both themes */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#0E1016]/90 via-[#0E1016]/40 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
        <div>
          <p className="text-[1.35rem] font-semibold tracking-[-0.03em]" translate="no">
            {PERSON.name}
          </p>
          <p className="mt-0.5 text-[13px] text-white/70">
            {PERSON.headline}, {PERSON.city}
          </p>
        </div>
        <span className="flex flex-none items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] text-white/85 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5EE3D5]" />
          {PERSON.company.split(' ').slice(0, 3).join(' ')}
        </span>
      </figcaption>
    </figure>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="py-[clamp(72px,9vw,128px)]">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-[520px] lg:mx-0">
          <FadeIn className="lg:sticky lg:top-24">
            <Portrait />
          </FadeIn>
        </div>

        <div>
          <RiseLines as="h2" id="exp-title" lines={['Four years of shipping,', 'start to finish.']} className="h2" />
          <FadeIn>
            <p className="lede mt-5 max-w-[52ch]">
              I like owning the whole thing: the schema, the API, the interface, and the installer at the end. By day that is health
              insurance software in C# and SQL Server. After hours it is products like PrismDesk, written in Rust.
            </p>
          </FadeIn>

          <FadeIn delay={0.05} className="mt-10">
            <Timeline />
          </FadeIn>

          <FadeIn delay={0.1} className="mt-5 grid gap-5 sm:grid-cols-[1.1fr_1fr]">
            <dl className="grid grid-cols-3 gap-3">
              {OFF_SCREEN.map((o) => (
                <div key={o.k} className="panel p-4">
                  <dt className="text-[15px] font-semibold tracking-[-0.02em]">{o.k}</dt>
                  <dd className="mt-1 text-[12px] leading-[1.35] text-muted">{o.v}</dd>
                </div>
              ))}
            </dl>
            <div className="panel p-4">
              <h3 className="text-[12px] text-faint">Certifications</h3>
              <ul className="mt-2 space-y-1.5 text-[13px]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title} className="flex justify-between gap-4">
                    <span>{c.title}</span>
                    <span className="flex-none text-faint">
                      {c.issuer.split(' ')[0]}, {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
