import type { StaticImageData } from 'next/image';
import PortraitStudio from '../assets/imgs/portrait-studio.webp';
import Avatar from '../assets/imgs/avatar.webp';

import prismHero from '../assets/work/prismdesk-hero.webp';
import prismDashboard from '../assets/work/prismdesk-dashboard.webp';
import prismFeatures from '../assets/work/prismdesk-features.webp';
import prismEngine from '../assets/work/prismdesk-engine.webp';
import oiaHero from '../assets/work/oiaspl-hero.webp';
import oiaShowroom from '../assets/work/oiaspl-showroom.webp';
import oiaDisciplines from '../assets/work/oiaspl-disciplines.webp';
import oiaPhilosophy from '../assets/work/oiaspl-philosophy.webp';
import peerHero from '../assets/work/peerflux-hero.webp';
import peerProblem from '../assets/work/peerflux-problem.webp';
import peerFeatures from '../assets/work/peerflux-features.webp';
import peerDemo from '../assets/work/peerflux-demo.webp';
import regaHero from '../assets/work/rega-hero.webp';
import regaStory from '../assets/work/rega-story.webp';
import regaCatalog from '../assets/work/rega-catalog.webp';
import optivaHero from '../assets/work/optiva-hero.webp';
import optivaWhy from '../assets/work/optiva-why.webp';
import optivaCta from '../assets/work/optiva-cta.webp';

export const SITE_URL = 'https://amrut.is-a.dev';

