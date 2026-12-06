import type { StaticImageData } from 'next/image';
import PortraitCut from '../assets/imgs/portrait-cut.webp';
import PortraitHead from '../assets/imgs/portrait-head.webp';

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
  role: 'Software Development Engineer',
  company: 'Health India TPA Services',
  companyUrl: 'https://www.healthindiatpa.com/',
  city: 'Mumbai',
  email: 'amrutgawade.08@gmail.com',
  whatsappUrl:
    'https://api.whatsapp.com/send/?phone=%2B917741941681&text=Hi%20Amrut,%20I%20saw%20your%20portfolio',
  cvUrl: '/Amrut-Gawade-CV.pdf',
  portrait: PortraitCut,
  portraitHead: PortraitHead,
  socials: [
    { label: 'GitHub', href: 'https://github.com/amrutgawade' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amrut-gawade/' },
    { label: 'Instagram', href: 'https://www.instagram.com/com.amrut.ig/' },
    { label: 'WhatsApp', href: 'https://api.whatsapp.com/send/?phone=%2B917741941681&text=Hi%20Amrut,%20I%20saw%20your%20portfolio' },
  ],
};

export type Shot = { src: StaticImageData; alt: string };

export type Project = {
  slug: string;
  name: string;
  /** one line, plain, what it is */
  line: string;
  context: string;
  role: string;
  stack: string[];
  liveUrl: string;
  cover: Shot;
  gallery: Shot[];
  /** accent used behind the frame on the case page, sampled from the project's own palette */
  tone: string;
  brief: string;
  built: string;
  decisions: string[];
  outcome?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'oiaspl',
    name: 'OIASPL',
    line: 'A website for a home automation and lighting firm, with a room you can relight in real time.',
    context: 'Company website',
    role: 'Design and front-end build',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Lenis'],
    liveUrl: 'https://oiaspl.vercel.app/',
    cover: { src: oiaHero, alt: 'OIASPL home page: Architecture, illuminated by intelligence, over a lit apartment at dusk' },
    gallery: [
      { src: oiaShowroom, alt: 'OIASPL interactive showroom with six lighting scenes for one room' },
      { src: oiaDisciplines, alt: 'OIASPL list of disciplines, from whole-home automation to IoT integration' },
      { src: oiaPhilosophy, alt: 'OIASPL lighting philosophy section: conceal the source, reveal the space' },
    ],
    tone: '#2B241C',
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
    slug: 'peerflux',
    name: 'PeerFlux',
    line: 'Video consultations built for clinics and insurance claim teams.',
    context: 'SaaS product, in active development',
    role: 'Architecture and full-stack build',
    stack: ['WebRTC', 'Socket.io', 'React', 'Node.js', 'TypeScript'],
    liveUrl: 'https://peerflux.in/',
    cover: { src: peerHero, alt: 'PeerFlux landing page with a four-person call preview' },
    gallery: [
      { src: peerProblem, alt: 'PeerFlux section listing the problems with existing meeting tools' },
      { src: peerFeatures, alt: 'PeerFlux feature grid: screen sharing, in-call chat, host controls' },
      { src: peerDemo, alt: 'PeerFlux product demo section' },
    ],
    tone: '#2A2540',
    brief:
      'General video tools were never made for a hospital ward or a claims desk. They lack session controls for patient privacy, a place to attach claim records, and they fall apart on weak clinic networks.',
    built:
      'A purpose-built real-time video platform: WebRTC for the media, Socket.io for signalling, short-lived encrypted sessions, and graceful quality fallback when bandwidth drops.',
    decisions: [
      'Peer-to-peer calls for small consultations, with an SFU path for larger sessions.',
      'Sessions are ephemeral by design: nothing about a consultation outlives the call unless it is attached to a claim.',
      'Bitrate adapts to the connection, so a call degrades in quality before it drops.',
    ],
  },
  {
    slug: 'the-illume-by-rega',
    name: 'The Illume by REGA',
    line: 'An editorial storefront for a handmade candle atelier.',
    context: 'Client work, via FreakDevs',
    role: 'Front-end build',
    stack: ['Next.js', 'React', 'Framer Motion', 'Tailwind CSS'],
    liveUrl: 'https://theillumebyrega.in/',
    cover: { src: regaHero, alt: 'The Illume by REGA home page with sculpted floral candles in a brass urli' },
    gallery: [
      { src: regaStory, alt: 'The story section of The Illume by REGA' },
      { src: regaCatalog, alt: 'The Illume by REGA catalogue grid with price ranges' },
    ],
    tone: '#5A3E2B',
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
    line: 'A calm, patient-first website for a healthcare provider.',
    context: 'Client work, via FreakDevs',
    role: 'Front-end build',
    stack: ['React', 'Vite', 'Tailwind CSS', 'REST APIs'],
    liveUrl: 'https://optivacare.in/',
    cover: { src: optivaHero, alt: 'OptivaCare home page: Your Health, Our Priority' },
    gallery: [
      { src: optivaWhy, alt: 'OptivaCare section explaining why patients choose them' },
      { src: optivaCta, alt: 'OptivaCare appointment call to action and footer' },
    ],
    tone: '#0B3B7A',
    brief:
      'Patients were struggling to find the right department and book a consultation, especially on phones.',
    built:
      'A clean React site with clear department navigation, service discovery and a short consultation intake, bundled with Vite for quick first loads.',
    decisions: [
      'Navigation organised around what a patient is looking for, not how the clinic is structured.',
      'Accessible structure: real headings, readable contrast, large tap targets.',
      'Production bundle kept small so the first screen loads quickly on mobile data.',
    ],
  },
];

