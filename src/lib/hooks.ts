'use client';

import type Lenis from 'lenis';
import { createContext, useContext, useEffect, useState } from 'react';

export type Smooth = {
  scrollTo: (target: string | number | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void;
  lenis: Lenis | null;
};

export const SmoothCtx = createContext<Smooth>({ scrollTo: () => {}, lenis: null });

export const EASE = [0.16, 1, 0.3, 1] as const;

export const useSmooth = () => useContext(SmoothCtx);

/** false until the opening loader has finished, so the hero entrance plays after it */
export const ReadyCtx = createContext(true);
export const useReady = () => useContext(ReadyCtx);

/** true only for a mouse or trackpad, never touch */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const set = () => setFine(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  return fine;
}