export const PERSON = {
  name: 'Amrut Gawade',
  first: 'Amrut',
  last: 'Gawade',
  headline: 'Full-stack software engineer',
  role: 'Software Development Engineer',
  company: 'Health India TPA Services',
  companyUrl: 'https://www.healthindiatpa.com/',
  city: 'Mumbai',
  email: 'amrutgawade.08@gmail.com',
  cvUrl: '/Amrut-Gawade-CV.pdf',
  portrait: PortraitStudio,
  avatar: Avatar,
  socials: [
    { label: 'GitHub', href: 'https://github.com/amrutgawade' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amrut-gawade/' },
    { label: 'Instagram', href: 'https://www.instagram.com/com.amrut.ig/' },
    { label: 'WhatsApp', href: 'https://api.whatsapp.com/send/?phone=%2B917741941681&text=Hi%20Amrut,%20I%20saw%20your%20portfolio' },
  ],
};

export type Shot = { src: StaticImageData; alt: string };
export type LinkOut = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  line: string;
  role: string;
  stack: string[];
  liveUrl: string;
  links: LinkOut[];
  cover: Shot;
  gallery: Shot[];
  brief: string;
  built: string;
  decisions: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'prismdesk',
    name: 'PrismDesk',
    kind: 'Desktop app',
    line: 'Low-latency Android screen mirroring and control for Windows.',
    role: 'Design, engineering and release',
    stack: ['Rust', 'Direct3D 11', 'Media Foundation', 'egui', 'windows-rs', 'NSIS'],
    liveUrl: 'https://amrutgawade.github.io/PrismDesk/',
    links: [
      { label: 'Website', href: 'https://amrutgawade.github.io/PrismDesk/' },
      { label: 'Download v0.1.0', href: 'https://github.com/amrutgawade/PrismDesk/releases/latest' },
      { label: 'Source on GitHub', href: 'https://github.com/amrutgawade/PrismDesk' },
    ],
    cover: { src: prismHero, alt: 'PrismDesk website: Your Android, mirrored to Windows, sharp, smooth, instant' },
    gallery: [
      { src: prismDashboard, alt: 'PrismDesk dashboard with a connected phone, recording timer, snapshot and mute controls' },
      { src: prismFeatures, alt: 'PrismDesk feature grid: USB mirror, low latency, full control, audio, recording, clipboard, multiple devices' },
      { src: prismEngine, alt: 'PrismDesk under the hood: hardware decode, zero-lag presentation, direct USB transport' },
    ],
    brief:
      'Mirroring a phone to a PC usually means lag that builds up, a browser or FFmpeg in the middle, and an account to sign into. The goal: plug in a cable, click once, and see the phone as close to real time as Windows allows.',
    built:
      'A native Windows app in Rust, split into six crates. Frames arrive over a scrcpy-compatible USB tunnel, are decoded on the GPU with Media Foundation and drawn through a Direct3D 11 flip-model swapchain. An egui dashboard runs several phones at once, with audio, MP4 recording, screenshots, two-way clipboard and keyboard input. It ships as an installer and a portable build, with no runtimes to install.',
    decisions: [
      'Frames stay on the GPU: decoded to NV12 textures that never leave video memory, then colour-converted in a BT.709 shader.',
      'Lag cannot accumulate: frames are shown as they arrive, older ones are dropped, and the swapchain allows one frame in flight.',
      'Each mirror is its own process with a TCP control channel, so several phones run side by side without stepping on each other.',
      'HEVC when the codec is installed, with an automatic fall back to H.264, and auto-reconnect when a phone sleeps or is unplugged.',
    ],
  },
  {
    slug: 'peerflux',
    name: 'PeerFlux',
    kind: 'SaaS product',
    line: 'Video meetings that start from a link and hold up on weak networks.',
    role: 'Architecture and full-stack build',
    stack: ['WebRTC', 'Socket.io', 'React', 'Node.js', 'TypeScript'],
    liveUrl: 'https://peerflux.in/',
    links: [{ label: 'Visit peerflux.in', href: 'https://peerflux.in/' }],
    cover: { src: peerHero, alt: 'PeerFlux landing page with a four-person call preview' },
    gallery: [
      { src: peerProblem, alt: 'PeerFlux section listing the problems with existing meeting tools' },
      { src: peerFeatures, alt: 'PeerFlux feature grid: screen sharing, in-call chat, host controls' },
      { src: peerDemo, alt: 'PeerFlux product demo section' },
    ],
    brief:
      'Most meeting tools ask people to install something, sign in and hope the connection holds. A call should start from a shared link, stay private and keep going when the network drops.',
    built:
      'A real-time video platform on WebRTC, in active development. Calls open from a link in the browser, with end-to-end encrypted media, screen sharing of a screen, window or tab, in-call chat, mute and participant controls, and recording, plus free and paid plans.',
    decisions: [
      'No download: everything runs in the browser, so joining is one click.',
      'Adaptive bitrate, so a call loses quality before it loses the connection.',
      'Host controls for muting others and managing permissions, built into the call itself.',
    ],
  },
  {
    slug: 'oiaspl',
    name: 'OIASPL',
    kind: 'Company website',
    line: 'A home automation and lighting firm’s site, with a room you can relight in real time.',
    role: 'Design and front-end build',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Lenis'],
    liveUrl: 'https://oiaspl.vercel.app/',
    links: [{ label: 'Visit the site', href: 'https://oiaspl.vercel.app/' }],
    cover: { src: oiaHero, alt: 'OIASPL home page: Architecture, illuminated by intelligence, over a lit apartment at dusk' },
    gallery: [
      { src: oiaShowroom, alt: 'OIASPL interactive showroom with six lighting scenes for one room' },
      { src: oiaDisciplines, alt: 'OIASPL list of disciplines, from whole-home automation to IoT integration' },
      { src: oiaPhilosophy, alt: 'OIASPL lighting philosophy section: conceal the source, reveal the space' },
    ],
    brief:
      'Omkar Integrated Automation Solutions designs lighting and automation for homes, offices and factories. Their work is about atmosphere, and atmosphere is hard to sell with photographs alone.',
    built:
      'An editorial Next.js site built around an interactive showroom, where visitors switch one room between six lighting scenes. Around it: the five service disciplines, projects from villas to clean-room plants, and a consultation enquiry.',
    decisions: [
      'The showroom lets people feel the product before they speak to anyone.',
      'Light and dark themes, the way a well-lit home moves from day to night.',
      'Smooth scrolling and restrained motion keep a heavy, image-led page calm.',
    ],
  },
  {
    slug: 'the-illume-by-rega',
    name: 'The Illume by REGA',
    kind: 'Storefront',
    line: 'An editorial storefront for a handmade candle atelier.',
    role: 'Front-end build, via FreakDevs',
    stack: ['Next.js', 'React', 'Framer Motion', 'Tailwind CSS'],
    liveUrl: 'https://theillumebyrega.in/',
    links: [{ label: 'Visit the site', href: 'https://theillumebyrega.in/' }],
    cover: { src: regaHero, alt: 'The Illume by REGA home page with sculpted floral candles in a brass urli' },
    gallery: [
      { src: regaStory, alt: 'The story section of The Illume by REGA' },
      { src: regaCatalog, alt: 'The Illume by REGA catalogue grid with price ranges' },
    ],
    brief:
      'A small atelier making sculpted floral candles and brass urli centrepieces wanted its site to feel like walking into a gallery, and to stay fast on the phones most customers shop from.',
    built:
      'A Next.js storefront with a video-led opening, an ambient sound toggle, a filterable catalogue, a downloadable PDF lookbook, and enquiries that go straight to WhatsApp or email.',
    decisions: [
      'Responsive image pipeline so heavy product photography stays light on mobile.',
      'Catalogue filters across urlis, florals and hampers without a page reload.',
      'Orders start as a conversation: every product can open a pre-filled WhatsApp enquiry.',
    ],
  },
  {
    slug: 'optivacare',
    name: 'OptivaCare',
    kind: 'Healthcare website',
    line: 'A calm, patient-first website for a healthcare provider.',
    role: 'Front-end build, via FreakDevs',
    stack: ['React', 'Vite', 'Tailwind CSS', 'REST APIs'],
    liveUrl: 'https://optivacare.in/',
    links: [{ label: 'Visit the site', href: 'https://optivacare.in/' }],
    cover: { src: optivaHero, alt: 'OptivaCare home page: Your Health, Our Priority' },
    gallery: [
      { src: optivaWhy, alt: 'OptivaCare section explaining why patients choose them' },
      { src: optivaCta, alt: 'OptivaCare appointment call to action and footer' },
    ],
    brief: 'Patients were struggling to find the right department and book a consultation, especially on phones.',
    built:
      'A clean React site with clear department navigation, service discovery and a short consultation intake, bundled with Vite for quick first loads.',
    decisions: [
      'Navigation organised around what a patient is looking for, not how the clinic is structured.',
      'Accessible structure: real headings, readable contrast, large tap targets.',
      'Production bundle kept small so the first screen loads quickly on mobile data.',
    ],
  },
];

