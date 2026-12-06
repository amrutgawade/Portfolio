'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CodeXml, Download } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { PROJECTS, projectBySlug, type Project } from '../data/site';
import { EASE } from '../lib/hooks';
import { Pipeline, PRISM_STAGES } from './Diagrams';
import { FadeIn, RiseLines } from './Motion';

const PRISM_FACTS = [
  { k: 'Rust', v: 'six crates, native Windows' },
  { k: 'GPU', v: 'decoded and drawn on the graphics card' },
  { k: '1 frame', v: 'maximum frames in flight' },
  { k: 'v0.1.0', v: 'installer and portable build' },
];

function Featured() {
  const p = projectBySlug('prismdesk')!;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const dash = p.gallery[0];

  return (
    <article aria-labelledby="prism-title" className="panel overflow-hidden">
      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-14">
        <div className="flex flex-col">
          <p className="text-[13px] text-cyan">Featured product, {p.kind.toLowerCase()}</p>
          <h3 id="prism-title" className="mt-3 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-[-0.045em]">
            {p.name}
          </h3>
          <p className="mt-4 max-w-[30ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.45] text-muted">{p.line}</p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {PRISM_FACTS.map((f) => (
              <div key={f.k} className="border-l border-line/[0.12] pl-4">
                <dt className="text-[1.25rem] font-semibold tracking-[-0.03em]">{f.k}</dt>
                <dd className="mt-0.5 text-[13px] leading-[1.4] text-muted">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-10">
            <Link
              href={`/work/${p.slug}`}
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-[14px] font-medium text-bg"
            >
              Read the case study
              <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <a href={p.links[1].href} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-line/[0.14] px-4 text-[14px] hover:bg-fg/[0.05]">
              <Download size={15} aria-hidden /> Download
            </a>
            <a href={p.links[2].href} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-line/[0.14] px-4 text-[14px] hover:bg-fg/[0.05]">
              <CodeXml size={15} aria-hidden /> Source
            </a>
            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-1.5 px-2 text-[14px] text-muted hover:text-fg">
              Website <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>

        <div ref={ref} className="relative">
          <div className="relative overflow-hidden rounded-xl border border-line/[0.1] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
            <div className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] bg-[#15171d] px-3">
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
              <span className="ml-3 truncate font-mono text-[11px] text-white/40">amrutgawade.github.io/PrismDesk</span>
            </div>
            <div className="relative aspect-[16/10] bg-[#0b0c10]">
              <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1080px) 600px, 92vw" className="object-cover object-top" placeholder="blur" />
            </div>
          </div>
          <motion.div
            style={{ y }}
            className="absolute -bottom-8 -left-4 hidden w-[58%] overflow-hidden rounded-xl border border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:block lg:-left-10"
          >
            <Image src={dash.src} alt={dash.alt} sizes="340px" className="h-auto w-full" placeholder="blur" />
          </motion.div>
        </div>
      </div>

      <div className="border-t border-line/[0.08] bg-bg/40 p-6 sm:p-10 lg:px-14">
        <p className="mb-5 text-[13px] text-muted">
          From the phone to your screen, with nothing in between: <span className="text-fg">how a frame travels through PrismDesk</span>
        </p>
        <Pipeline stages={PRISM_STAGES} />
      </div>
    </article>
  );
}

function Tile({ p, wide, i }: { p: Project; wide: boolean; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className={`group ${wide ? 'md:col-span-7' : 'md:col-span-5'}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: (i % 2) * 0.08 }}
    >
      <Link href={`/work/${p.slug}`} className="block" aria-label={`${p.name}: ${p.line}`}>
        <div className="relative overflow-hidden rounded-2xl border border-line/[0.09] bg-surface p-3 transition-colors duration-500 group-hover:border-line/[0.18]">
          <div className={`relative overflow-hidden rounded-xl ${wide ? 'aspect-[16/10]' : 'aspect-[4/3.6]'}`}>
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              sizes={wide ? '(min-width: 820px) 56vw, 94vw' : '(min-width: 820px) 40vw, 94vw'}
              placeholder="blur"
              className="object-cover object-left-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
          </div>
          <span className="absolute right-6 top-6 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-fg text-bg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight size={16} aria-hidden />
          </span>
        </div>
      </Link>
      <div className="mt-5 flex items-start justify-between gap-6 px-1">
        <div>
          <h3 className="text-[1.35rem] font-semibold tracking-[-0.03em]">
            <Link href={`/work/${p.slug}`} className="link-u">
              {p.name}
            </Link>
          </h3>
          <p className="mt-1 max-w-[42ch] text-[15px] leading-[1.5] text-muted">{p.line}</p>
        </div>
        <span className="mt-1 flex-none rounded-full border border-line/[0.1] px-2.5 py-0.5 text-[12px] text-muted">{p.kind}</span>
      </div>
      <p className="mt-3 px-1 text-[13px] text-faint">{p.stack.slice(0, 4).join(', ')}</p>
    </motion.article>
  );
}

export function Work() {
  const rest = PROJECTS.filter((p) => p.slug !== 'prismdesk');
  return (
    <section id="work" aria-labelledby="work-title" className="py-[clamp(72px,9vw,128px)]">
      <div className="shell">
        <div className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <RiseLines as="h2" id="work-title" lines={['Products and sites', 'people use today.']} className="h2" />
          <FadeIn>
            <p className="lede max-w-[34ch]">A desktop app, a SaaS product and three client sites. All of them are live.</p>
          </FadeIn>
        </div>

        <Featured />

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-12">
          {rest.map((p, i) => (
            <Tile key={p.slug} p={p} i={i} wide={i === 0 || i === 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
