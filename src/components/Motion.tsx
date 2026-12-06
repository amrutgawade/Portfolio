'use client';

import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Image, { type StaticImageData } from 'next/image';
import { useRef, type ReactNode, type PointerEvent as RPointerEvent, type CSSProperties } from 'react';
import { EASE, useFinePointer } from '../lib/hooks';

/** Pulls its child toward the pointer while hovered. Mouse only. */
export function Magnetic({ children, strength = 0.32, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const onMove = (e: RPointerEvent) => {
    if (!fine || reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    ref.current.style.transition = 'transform .15s ease-out';
  };
  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0,0,0)';
    ref.current.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1)';
  };
  return (
    <span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`inline-block ${className}`}>
      {children}
    </span>
  );
}

/** Lines of display type that rise out of a mask when they enter view. */
export function RiseLines({
  lines,
  className = '',
  delay = 0,
  as: Tag = 'h2',
  play,
  id,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  play?: boolean;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const go = play ?? inView;
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: '108%' }}
            animate={go || reduce ? { y: '0%' } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Image that wipes open from the bottom, with a slow scale settle and a gentle scroll parallax. */
export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallax = 40,
  style,
  sizes,
  eager,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallax?: number;
  style?: CSSProperties;
  sizes?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-parallax, parallax]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={style}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={inView || reduce ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ y, scale: parallax ? 1.12 : 1 }}
        initial={reduce ? false : { scale: 1.3 }}
        animate={inView || reduce ? { scale: parallax ? 1.12 : 1 } : undefined}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? '100vw'}
          priority={eager}
          placeholder="blur"
          className={`object-cover ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}

/** A single word whose opacity follows scroll progress. */
export function ScrollWord({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}

/** Fades content in once, nothing more. */
export function FadeIn({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