export const LAYERS = [
  {
    id: 'interface',
    name: 'Interface',
    what: 'What people touch. Layout, type, motion, and the half-second after a click.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma'],
    seenIn: ['OIASPL', 'The Illume by REGA', 'PeerFlux'],
  },
  {
    id: 'services',
    name: 'Services',
    what: 'What makes it work. APIs, auth, business rules, and errors that say what went wrong.',
    tools: ['C#', 'ASP.NET Core', 'Java', 'Spring Boot', 'Node.js', 'Express', 'REST', 'JWT'],
    seenIn: ['Health India TPA', 'Alphonsol', 'PeerFlux'],
  },
  {
    id: 'data',
    name: 'Data',
    what: 'What has to be right. Schemas, indexes, stored procedures and transactions.',
    tools: ['SQL Server', 'MySQL', 'MongoDB', 'Hibernate'],
    seenIn: ['Claims at Health India TPA', 'CeramicsHeaven', 'FreakDevs Invoice'],
  },
];

export const DAILY_TOOLS = ['Git', 'Postman', 'Vite', 'Visual Studio'];

export const JOURNEY = [
  {
    years: '2026 – now',
    title: 'Software Development Engineer',
    place: 'Health India TPA Services',
    note: 'Claims and policy software for health insurance, in C#, ASP.NET Core and SQL Server.',
    kind: 'work' as const,
  },
  {
    years: '2024 – 2026',
    title: 'Software Developer',
    place: 'Alphonsol',
    note: 'Enterprise web applications and REST APIs in C#, ASP.NET and SQL Server.',
    kind: 'work' as const,
  },
  {
    years: '2022 – 2024',
    title: 'Full-stack Developer',
    place: 'FreakDevs',
    note: 'Client sites and SaaS, from a candle atelier’s storefront to an invoicing engine.',
    kind: 'work' as const,
  },
  {
    years: '2020 – 2024',
    title: 'B.E. Computer Engineering',
    place: 'Gharda Institute of Technology, University of Mumbai',
    note: 'Graduated with a CGPA of 8.50. Fifth nationally at the Codebits 2.0 hackathon.',
    kind: 'study' as const,
  },
  {
    years: '2018 – 2021',
    title: 'Diploma in Computer Engineering',
    place: 'Yashwantrao Bhonsale Polytechnic',
    note: 'Finished with 89.66%. Second place in a state-level C programming contest.',
    kind: 'study' as const,
  },
];

export const CERTIFICATIONS = [
  { title: 'Programming in Java', issuer: 'NPTEL', year: '2023' },
  { title: 'Java Full Stack Web Development', issuer: 'Symbiosis University and Capgemini', year: '2023' },
  { title: 'The Complete Web Development Bootcamp', issuer: 'Udemy', year: '2023' },
];

export const OFF_SCREEN = [
  { k: 'Gold medal', v: 'University powerlifting, 2023–24' },
  { k: 'Second place', v: 'College singing showcase, 2023–24' },
  { k: 'Fifth in India', v: 'Codebits 2.0 hackathon, with MediSync' },
];

export const projectBySlug = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