/** What Amrut builds, each with a plain-English explanation, the tools, and the work that proves it. */
export type Capability = {
  id: 'web' | 'saas' | 'api' | 'desktop' | 'data' | 'devices';
  title: string;
  plain: string;
  tools: { name: string; does: string }[];
  proof: { label: string; slug?: string }[];
};

export const CAPABILITIES: Capability[] = [
  {
    id: 'web',
    title: 'Websites',
    plain: 'Fast, responsive sites that feel considered on every screen, from the first paint to the last hover.',
    tools: [
      { name: 'Next.js', does: 'Pages that are ready before the visitor asks' },
      { name: 'React', does: 'Interfaces built from reusable parts' },
      { name: 'TypeScript', does: 'Catches mistakes before users do' },
      { name: 'Tailwind CSS', does: 'One consistent visual system' },
      { name: 'Framer Motion', does: 'Motion that explains what changed' },
    ],
    proof: [
      { label: 'OIASPL', slug: 'oiaspl' },
      { label: 'The Illume by REGA', slug: 'the-illume-by-rega' },
      { label: 'OptivaCare', slug: 'optivacare' },
    ],
  },
  {
    id: 'saas',
    title: 'SaaS products',
    plain: 'Complete products with accounts, real-time features and plans, from the database to the pricing page.',
    tools: [
      { name: 'WebRTC', does: 'Live video straight between browsers' },
      { name: 'Socket.io', does: 'Instant messages between people and servers' },
      { name: 'Node.js', does: 'The server that coordinates it all' },
      { name: 'MongoDB', does: 'Flexible storage for fast-moving products' },
      { name: 'JWT', does: 'Signed, stateless sign-in' },
    ],
    proof: [{ label: 'PeerFlux', slug: 'peerflux' }, { label: 'FreakDevs invoicing system' }],
  },
  {
    id: 'api',
    title: 'APIs & backends',
    plain: 'The code behind the screen: business rules, sign-in, and errors that tell you what actually went wrong.',
    tools: [
      { name: 'C# & ASP.NET Core', does: 'Health insurance software, every working day' },
      { name: 'Java & Spring Boot', does: 'Structured services with Hibernate' },
      { name: 'Node.js & Express', does: 'Lean APIs that ship quickly' },
      { name: 'REST', does: 'Clear contracts between apps' },
    ],
    proof: [{ label: 'Health India TPA' }, { label: 'Alphonsol' }, { label: 'CeramicsHeaven' }],
  },
  {
    id: 'desktop',
    title: 'Desktop apps',
    plain: 'Native Windows software that talks to the GPU directly, packaged so anyone can install it.',
    tools: [
      { name: 'Rust', does: 'Fast, memory-safe native code' },
      { name: 'Direct3D 11', does: 'Draws frames straight to the screen' },
      { name: 'Media Foundation', does: 'Decodes video on the graphics card' },
      { name: 'egui', does: 'The dashboard interface' },
      { name: 'NSIS', does: 'A one-click Windows installer' },
    ],
    proof: [{ label: 'PrismDesk', slug: 'prismdesk' }],
  },
  {
    id: 'data',
    title: 'Data',
    plain: 'Schemas, queries and transactions that have to be right, because a wrong number can be someone’s hospital bill.',
    tools: [
      { name: 'SQL Server', does: 'Claims and policy records' },
      { name: 'MySQL', does: 'Orders, products and users' },
      { name: 'MongoDB', does: 'Documents that change shape' },
      { name: 'Hibernate', does: 'Java objects mapped to tables' },
    ],
    proof: [{ label: 'Claims at Health India TPA' }, { label: 'CeramicsHeaven admin' }],
  },
  {
    id: 'devices',
    title: 'Mobile & devices',
    plain: 'Mobile-first interfaces, and software that connects to Android phones over USB.',
    tools: [
      { name: 'Responsive web', does: 'Designed for the phone first' },
      { name: 'adb', does: 'Talks to Android over USB' },
      { name: 'scrcpy protocol', does: 'Streams the phone’s screen and input' },
      { name: 'cpal', does: 'Plays the phone’s audio on the PC' },
    ],
    proof: [
      { label: 'PrismDesk', slug: 'prismdesk' },
      { label: 'OptivaCare', slug: 'optivacare' },
    ],
  },
];

