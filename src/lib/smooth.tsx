'use client';

import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SmoothCtx, type Smooth } from './hooks';

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const raf = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), touchMultiplier: 1.2 });
    setLenis(l);
    const loop = (time: number) => {
      l.raf(time);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf.current);
      l.destroy();
      setLenis(null);
    };
  }, [reduce]);

  const scrollTo = useCallback<Smooth['scrollTo']>(
    (target, opts = {}) => {
      const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
      if (el === null) return;
      if (lenis) {
        lenis.scrollTo(el as HTMLElement | number, { offset: opts.offset ?? 0, immediate: opts.immediate, duration: 1.4 });
        return;
      }
      if (typeof el === 'number') window.scrollTo({ top: el, behavior: opts.immediate ? 'auto' : 'smooth' });
      else el.scrollIntoView({ behavior: opts.immediate || reduce ? 'auto' : 'smooth' });
    },
    [lenis, reduce],
  );

  return <SmoothCtx.Provider value={{ scrollTo, lenis }}>{children}</SmoothCtx.Provider>;
}
