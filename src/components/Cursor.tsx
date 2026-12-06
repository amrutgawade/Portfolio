'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useFinePointer } from '../lib/hooks';

/**
 * A dot that sits exactly on the pointer and a ring that follows with a little lag.
 * Elements opt in to states with data-cursor="link | view | look | hide" and an optional data-cursor-label.
 * Links and buttons get the "link" state automatically. Touch devices never see it.
 */
type State = 'default' | 'link' | 'view' | 'look' | 'hide';

export function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>('default');
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add('has-cursor');
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      if (dot.current) dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    const over = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      const tagged = el?.closest<HTMLElement>('[data-cursor]');
      if (tagged) {
        setState((tagged.dataset.cursor as State) || 'link');
        setLabel(tagged.dataset.cursorLabel || '');
        return;
      }
      if (el?.closest('input, textarea, select')) {
        setState('hide');
        setLabel('');
        return;
      }
      setState(el?.closest('a, button, [role="button"], label') ? 'link' : 'default');
      setLabel('');
    };
    const leave = () => setVisible(false);
    const loop = () => {
      const k = reduce ? 1 : 0.18;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [fine, reduce]);

  if (!fine) return null;

  const size = { default: 34, link: 56, view: 104, look: 92, hide: 0 }[state];
  const filled = state === 'view' || state === 'look';

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0, transition: 'opacity .3s' }}>
      <div ref={ring} className="absolute left-0 top-0" style={{ willChange: 'transform' }}>
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[12px] font-medium tracking-[0.01em]"
          style={{
            width: size,
            height: size,
            border: filled ? '0px solid transparent' : '1px solid rgba(233,234,231,0.9)',
            background: filled ? '#E2981A' : 'transparent',
            color: '#1B1D21',
            mixBlendMode: filled ? 'normal' : 'difference',
            transition:
              'width .5s cubic-bezier(.16,1,.3,1), height .5s cubic-bezier(.16,1,.3,1), background-color .3s, border-color .3s',
          }}
        >
          <span style={{ opacity: filled && label ? 1 : 0, transition: 'opacity .25s .1s' }}>{label}</span>
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0" style={{ willChange: 'transform' }}>
        <div
          className="h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E9EAE7]"
          style={{ mixBlendMode: 'difference', opacity: filled || state === 'hide' ? 0 : 1, transition: 'opacity .2s' }}
        />
      </div>
    </div>
  );
}
