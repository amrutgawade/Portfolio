'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { CERTIFICATIONS, JOURNEY } from '../data/site';
import { FadeIn, RiseLines } from './Motion';

export function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.75', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" aria-label="Journey" className="relative bg-studio py-[clamp(96px,12vw,180px)]">
      <div className="shell grid grid-cols-12 gap-x-[var(--gutter)] gap-y-14">
        <div className="col-span-12 md:col-span-4">
          <div className="md:sticky md:top-28">
            <RiseLines as="h2" lines={['The road', 'so far']} className="display text-[clamp(2.8rem,6vw,5.6rem)]" />
            <p className="mt-6 max-w-[30ch] text-[16px] leading-[1.6] text-slate">
              From a diploma in Sawantwadi to health insurance software in Mumbai.
            </p>
          </div>
        </div>

        <div className="relative col-span-12 md:col-span-8">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-rule" />
          <motion.span
            aria-hidden
            className="absolute left-0 top-0 h-full w-px origin-top bg-ink"
            style={{ scaleY: reduce ? 1 : scaleY }}
          />
          <ol ref={list}>
            {JOURNEY.map((j) => (
              <li key={j.years + j.place} className="relative grid grid-cols-8 gap-x-[var(--gutter)] gap-y-2 py-9 pl-8 md:pl-12">
                <span
                  aria-hidden
                  className={`absolute left-0 top-[46px] h-[9px] w-[9px] -translate-x-1/2 rounded-full ${
                    j.kind === 'work' ? 'bg-ink' : 'border border-ink bg-studio'
                  }`}
                />
                <FadeIn className="col-span-8 sm:col-span-3">
                  <p className="display tnum text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">{j.years}</p>
                </FadeIn>
                <FadeIn className="col-span-8 sm:col-span-5" delay={0.06}>
                  <h3 className="text-[19px] font-medium tracking-[-0.01em]">{j.title}</h3>
                  <p className="text-[16px] text-slate">{j.place}</p>
                  <p className="mt-3 max-w-[48ch] text-[16px] leading-[1.6]">{j.note}</p>
                </FadeIn>
              </li>
            ))}
          </ol>

          <div className="mt-10 border-t border-rule pl-8 pt-8 md:pl-12">
            <h3 className="text-[15px] text-slate">Certifications</h3>
            <ul className="mt-4 space-y-2 text-[16px]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title} className="flex flex-wrap justify-between gap-x-6">
                  <span>{c.title}</span>
                  <span className="text-slate">
                    {c.issuer}, {c.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