export const JOURNEY = [
  {
    years: '2026 – now',
    short: '2026',
    title: 'Software Development Engineer',
    place: 'Health India TPA Services',
    note: 'Claims and policy software for health insurance.',
    stack: ['C#', 'ASP.NET Core', 'SQL Server'],
    kind: 'work' as const,
  },
  {
    years: '2024 – 2026',
    short: '2024',
    title: 'Software Developer',
    place: 'Alphonsol',
    note: 'Enterprise web applications and REST APIs.',
    stack: ['C#', 'ASP.NET', 'SQL Server', 'REST'],
    kind: 'work' as const,
  },
  {
    years: '2022 – 2024',
    short: '2022',
    title: 'Full-stack Developer',
    place: 'FreakDevs, freelance',
    note: 'Client sites and web apps, from a candle atelier’s storefront to an invoicing system.',
    stack: ['React', 'Node.js', 'Spring Boot', 'MongoDB', 'MySQL'],
    kind: 'work' as const,
  },
  {
    years: 'Graduated 2024',
    short: 'B.E.',
    title: 'B.E. Computer Engineering',
    place: 'Gharda Institute of Technology, University of Mumbai',
    note: 'CGPA 8.50. Fifth nationally at the Codebits 2.0 hackathon.',
    stack: ['Java', 'Data structures', 'DBMS'],
    kind: 'study' as const,
  },
  {
    years: 'Completed 2021',
    short: 'Dip.',
    title: 'Diploma in Computer Engineering',
    place: 'Yashwantrao Bhonsale Polytechnic',
    note: '89.66%. Second rank in the institute’s C programming competition.',
    stack: ['C', 'C++', 'HTML'],
    kind: 'study' as const,
  },
];

export const CERTIFICATIONS = [
  { title: 'Programming in Java', issuer: 'NPTEL', year: '2023' },
  { title: 'Java Full Stack Web Development', issuer: 'Symbiosis University and Capgemini', year: '2023' },
  { title: 'The Complete Web Development Bootcamp', issuer: 'Udemy', year: '2023' },
];

export const OFF_SCREEN = [
  { k: '5th in India', v: 'Codebits 2.0 national hackathon' },
  { k: 'Gold', v: 'University powerlifting, 2023–24' },
  { k: '2nd place', v: 'College singing, 2023–24' },
];

export const projectBySlug = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
