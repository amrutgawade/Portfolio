'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AppWindow, ArrowUpRight, Boxes, Database, Globe, MonitorSmartphone, Server } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, type ComponentType, type KeyboardEvent } from 'react';
import { CAPABILITIES, projectBySlug, type Capability } from '../data/site';
import { DeviceLink, PeerCall, Pipeline, PRISM_STAGES, RequestFlow, ResponsiveFrame, SchemaViz } from './Diagrams';
import { FadeIn, RiseLines } from './Motion';

const ICONS: Record<Capability['id'], ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>> = {
  web: Globe,
  saas: Boxes,
  api: Server,
  desktop: AppWindow,
  data: Database,
  devices: MonitorSmartphone,
};

function Visual({ id }: { id: Capability['id'] }) {
  switch (id) {
    case 'web': {
      const p = projectBySlug('oiaspl')!;
      return <ResponsiveFrame src={p.cover.src} alt={p.cover.alt} />;
    }
    case 'saas':
      return <PeerCall />;
    case 'api':
      return <RequestFlow />;
    case 'desktop':
      return (
        <div className="mx-auto max-w-[360px]">
          <Pipeline stages={PRISM_STAGES.slice(1)} compact />
        </div>
      );
    case 'data':
      return <SchemaViz />;
    case 'devices':
      return <DeviceLink />;
  }
}

export function Capabilities() {
  const [active, setActive] = useState<Capability['id']>('web');
  const reduce = useReducedMotion();
  const cap = CAPABILITIES.find((c) => c.id === active)!;

  // the hero's capability chips can open a tab here
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<Capability['id']>).detail);
    window.addEventListener('capability', on);
    return () => window.removeEventListener('capability', on);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = CAPABILITIES.length;
    const go = (j: number) => {
      const id = CAPABILITIES[(j + n) % n].id;
      setActive(id);
      document.getElementById(`cap-tab-${id}`)?.focus();
    };
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      go(i + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(i - 1);
    }
  };

  return (
    <section id="capabilities" aria-labelledby="cap-title" className="py-[clamp(72px,9vw,128px)]">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <RiseLines as="h2" id="cap-title" lines={['What I can build,', 'shown working.']} className="h2" />
          <FadeIn>
            <p className="lede max-w-[34ch]">Pick a kind of software to see how it works and the tools I use for it, in plain words.</p>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(260px,0.8fr)_2fr]">
          <div role="tablist" aria-label="Capabilities" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {CAPABILITIES.map((c, i) => {
              const Icon = ICONS[c.id];
              const on = c.id === active;
              return (
                <button
                  key={c.id}
                  id={`cap-tab-${c.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="cap-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative flex flex-none items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] transition-colors duration-300 lg:py-3.5 ${
                    on ? 'text-fg' : 'text-muted hover:bg-fg/[0.03] hover:text-fg'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="cap-active"
                      className="absolute inset-0 rounded-xl border border-line/[0.1] bg-surface"
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    />
                  )}
                  <span className={`relative grid h-8 w-8 place-items-center rounded-lg ${on ? 'bg-cyan/15 text-cyan' : 'bg-fg/[0.05]'}`}>
                    <Icon size={16} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="relative whitespace-nowrap font-medium tracking-[-0.01em]">{c.title}</span>
                </button>
              );
            })}
          </div>

          <div id="cap-panel" role="tabpanel" aria-labelledby={`cap-tab-${active}`} className="panel overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="grid md:grid-cols-[1.3fr_1fr]"
              >
                <div className="grid-bg flex min-h-[320px] items-center border-b border-line/[0.08] p-6 sm:p-8 md:border-b-0 md:border-r">
                  <div className="w-full">
                    <Visual id={active} />
                  </div>
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">{cap.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-muted">{cap.plain}</p>
                  <ul className="mt-6 divide-y divide-line/[0.07] border-y border-line/[0.07]">
                    {cap.tools.map((t) => (
                      <li key={t.name} className="flex items-baseline justify-between gap-4 py-2.5">
                        <span className="text-[14px] font-medium">{t.name}</span>
                        <span className="text-right text-[13px] text-muted">{t.does}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <p className="text-[12px] text-faint">Seen in</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {cap.proof.map((p) => (
                        <li key={p.label}>
                          {p.slug ? (
                            <Link
                              href={`/work/${p.slug}`}
                              className="inline-flex items-center gap-1 rounded-full bg-fg/[0.06] px-3 py-1 text-[13px] transition-colors duration-300 hover:bg-cyan/15 hover:text-cyan"
                            >
                              {p.label}
                              <ArrowUpRight size={12} aria-hidden />
                            </Link>
                          ) : (
                            <span className="inline-flex rounded-full border border-line/[0.1] px-3 py-1 text-[13px] text-muted">{p.label}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
