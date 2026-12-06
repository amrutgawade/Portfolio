'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { PERSON } from '../data/site';
import { EASE, useFinePointer, useReady } from '../lib/hooks';
import { useGoTo } from '../lib/nav';
import { Magnetic } from './Motion';

/**
 * The hero is drawn twice from the same layout: the surface people see, and an x-ray of what holds it up
 * (the grid, the type spec, the stack). A lens follows the mouse and cuts through to the x-ray;
 * the "Look underneath" button opens it fully for touch and keyboard users.
 */
type Variant = 'surface' | 'xray';

function Layer({ variant, play }: { variant: Variant; play: boolean }) {
  const x = variant === 'xray';
  const goTo = useGoTo();
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    x || reduce
      ? {}
      : {
          initial: { y: '110%' },
          animate: play ? { y: '0%' } : undefined,
          transition: { duration: 1.25, ease: EASE, delay: 0.1 + i * 0.1 },
        };

  return (
    <div
      className={`relative grid min-h-[100svh] grid-cols-12 content-end gap-x-[var(--gutter)] px-[var(--gutter)] pb-10 pt-28 md:pb-12 ${
        x ? 'bg-xray text-xray-ink' : 'text-ink'
      }`}
    >
      {x && (
        <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-12 gap-x-[var(--gutter)] px-[var(--gutter)]">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-full bg-xray-accent/[0.05] outline outline-1 outline-xray-accent/[0.1]" />
          ))}
        </div>
      )}

      {/* portrait */}
      <div className="relative col-span-9 col-start-4 row-start-1 self-end sm:col-span-6 sm:col-start-7 lg:absolute lg:bottom-0 lg:right-[var(--gutter)] lg:h-[min(84svh,1000px)]">
        {!x && (
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-x-[35%] -top-[12%] bottom-0 opacity-[var(--spot)] transition-opacity duration-700"
            style={{ background: 'radial-gradient(closest-side at 50% 42%, rgb(150 153 158 / 0.34), rgb(150 153 158 / 0.12) 55%, transparent)' }}
          />
        )}
        <motion.div
          className="relative aspect-[896/1110] w-full lg:h-full lg:w-auto"
          initial={x || reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={play ? { clipPath: 'inset(0% 0 0 0)' } : undefined}
          transition={{ duration: 1.6, ease: EASE, delay: 0.25 }}
        >
          <Image
            src={PERSON.portrait}
            alt={x ? '' : 'Portrait of Amrut Gawade in a white shirt'}
            priority={!x}
            sizes="(min-width: 1080px) 46vw, (min-width: 640px) 50vw, 75vw"
            className={`relative h-full w-full object-cover ${
              x ? '[filter:grayscale(1)_contrast(1.05)_brightness(0.55)] dark:[filter:grayscale(1)_contrast(1.05)_brightness(1.05)]' : ''
            }`}
          />
          {x && (
            <>
              <span className="absolute inset-0 border border-xray-accent/70" />
              {[
                'left-0 top-0 -translate-x-1/2 -translate-y-1/2',
                'right-0 top-0 translate-x-1/2 -translate-y-1/2',
                'left-0 bottom-0 -translate-x-1/2 translate-y-1/2',
                'right-0 bottom-0 translate-x-1/2 translate-y-1/2',
              ].map((p) => (
                <span key={p} className={`absolute h-2 w-2 bg-xray-accent ${p}`} />
              ))}
              <span className="absolute -top-7 left-0 font-mono text-[11px] text-xray-accent">portrait-cut.webp, 896 × 1110, alpha matte, 68 KB</span>
              <span className="absolute -right-1 top-1/2 origin-right -translate-y-1/2 translate-x-full rotate-90 whitespace-nowrap pl-3 font-mono text-[11px] text-xray-accent">
                aspect 0.807
              </span>
            </>
          )}
        </motion.div>
      </div>

      {/* name */}
      <h1
        className={`display relative z-10 col-span-12 row-start-2 -mt-[0.9em] text-[clamp(4.2rem,17vw,9rem)] lg:col-span-9 lg:row-start-1 lg:mt-0 lg:text-[clamp(6rem,12.6vw,13.5rem)] ${
          x ? '[-webkit-text-stroke:1px_rgb(var(--xray-fg))] text-transparent' : ''
        }`}
        aria-hidden={x || undefined}
        translate="no"
      >
        {x && <span className="absolute -top-6 left-0 font-mono text-[11px] tracking-normal text-xray-accent [-webkit-text-stroke:0]">Zodiak Light, 13.5rem, tracking −0.03em, leading 0.95</span>}
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span className="block" {...rise(0)}>
            {PERSON.first}
          </motion.span>
        </span>{' '}
        <span className="block overflow-hidden pb-[0.06em] pl-[0.5em] lg:pl-[0.9em]">
          <motion.span className="block" {...rise(1)}>
            {PERSON.last}
          </motion.span>
        </span>
        {x && <span className="pointer-events-none absolute -bottom-1 left-0 right-0 border-b border-dashed border-xray-accent/70" />}
      </h1>

      {/* intro */}
      <motion.div
        className="relative z-10 col-span-12 row-start-3 mt-8 grid gap-7 sm:max-w-[34rem] lg:col-span-7 lg:row-start-2 lg:mt-10 lg:max-w-none lg:grid-cols-[minmax(0,26rem)_auto] lg:items-end"
        initial={x || reduce ? false : { opacity: 0, y: 16 }}
        animate={play ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1, ease: EASE, delay: 0.75 }}
      >
        {x ? (
          <p className="text-[18px] leading-[1.5]">
            Underneath: <span className="text-xray-accent">C#, ASP.NET Core and SQL Server</span> carrying insurance claims at Health
            India TPA. On top: <span className="text-xray-accent">React and Next.js</span>.
          </p>
        ) : (
          <p className="text-[18px] leading-[1.5]">
            Software engineer in Mumbai. I work on both sides of the screen: the systems underneath, and the interfaces people
            touch.
          </p>
        )}
        <div className="flex items-center gap-7 text-[15px]">
          {x ? (
            <span className="font-mono text-[12px] text-xray-accent">GET /work 200 OK</span>
          ) : (
            <>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => goTo('work')}
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pl-6 pr-5 text-paper transition-[transform,background-color] duration-300 hover:bg-ink/85 active:scale-[0.97]"
                >
                  See the work
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform duration-500 ease-out group-hover:translate-y-0.5">
                    <path d="M7 1v12M1.5 7.5 7 13l5.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
              </Magnetic>
              <button type="button" onClick={() => goTo('contact')} className="link-under">
                Get in touch
              </button>
            </>
          )}
        </div>
      </motion.div>

      {/* bottom meta */}
      <div
        className={`relative z-10 col-span-12 row-start-4 mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-[14px] lg:mt-16 ${
          x ? 'border-xray-ink/15 text-xray-ink/60' : 'border-rule text-slate'
        }`}
      >
        {x ? (
          <span className="font-mono text-[11px] text-xray-accent">12 columns, gutter clamp(20px, 4.2vw, 64px)</span>
        ) : (
          <span>
            Currently {PERSON.role} at{' '}
            <a href={PERSON.companyUrl} target="_blank" rel="noreferrer" className="link-under text-ink">
              {PERSON.company}
            </a>
          </span>
        )}
        <span className="invisible" aria-hidden>
          Look underneath
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const play = useReady();
  const wrap = useRef<HTMLElement>(null);
  const xray = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0, hover: false, open: false });

  useEffect(() => {
    state.current.open = open;
    const el = wrap.current;
    if (!el) return;
    const s = state.current;
    if (open) {
      const btn = el.querySelector<HTMLElement>('[data-lens-toggle]')?.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      if (btn) {
        s.tx = btn.left + btn.width / 2 - box.left;
        s.ty = btn.top + btn.height / 2 - box.top;
        if (!s.hover) {
          s.x = s.tx;
          s.y = s.ty;
        }
      }
      s.tr = Math.hypot(box.width, box.height);
    } else {
      s.tr = s.hover && fine ? 150 : 0;
    }
  }, [open, fine]);

  useEffect(() => {
    let raf = 0;
    const s = state.current;
    const loop = () => {
      const k = reduce ? 1 : 0.14;
      const kr = reduce ? 1 : s.open ? 0.06 : 0.12;
      s.x += (s.tx - s.x) * k;
      s.y += (s.ty - s.y) * k;
      s.r += (s.tr - s.r) * kr;
      if (Math.abs(s.tr - s.r) < 0.3) s.r = s.tr;
      if (xray.current) {
        xray.current.style.clipPath = `circle(${s.r.toFixed(1)}px at ${s.x.toFixed(1)}px ${s.y.toFixed(1)}px)`;
        xray.current.style.visibility = s.r < 0.5 ? 'hidden' : 'visible';
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${s.x - s.r}px, ${s.y - s.r}px, 0)`;
        ring.current.style.width = ring.current.style.height = `${s.r * 2}px`;
        ring.current.style.opacity = s.r > 4 && !s.open ? '1' : '0';
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !wrap.current) return;
    const box = wrap.current.getBoundingClientRect();
    const s = state.current;
    s.tx = e.clientX - box.left;
    s.ty = e.clientY - box.top;
    if (!s.hover) {
      s.x = s.tx;
      s.y = s.ty;
    }
    s.hover = true;
    if (!s.open) s.tr = 150;
  };
  const onLeave = () => {
    const s = state.current;
    s.hover = false;
    if (!s.open) s.tr = 0;
  };

  return (
    <section
      ref={wrap}
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden bg-studio grain"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor={fine && !open ? 'look' : undefined}
      data-cursor-label="Look"
    >
      <Layer variant="surface" play={play} />
      <div ref={xray} aria-hidden className="pointer-events-none absolute inset-0 z-20" style={{ visibility: 'hidden', clipPath: 'circle(0px at 0 0)' }}>
        <Layer variant="xray" play />
      </div>
      <div ref={ring} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 rounded-full border border-xray-accent" style={{ opacity: 0 }} />

      <div className="pointer-events-none absolute inset-x-0 bottom-10 z-30 px-[var(--gutter)] md:bottom-12">
        <div className="flex justify-end">
          <button
            type="button"
            data-lens-toggle
            data-cursor="link"
            aria-pressed={open}
            onClick={() => setOpen((o) => !o)}
            className={`pointer-events-auto -mb-[5px] inline-flex items-center gap-2.5 pt-5 text-[14px] transition-colors duration-500 ${
              open ? 'text-xray-ink' : 'text-ink'
            }`}
          >
            <span className={`relative inline-block h-3 w-3 rounded-full border ${open ? 'border-xray-accent bg-xray-accent' : 'border-current'}`} />
            {open ? 'Back to the surface' : 'Look underneath'}
          </button>
        </div>
      </div>
    </section>
  );
}
