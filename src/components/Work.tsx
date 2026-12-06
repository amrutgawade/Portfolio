'use client';

import Link from 'next/link';
import { PROJECTS, type Project } from '../data/site';
import { FadeIn, RevealImage, RiseLines } from './Motion';

/** Each featured project gets its own composition, so the section reads as a sequence of spreads, not a grid. */
const LAYOUTS = [
  { frame: 'md:col-span-12', text: 'md:col-span-12 md:grid md:grid-cols-12 md:gap-x-[var(--gutter)]', ratio: 'aspect-[16/10] md:aspect-[16/8]' },
  { frame: 'md:col-span-7', text: 'md:col-span-4 md:col-start-9 md:self-end', ratio: 'aspect-[16/11]' },
  { frame: 'md:col-span-7 md:col-start-6 md:row-start-1', text: 'md:col-span-4 md:col-start-1 md:row-start-1 md:self-end', ratio: 'aspect-[16/11]' },
  { frame: 'md:col-span-9 md:col-start-2', text: 'md:col-span-9 md:col-start-2 md:grid md:grid-cols-9 md:gap-x-[var(--gutter)]', ratio: 'aspect-[16/10]' },
];

function Feature({ p, i }: { p: Project; i: number }) {
  const l = LAYOUTS[i % LAYOUTS.length];
  const wide = i === 0 || i === 3;
  return (
    <article className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-7">
      <Link
        href={`/work/${p.slug}`}
        className={`group col-span-12 block ${l.frame}`}
        data-cursor="view"
        data-cursor-label="View"
        aria-label={`${p.name} case study`}
      >
        <div className="relative overflow-hidden rounded-[4px] p-[clamp(14px,3vw,44px)]" style={{ backgroundColor: p.tone }}>
          <RevealImage
            src={p.cover.src}
            alt={p.cover.alt}
            sizes={wide ? '(min-width: 820px) 90vw, 100vw' : '(min-width: 820px) 55vw, 100vw'}
            className={`w-full rounded-[3px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ${l.ratio}`}
            imgClassName="object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            parallax={0}
          />
        </div>
      </Link>
      <div className={`col-span-12 ${l.text}`}>
        <div className={wide ? 'md:col-span-6' : ''}>
          <h3 className="display text-[clamp(2.4rem,5vw,4.6rem)]">
            <Link href={`/work/${p.slug}`} className="link-line" data-cursor="link">
              {p.name}
            </Link>
          </h3>
          <p className="mt-4 max-w-[38ch] text-[18px] leading-[1.5] text-night-ink">{p.line}</p>
        </div>
        <dl className={`mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[14px] ${wide ? 'md:col-span-5 md:col-start-8 md:mt-3 md:self-end' : ''}`}>
          <div>
            <dt className="text-night-slate">Role</dt>
            <dd className="mt-1">{p.role}</dd>
          </div>
          <div>
            <dt className="text-night-slate">Context</dt>
            <dd className="mt-1">{p.context}</dd>
          </div>
          <div className="col-span-2">
            <dt className="sr-only">Built with</dt>
            <dd className="text-night-slate">{p.stack.slice(0, 4).join(', ')}</dd>
          </div>
          <div className="col-span-2">
            <dt className="sr-only">Live site</dt>
            <dd>
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="link-under" data-cursor="link">
                {p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-night py-[clamp(96px,12vw,180px)] text-night-ink">
      <div className="shell">
        <div className="mb-[clamp(56px,8vw,120px)] grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-6">
          <RiseLines as="h2" id="work-title" lines={['Selected work']} className="display col-span-12 text-[clamp(3.2rem,9vw,8.5rem)] md:col-span-8" />
          <FadeIn className="col-span-12 md:col-span-4 md:pb-4">
            <p className="max-w-[34ch] text-[17px] leading-[1.55] text-night-slate">
              Four sites and products that are live today. Each one opens into notes on the problem and how it was built.
            </p>
          </FadeIn>
        </div>

        <div className="space-y-[clamp(96px,13vw,200px)]">
          {PROJECTS.map((p, i) => (
            <Feature key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
