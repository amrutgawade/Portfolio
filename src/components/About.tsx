'use client';

import { useScroll } from 'framer-motion';
import { useRef } from 'react';
import { OFF_SCREEN, PERSON } from '../data/site';
import { FadeIn, RevealImage, ScrollWord } from './Motion';

const STATEMENT =
  'Nearly four years in, my work runs in two directions. Today it is health insurance software, where a wrong number becomes somebody’s hospital bill. Before that it was storefronts for a candle atelier, a jeweller and a clinic, where a slow page loses the customer. Both taught me the same thing: the details nobody notices are the ones holding everything up.';

const PRINCIPLES = [
  {
    title: 'Start from the data',
    body: 'Schemas and contracts first. An interface moves faster when the foundation under it is honest.',
  },
  {
    title: 'Make it quiet to run',
    body: 'Validation, logs, and errors that say what went wrong. Good software is uneventful in production.',
  },
  {
    title: 'Then make it a pleasure',
    body: 'Type, timing and motion are part of the job. People feel the half-second after every click.',
  },
];

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = STATEMENT.split(' ');

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-studio pb-[clamp(80px,10vw,150px)] pt-[clamp(96px,14vw,200px)]">
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-[var(--gutter)]">
          <h2 id="about-title" className="col-span-12 mb-10 text-[15px] text-slate md:col-span-3 md:mb-0 md:pt-4">
            About
          </h2>
          <p ref={ref} className="display col-span-12 text-[clamp(1.9rem,4.1vw,3.9rem)] leading-[1.12] tracking-[-0.025em] md:col-span-9">
            {words.map((w, i) => (
              <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>
                {w}
              </ScrollWord>
            ))}
          </p>
        </div>

        <div className="mt-[clamp(80px,10vw,150px)] grid grid-cols-12 gap-x-[var(--gutter)] gap-y-12">
          <div className="col-span-12 md:col-span-3">
            <h3 className="text-[15px] text-slate">How I work</h3>
          </div>
          <ul className="col-span-12 grid gap-10 sm:grid-cols-3 md:col-span-9">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                <FadeIn delay={i * 0.08}>
                  <div className="border-t border-rule pt-5">
                    <h4 className="text-[19px] font-medium tracking-[-0.01em]">{p.title}</h4>
                    <p className="mt-3 max-w-[32ch] text-[16px] leading-[1.6] text-slate">{p.body}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[clamp(80px,10vw,150px)] grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-10">
          <div className="col-span-6 sm:col-span-4 md:col-span-3">
            <RevealImage
              src={PERSON.portraitHead}
              alt="Amrut Gawade, head and shoulders"
              className="aspect-[4/5] w-full max-w-[260px] bg-paper"
              imgClassName="grayscale-[0.15]"
              parallax={18}
            />
          </div>
          <div className="col-span-12 md:col-span-9">
            <h3 className="text-[15px] text-slate">Away from the screen</h3>
            <dl className="mt-6 grid gap-y-6 sm:grid-cols-3 sm:gap-x-[var(--gutter)]">
              {OFF_SCREEN.map((f) => (
                <div key={f.k} className="border-t border-rule pt-5">
                  <dt className="display text-[clamp(1.8rem,2.6vw,2.5rem)] leading-none">{f.k}</dt>
                  <dd className="mt-3 text-[15px] text-slate">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
