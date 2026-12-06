'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS, projectBySlug } from '../data/site';
import { EASE } from '../lib/hooks';
import { useGoTo } from '../lib/nav';
import { Pipeline, PRISM_STAGES } from './Diagrams';
import { FadeIn } from './Motion';

export function CaseStudyView({ slug }: { slug: string }) {
  const p = projectBySlug(slug);
  const reduce = useReducedMotion();
  const goTo = useGoTo();
  if (!p) return null;

  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const up = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay: 0.05 + i * 0.07 } };
  const host = p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <article>
      <header className="shell pb-14 pt-32 sm:pt-36">
        <motion.a
          {...up(0)}
          href="/#work"
          onClick={(e) => {
            e.preventDefault();
            goTo('work');
          }}
          className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg"
        >
          <ArrowLeft size={14} aria-hidden /> All work
        </motion.a>
        <motion.p {...up(1)} className="mt-10 text-[13px] text-cyan">
          {p.kind}
        </motion.p>
        <motion.h1 {...up(2)} className="display mt-3 text-[clamp(3rem,8vw,6.5rem)]">
          {p.name}
        </motion.h1>
        <motion.div {...up(3)} className="mt-8 grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <p className="max-w-[32ch] text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.4] text-muted">{p.line}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-[14px]">
            <div>
              <dt className="text-faint">Role</dt>
              <dd className="mt-1">{p.role}</dd>
            </div>
            <div>
              <dt className="text-faint">Built with</dt>
              <dd className="mt-1">{p.stack.join(', ')}</dd>
            </div>
            <div className="col-span-2">
              <dt className="sr-only">Links</dt>
              <dd className="flex flex-wrap gap-2">
                {p.links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] ${
                      i === 0 ? 'bg-fg font-medium text-bg' : 'border border-line/[0.14] hover:bg-fg/[0.05]'
                    }`}
                  >
                    {l.label}
                    <ArrowUpRight size={14} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </motion.div>
      </header>

      <motion.div {...up(4)} className="shell">
        <div className="overflow-hidden rounded-2xl border border-line/[0.1] shadow-[0_50px_100px_-50px_rgba(0,0,0,0.6)]">
          <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.06] bg-[#15171d] px-4">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
            ))}
            <span className="ml-3 truncate font-mono text-[11px] text-white/40">{host}</span>
          </div>
          <div className="relative aspect-[16/10]">
            <Image src={p.cover.src} alt={p.cover.alt} fill priority sizes="(min-width: 1320px) 1220px, 94vw" placeholder="blur" className="object-cover object-top" />
          </div>
        </div>
      </motion.div>

      <section className="shell grid gap-12 py-[clamp(80px,10vw,140px)] md:grid-cols-2 md:gap-16">
        <FadeIn>
          <h2 className="text-[13px] text-faint">The problem</h2>
          <p className="mt-4 text-[clamp(1.4rem,2.3vw,2rem)] font-medium leading-[1.25] tracking-[-0.03em]">{p.brief}</p>
        </FadeIn>
        <FadeIn delay={0.08} className="md:pt-10">
          <h2 className="text-[13px] text-faint">What I built</h2>
          <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.7] text-muted">{p.built}</p>
        </FadeIn>
      </section>

      {p.slug === 'prismdesk' && (
        <section aria-labelledby="pipe-title" className="shell pb-[clamp(80px,10vw,140px)]">
          <FadeIn>
            <h2 id="pipe-title" className="mb-6 text-[13px] text-faint">
              How a frame travels
            </h2>
          </FadeIn>
          <Pipeline stages={PRISM_STAGES} />
        </section>
      )}

      <section aria-labelledby="dec-title" className="shell grid gap-8 pb-[clamp(80px,10vw,140px)] md:grid-cols-[1fr_2fr]">
        <h2 id="dec-title" className="text-[13px] text-faint">
          Engineering decisions
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {p.decisions.map((d, i) => (
            <FadeIn key={i} delay={i * 0.05} className="panel p-5">
              <span aria-hidden className="block h-px w-6 bg-gradient-to-r from-cyan to-violet" />
              <p className="mt-4 text-[15px] leading-[1.6]">{d}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {p.gallery.length > 0 && (
        <section aria-label="More screens" className="shell space-y-6 pb-[clamp(80px,10vw,140px)]">
          {p.gallery.map((g) => (
            <FadeIn key={g.src.src}>
              <figure className="overflow-hidden rounded-2xl border border-line/[0.1] bg-surface">
                <Image src={g.src} alt={g.alt} sizes="(min-width: 1320px) 1220px, 94vw" placeholder="blur" className="mx-auto h-auto w-full" />
              </figure>
            </FadeIn>
          ))}
        </section>
      )}

      <Link href={`/work/${next.slug}`} className="group block border-t border-line/[0.08]">
        <div className="shell flex items-end justify-between gap-6 py-[clamp(64px,9vw,120px)]">
          <div>
            <p className="text-[13px] text-faint">Next project</p>
            <p className="display mt-3 text-[clamp(2.4rem,6vw,4.8rem)] transition-transform duration-500 ease-out group-hover:translate-x-2">{next.name}</p>
            <p className="mt-2 text-[15px] text-muted">{next.line}</p>
          </div>
          <span className="grid h-14 w-14 flex-none place-items-center rounded-full border border-line/[0.14] transition-colors duration-300 group-hover:bg-fg group-hover:text-bg">
            <ArrowRight size={20} aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}
