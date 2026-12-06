'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { PROJECTS, projectBySlug } from '../data/site';
import { EASE } from '../lib/hooks';
import { useGoTo } from '../lib/nav';
import { FadeIn, RevealImage, RiseLines } from './Motion';

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 10 10" aria-hidden className={className}>
      <path d="M2 8 8 2M3.5 2H8v4.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function CaseStudyView({ slug }: { slug: string }) {
  const p = projectBySlug(slug);
  const reduce = useReducedMotion();
  const goTo = useGoTo();
  if (!p) return null;

  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="bg-studio">
      <header className="shell pb-[clamp(48px,6vw,90px)] pt-[clamp(130px,16vw,210px)]">
        <motion.a
          href="/#work"
          onClick={(e) => {
            e.preventDefault();
            goTo('work');
          }}
          className="link-under inline-block text-[15px] text-slate"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          All work
        </motion.a>
        <RiseLines as="h1" lines={[p.name]} play className="display mt-6 text-[clamp(3.2rem,10vw,10rem)]" delay={0.35} />
        <div className="mt-10 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-10">
          <motion.p
            className="col-span-12 max-w-[30ch] text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.4] md:col-span-6"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          >
            {p.line}
          </motion.p>
          <motion.dl
            className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-6 text-[15px] md:col-span-6"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
          >
            <div>
              <dt className="text-slate">Role</dt>
              <dd className="mt-1">{p.role}</dd>
            </div>
            <div>
              <dt className="text-slate">Context</dt>
              <dd className="mt-1">{p.context}</dd>
            </div>
            <div>
              <dt className="text-slate">Built with</dt>
              <dd className="mt-1">{p.stack.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-slate">Links</dt>
              <dd className="mt-1 flex flex-col items-start gap-1">
                <a href={p.liveUrl} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5">
                  <span className="link-under">Visit the live site</span>
                  <span className="sr-only">(opens in a new tab)</span>
                  <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </dd>
            </div>
          </motion.dl>
        </div>
      </header>

      <div className="px-[clamp(0px,2vw,32px)]">
        <div className="rounded-[4px] p-[clamp(16px,5vw,80px)]" style={{ backgroundColor: p.tone }}>
          <RevealImage
            src={p.cover.src}
            alt={p.cover.alt}
            eager
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="mx-auto aspect-[16/10] w-full max-w-[1400px] rounded-[3px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]"
            imgClassName="object-top"
            parallax={0}
          />
        </div>
      </div>

      <section className="shell grid grid-cols-12 gap-x-[var(--gutter)] gap-y-14 py-[clamp(90px,11vw,170px)]">
        <FadeIn className="col-span-12 md:col-span-5">
          <h2 className="text-[15px] text-slate">The brief</h2>
          <p className="display mt-4 text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.18] tracking-[-0.02em]">{p.brief}</p>
        </FadeIn>
        <FadeIn className="col-span-12 md:col-span-6 md:col-start-7 md:pt-24" delay={0.1}>
          <h2 className="text-[15px] text-slate">What I built</h2>
          <p className="mt-4 max-w-[52ch] text-[18px] leading-[1.65]">{p.built}</p>
        </FadeIn>
      </section>

      <section className="shell grid grid-cols-12 gap-x-[var(--gutter)] pb-[clamp(90px,11vw,170px)]">
        <h2 className="col-span-12 mb-8 text-[15px] text-slate md:col-span-4 md:mb-0">Decisions worth noting</h2>
        <ul className="col-span-12 border-t border-rule md:col-span-8">
          {p.decisions.map((d, i) => (
            <li key={i} className="border-b border-rule py-6">
              <FadeIn delay={i * 0.05}>
                <p className="max-w-[56ch] text-[18px] leading-[1.6]">{d}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </section>

      {p.gallery.length > 0 && (
        <section aria-label="More screens" className="shell space-y-[clamp(40px,6vw,90px)] pb-[clamp(90px,11vw,170px)]">
          {p.gallery.map((g, i) => (
            <div key={g.src.src} className="grid grid-cols-12 gap-x-[var(--gutter)]">
              <div className={i % 2 === 0 ? 'col-span-12 md:col-span-9' : 'col-span-12 md:col-span-9 md:col-start-4'}>
                <RevealImage src={g.src} alt={g.alt} sizes="(min-width: 820px) 75vw, 100vw" className="aspect-[16/10] w-full rounded-[3px] bg-paper" imgClassName="object-top" parallax={24} />
              </div>
            </div>
          ))}
        </section>
      )}

      {p.outcome && (
        <section className="shell pb-[clamp(90px,11vw,170px)]">
          <div className="grid grid-cols-12 gap-x-[var(--gutter)] border-t border-rule pt-10">
            <h2 className="col-span-12 mb-6 text-[15px] text-slate md:col-span-4">Outcome</h2>
            <RiseLines as="p" lines={[p.outcome]} className="display col-span-12 text-[clamp(2.2rem,4.6vw,4.4rem)] md:col-span-8" />
          </div>
        </section>
      )}

      <Link
        href={`/work/${next.slug}`}
        className="group relative block overflow-hidden bg-night text-night-ink"
        data-cursor="view"
        data-cursor-label="Next"
      >
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-40"
          style={{ backgroundImage: `url(${next.cover.src.src})`, backgroundSize: 'cover', backgroundPosition: 'top' }}
          aria-hidden
        />
        <div className="shell relative py-[clamp(80px,12vw,180px)]">
          <p className="text-[15px] text-night-slate">Next project</p>
          <p className="display mt-4 text-[clamp(3rem,9vw,9rem)] transition-transform duration-700 ease-out group-hover:translate-x-4">
            {next.name}
          </p>
        </div>
      </Link>
    </article>
  );
}
