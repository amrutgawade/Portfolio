'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { DAILY_TOOLS, LAYERS } from '../data/site';
import { EASE } from '../lib/hooks';
import { RiseLines } from './Motion';

/** Small drawings on each plate: an interface sketch, a service graph, a table. */
function PlateArt({ id }: { id: string }) {
  const stroke = 'currentColor';
  if (id === 'interface')
    return (
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
        <rect x="18" y="18" width="164" height="164" rx="6" fill="none" stroke={stroke} strokeWidth="1.2" />
        <line x1="18" y1="40" x2="182" y2="40" stroke={stroke} strokeWidth="1" />
        <rect x="32" y="56" width="78" height="10" rx="2" fill={stroke} opacity=".9" />
        <rect x="32" y="74" width="56" height="6" rx="2" fill={stroke} opacity=".45" />
        <rect x="32" y="96" width="136" height="64" rx="3" fill="none" stroke={stroke} strokeWidth="1" />
        <rect x="124" y="56" width="44" height="24" rx="12" fill={stroke} opacity=".9" />
      </svg>
    );
  if (id === 'services')
    return (
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
        <rect x="18" y="18" width="164" height="164" rx="6" fill="none" stroke={stroke} strokeWidth="1.2" />
        {[
          [100, 60],
          [52, 128],
          [100, 140],
          [148, 128],
        ].map(([x, y], i) => (
          <g key={i}>
            {i > 0 && <line x1="100" y1="60" x2={x} y2={y} stroke={stroke} strokeWidth="1" />}
            <circle cx={x} cy={y} r={i === 0 ? 13 : 9} fill={i === 0 ? stroke : 'none'} stroke={stroke} strokeWidth="1.2" />
          </g>
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <rect x="18" y="18" width="164" height="164" rx="6" fill="none" stroke={stroke} strokeWidth="1.2" />
      {[0, 1, 2, 3, 4].map((r) => (
        <line key={r} x1="18" y1={50 + r * 26} x2="182" y2={50 + r * 26} stroke={stroke} strokeWidth="1" opacity={r === 0 ? 1 : 0.5} />
      ))}
      {[70, 126].map((x) => (
        <line key={x} x1={x} y1="18" x2={x} y2="182" stroke={stroke} strokeWidth="1" opacity=".5" />
      ))}
      <rect x="18" y="18" width="164" height="32" fill={stroke} opacity=".14" />
    </svg>
  );
}

export function Craft() {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { once: true, margin: '0px 0px -20% 0px' });
  const reduce = useReducedMotion();
  const layer = LAYERS[active];

  return (
    <section id="craft" aria-labelledby="craft-title" className="relative overflow-hidden bg-paper py-[clamp(96px,12vw,180px)]">
      <div className="shell grid grid-cols-12 gap-x-[var(--gutter)] gap-y-16">
        <div className="col-span-12 lg:col-span-5">
          <RiseLines as="h2" id="craft-title" lines={['Three layers,', 'one person.']} className="display text-[clamp(2.8rem,6vw,5.6rem)]" />
          <p className="mt-8 max-w-[40ch] text-[17px] leading-[1.6] text-slate">
            Most of what I build runs top to bottom, from the database to the button. Pick a layer to see what I use there, and
            where I have used it.
          </p>

          <div role="group" aria-label="Layers" className="mt-12 border-t border-rule">
            {LAYERS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                className="group flex w-full items-baseline justify-between border-b border-rule py-5 text-left"
              >
                <span
                  className={`display text-[clamp(1.9rem,3vw,2.6rem)] transition-[color,transform] duration-500 ease-out ${
                    active === i ? 'translate-x-0 text-ink' : 'text-slate group-hover:translate-x-1.5'
                  }`}
                >
                  {l.name}
                </span>
                <span
                  aria-hidden
                  className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${active === i ? 'bg-marigold' : 'bg-transparent ring-1 ring-rule'}`}
                />
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[190px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={layer.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="max-w-[44ch] text-[17px] leading-[1.6]">{layer.what}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {layer.tools.map((t) => (
                    <li key={t} className="rounded-full border border-rule px-3.5 py-1.5 text-[14px]">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[14px] text-slate">Used in {layer.seenIn.join(', ')}.</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div ref={stage} className="col-span-12 lg:col-span-6 lg:col-start-7" aria-hidden>
          <div className="relative h-[clamp(340px,44vw,560px)] w-full [perspective:1800px] lg:sticky lg:top-[calc(50svh-280px)]">
            <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)]">
              {LAYERS.map((l, i) => {
                const level = LAYERS.length - 1 - i; // interface on top
                const isActive = active === i;
                const gap = 'clamp(46px, 5vw, 72px)';
                const lift = isActive ? 34 : 0;
                return (
                  <motion.div
                    key={l.id}
                    onClick={() => setActive(i)}
                    className="absolute left-0 top-0 cursor-pointer"
                    style={{ width: 'clamp(190px,21vw,290px)', height: 'clamp(190px,21vw,290px)', transformStyle: 'preserve-3d' }}
                    initial={reduce ? false : { opacity: 0, z: -200 }}
                    animate={
                      inView || reduce
                        ? { opacity: 1, z: 0, transition: { duration: 1.2, ease: EASE, delay: 0.15 * (LAYERS.length - level) } }
                        : undefined
                    }
                  >
                    <div
                      className={`absolute inset-0 rounded-[10px] border p-5 transition-[transform,background-color,border-color,color,box-shadow] duration-700 ease-out ${
                        isActive
                          ? 'border-ink bg-ink text-marigold shadow-[0_60px_80px_-40px_rgba(0,0,0,0.55)] dark:text-[#9A5B00]'
                          : 'border-rule bg-studio text-slate shadow-[0_30px_50px_-34px_rgba(0,0,0,0.35)]'
                      }`}
                      style={{ transform: `translate(-50%, -50%) translateZ(calc(${level - 1} * ${gap} + ${lift}px))` }}
                    >
                      <PlateArt id={l.id} />
                      <span
                        className={`absolute bottom-3 right-4 text-[13px] ${isActive ? 'text-studio' : 'text-slate'}`}
                      >
                        {l.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="col-span-12 border-t border-rule pt-6 text-[15px] text-slate">
          Every day, whatever the layer: {DAILY_TOOLS.join(', ')}.
        </p>
      </div>
    </section>
  );
}
