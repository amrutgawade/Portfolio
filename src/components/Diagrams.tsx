'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import Image, { type StaticImageData } from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import { EASE } from '../lib/hooks';

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

function SignalDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="rgb(var(--cyan))" />
        <stop offset="100%" stopColor="rgb(var(--violet))" />
      </linearGradient>
    </defs>
  );
}

/** A dot that travels a connector, forever. Horizontal on wide screens, vertical when stacked. */
function Flow({ delay = 0, dir = 'responsive' }: { delay?: number; dir?: 'x' | 'y' | 'responsive' }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const anim =
    dir === 'x'
      ? 'animate-[travel-x_1.6s_linear_infinite]'
      : dir === 'y'
        ? 'animate-[travel-y_1.6s_linear_infinite]'
        : 'animate-[travel-y_1.6s_linear_infinite] md:animate-[travel-x_1.6s_linear_infinite]';
  return (
    <span
      aria-hidden
      className={`absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_10px_rgb(var(--cyan))] ${anim} ${
        dir === 'x' ? 'top-1/2' : dir === 'y' ? 'left-1/2' : 'left-1/2 md:top-1/2'
      }`}
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Hero: the system map                                                */
/* ------------------------------------------------------------------ */

type MapNode = { id: string; label: string; sub: string; x: number; y: number; w?: number };

const NODES: MapNode[] = [
  { id: 'web', label: 'Browser', sub: 'Next.js, React', x: 90, y: 46 },
  { id: 'mobile', label: 'Phone', sub: 'Mobile-first UI', x: 260, y: 46 },
  { id: 'desktop', label: 'Desktop', sub: 'Rust, Direct3D', x: 430, y: 46 },
  { id: 'api', label: 'API', sub: 'REST, auth, rules', x: 260, y: 168, w: 210 },
  { id: 'net', label: 'ASP.NET Core', sub: 'C#', x: 90, y: 290 },
  { id: 'node', label: 'Node.js', sub: 'Express, Socket.io', x: 260, y: 290 },
  { id: 'spring', label: 'Spring Boot', sub: 'Java', x: 430, y: 290 },
  { id: 'mssql', label: 'SQL Server', sub: 'Relational', x: 90, y: 412 },
  { id: 'mongo', label: 'MongoDB', sub: 'Documents', x: 260, y: 412 },
  { id: 'mysql', label: 'MySQL', sub: 'Relational', x: 430, y: 412 },
];
const EDGES: [string, string][] = [
  ['web', 'api'],
  ['mobile', 'api'],
  ['desktop', 'api'],
  ['api', 'net'],
  ['api', 'node'],
  ['api', 'spring'],
  ['net', 'mssql'],
  ['node', 'mongo'],
  ['spring', 'mysql'],
];
const ROUTES = [
  {
    path: ['web', 'api', 'net', 'mssql'],
    say: 'A page asks for something. The API checks who is asking, C# applies the business rules, and SQL Server keeps the record.',
  },
  {
    path: ['mobile', 'api', 'node', 'mongo'],
    say: 'A phone sends a message. The API lets it through, Node.js passes it on in real time, and MongoDB stores it.',
  },
  {
    path: ['desktop', 'api', 'spring', 'mysql'],
    say: 'A desktop app saves an order. The API validates it, Java runs the logic, and MySQL writes it down safely.',
  },
];
const NH = 52;
const NW = 148;
const byId = (id: string) => NODES.find((n) => n.id === id)!;
const edgePath = (a: MapNode, b: MapNode) => {
  const y1 = a.y + NH / 2;
  const y2 = b.y - NH / 2;
  const m = (y1 + y2) / 2;
  return `M ${a.x} ${y1} C ${a.x} ${m}, ${b.x} ${m}, ${b.x} ${y2}`;
};

export function SystemMap({ play = true }: { play?: boolean }) {
  const reduce = useReducedMotion();
  const [route, setRoute] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || reduce) return;
    const t = setInterval(() => setRoute((r) => (r + 1) % ROUTES.length), 4200);
    return () => clearInterval(t);
  }, [held, reduce]);

  const active = ROUTES[route].path;
  const onEdge = (a: string, b: string) => {
    const i = active.indexOf(a);
    return i !== -1 && active[i + 1] === b;
  };
  const pick = (id: string) => {
    const r = ROUTES.findIndex((x) => x.path.includes(id) && id !== 'api');
    if (r !== -1) setRoute(r);
  };

  return (
    <figure className="relative">
      <svg
        viewBox="0 0 520 470"
        className="h-auto w-full overflow-visible"
        role="group"
        aria-label="A system diagram: browser, phone and desktop clients call one API, which uses ASP.NET Core, Node.js and Spring Boot services, each backed by a database."
        onMouseLeave={() => setHeld(false)}
      >
        <SignalDefs id="sig-map" />
        {EDGES.map(([a, b], i) => {
          const d = edgePath(byId(a), byId(b));
          const on = onEdge(a, b);
          return (
            <g key={`${a}-${b}`}>
              <motion.path
                d={d}
                fill="none"
                strokeWidth={1}
                className="stroke-line/[0.16]"
                initial={reduce ? false : { pathLength: 0 }}
                animate={play ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: 0.3 + i * 0.05 }}
              />
              <path
                d={d}
                fill="none"
                stroke="url(#sig-map)"
                strokeWidth={1.5}
                style={{ opacity: on ? 1 : 0, transition: 'opacity .5s' }}
              />
            </g>
          );
        })}

        {/* packets for the active route, restarted whenever the route changes */}
        {!reduce && play && (
          <g key={route}>
            {active.slice(0, -1).map((a, k) => {
              const d = edgePath(byId(a), byId(active[k + 1]));
              return (
                <circle key={a} r={3.5} fill="rgb(var(--cyan))" visibility="hidden" style={{ filter: 'drop-shadow(0 0 6px rgb(var(--cyan)))' }}>
                  <set attributeName="visibility" to="visible" begin={`${0.2 + k * 0.75}s`} />
                  <animateMotion dur="0.75s" begin={`${0.2 + k * 0.75}s`} fill="freeze" path={d} calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" />
                  <set attributeName="visibility" to="hidden" begin={`${0.2 + (k + 1) * 0.75}s`} />
                </circle>
              );
            })}
          </g>
        )}

        {NODES.map((n, i) => {
          const w = n.w ?? NW;
          const on = active.includes(n.id);
          return (
            <motion.g
              key={n.id}
              tabIndex={0}
              role="button"
              aria-label={`${n.label}, ${n.sub}`}
              aria-pressed={on}
              className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-cyan"
              onMouseEnter={() => {
                setHeld(true);
                pick(n.id);
              }}
              onFocus={() => {
                setHeld(true);
                pick(n.id);
              }}
              onBlur={() => setHeld(false)}
              onClick={() => {
                setHeld(true);
                pick(n.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  pick(n.id);
                }
              }}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={play ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.04 }}
            >
              <rect
                x={n.x - w / 2}
                y={n.y - NH / 2}
                width={w}
                height={NH}
                rx={12}
                className="fill-surface"
                stroke={on ? 'url(#sig-map)' : 'rgb(var(--line) / 0.13)'}
                strokeWidth={on ? 1.5 : 1}
                style={{ transition: 'stroke .4s' }}
              />
              <circle cx={n.x - w / 2 + 16} cy={n.y} r={3} className={on ? 'fill-cyan' : 'fill-faint/50'} style={{ transition: 'fill .4s' }} />
              <text x={n.x - w / 2 + 28} y={n.y - 3} className="fill-fg text-[13px] font-medium" style={{ letterSpacing: '-0.01em' }}>
                {n.label}
              </text>
              <text x={n.x - w / 2 + 28} y={n.y + 13} className="fill-faint font-mono text-[10px]">
                {n.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <figcaption className="mt-5 min-h-[4.8em] text-[14px] leading-[1.6] text-muted" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.span
            key={route}
            className="block"
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
          >
            {ROUTES[route].say}
          </motion.span>
        </AnimatePresence>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* A pipeline of stages, used for PrismDesk                            */
/* ------------------------------------------------------------------ */

export type Stage = { name: string; tech: string; plain: string };

export const PRISM_STAGES: Stage[] = [
  { name: 'Phone', tech: 'H.264 / H.265 encoder', plain: 'The phone compresses its screen' },
  { name: 'USB tunnel', tech: 'scrcpy-compatible', plain: 'Frames travel down the cable' },
  { name: 'GPU decode', tech: 'Media Foundation', plain: 'The graphics card unpacks them' },
  { name: 'Colour', tech: 'NV12 → RGB, BT.709', plain: 'A shader turns them into pixels' },
  { name: 'Swapchain', tech: 'D3D11 flip-model, 1 frame', plain: 'Shown the moment they land' },
];

export function Pipeline({ stages, compact = false }: { stages: Stage[]; compact?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  return (
    <ol ref={ref} className={`flex flex-col ${compact ? '' : 'md:flex-row md:items-stretch'}`} aria-label="Pipeline">
      {stages.map((s, i) => (
        <Fragment key={s.name}>
          <motion.li
            className={`relative rounded-xl border border-line/[0.1] bg-surface p-4 ${compact ? '' : 'md:flex-1'}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
          >
            <p className="text-[14px] font-medium tracking-[-0.01em]">{s.name}</p>
            <p className="mt-1 font-mono text-[11px] text-cyan">{s.tech}</p>
            <p className="mt-2 text-[13px] leading-[1.45] text-muted">{s.plain}</p>
          </motion.li>
          {i < stages.length - 1 && (
            <li aria-hidden className={`relative mx-auto h-6 w-px bg-line/[0.15] ${compact ? '' : 'md:mx-0 md:my-auto md:h-px md:w-6 md:flex-none'}`}>
              {inView && <Flow delay={i * 0.32} dir={compact ? 'y' : 'responsive'} />}
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Capability visuals                                                  */
/* ------------------------------------------------------------------ */

/** A browser window that breathes between desktop and phone widths, showing a real site. */
export function ResponsiveFrame({ src, alt }: { src: StaticImageData; alt: string }) {
  const reduce = useReducedMotion();
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setNarrow((n) => !n), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <div className="flex h-[280px] items-center justify-center">
      <motion.div
        className="flex h-full flex-col overflow-hidden rounded-xl border border-line/[0.12] bg-raised shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
        initial={false}
        animate={{ width: narrow ? '38%' : '100%' }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <div className="flex h-7 flex-none items-center gap-1.5 border-b border-line/[0.08] px-3">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 flex-none rounded-full bg-fg/15" />
          ))}
          <span className="ml-3 h-3.5 min-w-0 flex-1 rounded bg-fg/[0.06]" />
        </div>
        <div className="relative flex-1">
          <Image src={src} alt={alt} fill sizes="(min-width: 1080px) 560px, 90vw" className="object-cover object-[30%_top]" />
        </div>
      </motion.div>
    </div>
  );
}

/** Two people on a call: signalling goes through the server, video goes straight between them. */
export function PeerCall() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Two browsers connect through a signalling server, then send video directly to each other.">
      <SignalDefs id="sig-call" />
      {/* server */}
      <rect x={175} y={18} width={170} height={54} rx={12} className="fill-surface stroke-line/[0.13]" />
      <text x={260} y={42} textAnchor="middle" className="fill-fg text-[16px] font-medium">Server</text>
      <text x={260} y={58} textAnchor="middle" className="fill-faint font-mono text-[13px]">Node.js, Socket.io</text>
      {/* signalling lines */}
      <path id="sigL" d="M 110 160 C 110 100, 200 80, 220 70" fill="none" strokeDasharray="4 5" className="stroke-faint/60" />
      <path id="sigR" d="M 410 160 C 410 100, 320 80, 300 70" fill="none" strokeDasharray="4 5" className="stroke-faint/60" />
      <text x={86} y={104} className="fill-faint text-[14px]">who&apos;s calling</text>
      <text x={372} y={104} className="fill-faint text-[14px]">who&apos;s answering</text>
      {/* peers */}
      {[110, 410].map((x, i) => (
        <g key={x}>
          <rect x={x - 80} y={160} width={160} height={110} rx={14} className="fill-surface stroke-line/[0.13]" />
          <circle cx={x} cy={200} r={16} className="fill-fg/10" />
          <rect x={x - 26} y={222} width={52} height={22} rx={11} className="fill-fg/10" />
          <text x={x - 68} y={262} className="fill-muted text-[14px]">{i === 0 ? 'Browser A' : 'Browser B'}</text>
        </g>
      ))}
      {/* direct media */}
      <path id="media" d="M 190 215 L 330 215" stroke="url(#sig-call)" strokeWidth={2} fill="none" />
      <text x={260} y={204} textAnchor="middle" className="fill-fg text-[14px] font-medium">video, peer to peer</text>
      <text x={260} y={236} textAnchor="middle" className="fill-faint font-mono text-[13px]">WebRTC, encrypted</text>
      {!reduce && (
        <>
          <circle r={3.5} fill="rgb(var(--cyan))">
            <animateMotion dur="1.4s" repeatCount="indefinite" path="M 190 215 L 330 215" />
          </circle>
          <circle r={3.5} fill="rgb(var(--violet))">
            <animateMotion dur="1.4s" begin="0.7s" repeatCount="indefinite" path="M 330 215 L 190 215" />
          </circle>
          <circle r={2.5} className="fill-faint">
            <animateMotion dur="2.4s" repeatCount="indefinite" path="M 110 160 C 110 100, 200 80, 220 70" />
          </circle>
        </>
      )}
    </svg>
  );
}

const REQUEST_STEPS = [
  { name: 'Request', plain: 'The app asks' },
  { name: 'Auth', plain: 'Who is asking?' },
  { name: 'Validate', plain: 'Does it make sense?' },
  { name: 'Rules', plain: 'Apply the business logic' },
  { name: 'Database', plain: 'Read or write the record' },
  { name: '200 OK', plain: 'A clear answer back' },
];

/** The life of one API request, step by step. */
export function RequestFlow() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? REQUEST_STEPS.length - 1 : 0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setStep((s) => (s + 1) % (REQUEST_STEPS.length + 2)), 700);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <ol className="relative mx-auto max-w-[420px] space-y-2.5" aria-label="The steps of an API request">
      <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-px bg-line/[0.14]" />
      {REQUEST_STEPS.map((s, i) => {
        const done = i <= step;
        return (
          <li key={s.name} className="relative flex items-center gap-4">
            <span
              className={`relative z-10 grid h-[31px] w-[31px] flex-none place-items-center rounded-full border font-mono text-[11px] transition-colors duration-300 ${
                done ? 'border-cyan bg-cyan/15 text-cyan' : 'border-line/[0.15] bg-surface text-faint'
              }`}
            >
              {i + 1}
            </span>
            <div
              className={`flex flex-1 items-baseline justify-between gap-4 rounded-lg border px-4 py-2.5 transition-colors duration-300 ${
                i === step ? 'border-cyan/40 bg-cyan/[0.06]' : 'border-line/[0.08] bg-surface'
              }`}
            >
              <span className="text-[11px] font-medium">{s.name}</span>
              <span className="text-[12px] text-muted">{s.plain}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const TABLES = [
  { name: 'Member', cols: ['id', 'name', 'policy_id'], x: 20, y: 30 },
  { name: 'Policy', cols: ['id', 'insurer', 'sum_insured'], x: 300, y: 20 },
  { name: 'Claim', cols: ['id', 'member_id', 'amount', 'status'], x: 160, y: 170 },
];

/** An illustrative schema: how a claim connects to a member and a policy. */
export function SchemaViz() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const row = 22;
  return (
    <svg ref={ref} viewBox="0 0 520 320" className="h-auto w-full" role="img" aria-label="An example schema: a claim belongs to a member, and a member holds a policy.">
      <SignalDefs id="sig-db" />
      {[
        'M 180 82 C 240 82, 240 72, 300 72',
        'M 100 126 C 100 200, 130 228, 160 228',
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="url(#sig-db)"
          strokeWidth={1.5}
          initial={reduce ? false : { pathLength: 0 }}
          animate={inView || reduce ? { pathLength: 1 } : undefined}
          transition={{ duration: 1, ease: EASE, delay: 0.5 + i * 0.3 }}
        />
      ))}
      {TABLES.map((t, ti) => (
        <motion.g
          key={t.name}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE, delay: ti * 0.12 }}
        >
          <rect x={t.x} y={t.y} width={180} height={42 + t.cols.length * row} rx={10} className="fill-surface stroke-line/[0.13]" />
          <text x={t.x + 14} y={t.y + 22} className="fill-fg text-[16px] font-medium">{t.name}</text>
          <line x1={t.x} x2={t.x + 180} y1={t.y + 32} y2={t.y + 32} className="stroke-line/[0.1]" />
          {t.cols.map((c, ci) => (
            <text key={c} x={t.x + 14} y={t.y + 50 + ci * row} className={`font-mono text-[14px] ${c === 'id' ? 'fill-cyan' : 'fill-muted'}`}>
              {c}
            </text>
          ))}
        </motion.g>
      ))}
      <text x={20} y={306} className="fill-faint text-[14px]">Example only: how a claim links to a member and a policy.</text>
    </svg>
  );
}

/** A phone talking to a PC over USB, both ways. */
export function DeviceLink() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="An Android phone connected to a Windows PC by USB. Screen and audio flow to the PC; taps, keys and clipboard flow back.">
      <SignalDefs id="sig-dev" />
      {/* phone */}
      <rect x={40} y={40} width={110} height={220} rx={20} className="fill-surface stroke-line/[0.16]" />
      <rect x={52} y={58} width={86} height={170} rx={8} className="fill-fg/[0.05]" />
      <rect x={60} y={70} width={70} height={10} rx={3} className="fill-fg/10" />
      <rect x={60} y={90} width={50} height={40} rx={5} className="fill-cyan/20" />
      <rect x={60} y={138} width={70} height={8} rx={3} className="fill-fg/10" />
      <rect x={60} y={152} width={58} height={8} rx={3} className="fill-fg/10" />
      <text x={95} y={248} textAnchor="middle" className="fill-faint font-mono text-[13px]">Android</text>
      {/* pc */}
      <rect x={300} y={60} width={190} height={130} rx={10} className="fill-surface stroke-line/[0.16]" />
      <rect x={312} y={72} width={166} height={106} rx={4} className="fill-fg/[0.05]" />
      <rect x={366} y={82} width={58} height={88} rx={6} className="fill-cyan/20" />
      <rect x={370} y={190} width={50} height={18} className="fill-fg/10" />
      <rect x={344} y={208} width={102} height={6} rx={3} className="fill-fg/10" />
      <text x={395} y={240} textAnchor="middle" className="fill-faint font-mono text-[13px]">Windows</text>
      {/* cable */}
      <path d="M 150 120 C 220 120, 230 110, 300 110" fill="none" stroke="url(#sig-dev)" strokeWidth={2} />
      <path d="M 150 170 C 220 170, 230 150, 300 150" fill="none" className="stroke-line/[0.2]" strokeWidth={1.5} strokeDasharray="4 4" />
      <text x={225} y={100} textAnchor="middle" className="fill-fg text-[14px]">screen, audio</text>
      <text x={225} y={186} textAnchor="middle" className="fill-muted text-[14px]">taps, keys, clipboard</text>
      {!reduce && (
        <>
          <circle r={3.5} fill="rgb(var(--cyan))">
            <animateMotion dur="1.1s" repeatCount="indefinite" path="M 150 120 C 220 120, 230 110, 300 110" />
          </circle>
          <circle r={3} fill="rgb(var(--violet))">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 300 150 C 230 150, 220 170, 150 170" />
          </circle>
        </>
      )}
    </svg>
  );
}
