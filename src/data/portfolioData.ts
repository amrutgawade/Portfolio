import { Project, SkillCategory, Milestone, EngineeringHighlight, NowItem, Certification, Achievement } from '../types/portfolio';
import Project1 from "../assets/projects/project-1.png";
import Project2 from "../assets/projects/project-2.png";
import Project3 from "../assets/projects/project-3.png";
import Project4 from "../assets/projects/project-4.png";
import Project5 from "../assets/projects/project-5.png";
import Project6 from "../assets/projects/project-6.png";
import Project7 from "../assets/projects/project-7.png";
import ProfileImg from "../assets/imgs/Profile_PP.jpg";
import TeamImg from "../assets/imgs/team-1.jpg";
import CvPdf from "../assets/docs/cv.pdf";

export const PERSONAL_INFO = {
  name: "Amrut Gawade",
  role: "Software Development Engineer (SDE)",
  currentCompany: "Health India TPA Services Pvt. Ltd.",
  companyUrl: "https://www.healthindiatpa.com/",
  tagline: "Software Development Engineer (SDE) at Health India TPA Services Pvt. Ltd. Specialized in C#, ASP.Net Core, Java Spring Boot, React, and high-performance SQL database architectures.",
  bio: "Computer Engineering graduate from Mumbai University (CGPA 8.50/10). Currently working as Software Development Engineer (SDE) at Health India TPA Services Pvt. Ltd., previously at Alphonsol Pvt. Ltd. (2 Years Experience) and FreakDevs (1.8+ Years Experience). Specializing in enterprise insurance systems, scalable backend architectures (C#, ASP.Net Core, Java Spring Boot), and responsive client platforms (React, TypeScript, Next.js).",
  location: "Mumbai, India",
  email: "amrutgawade.08@gmail.com",
  phone: "+91 7741941681",
  whatsappUrl: "https://api.whatsapp.com/send/?phone=%2B917741941681&text=Hi%20Amrut,%20I%20saw%20your%20portfolio",
  githubUrl: "https://github.com/amrutgawade",
  linkedinUrl: "https://www.linkedin.com/in/amrut-gawade/",
  instagramUrl: "https://www.instagram.com/com.amrut.ig/",
  domainUrl: "https://amrut.is-a.dev/",
  cvUrl: CvPdf,
  profileImg: ProfileImg,
  teamImg: TeamImg,
  availability: "SDE @ Health India TPA Services Pvt. Ltd.",
  yearsExperience: "3.8+ Years",
  degree: "B.E. Computer Engineering (Mumbai University, CGPA 8.50)",
  polytechnic: "Diploma Computer Engineering (MSBTE, 89.66%)",
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    year: "2023",
  },
  {
    title: "Java Full Stack Web Development",
    issuer: "Symbiosis University & Capgemini",
    year: "2023",
  },
  {
    title: "The Complete Web Development Bootcamp",
    issuer: "Udemy",
    year: "2023",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "5th Rank & Cash Consolation Prize",
    event: "National Level Hackathon (Codebits 2.0)",
    organization: "Gharda Institute of Technology",
    year: "2023–24",
    description: "Engineered MediSync, an emergency healthcare coordination system, securing 5th rank nationally."
  },
  {
    title: "2nd Rank — C Programming Competition",
    event: "State Level Technical Symposium",
    organization: "Yashwantrao Bhonsale Polytechnic",
    year: "2019–20",
    description: "Awarded 2nd rank for algorithmic efficiency and memory optimization in C."
  },
  {
    title: "GOLD Medal — Powerlifting Sports",
    event: "Annual Sports Meet",
    organization: "Gharda Institute of Technology",
    year: "2023–24",
    description: "Demonstrated discipline and dedication winning Gold in university sports."
  },
  {
    title: "2nd Winner & Award — Cultural Singing",
    event: "Annual Day Cultural Showcase",
    organization: "Gharda Institute of Technology",
    year: "2023–24",
    description: "Recognized for creative expression and musical performance."
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 12,
    title: "PeerFlux — WebRTC Video Consultation SaaS",
    tagline: "Real-Time WebRTC Video Conferencing Platform for Healthcare & Insurance",
    category: "Full-Stack",
    projectType: "Commercial SaaS",
    featured: true,
    hasLivePreview: true,
    metrics: "Under Active Development • Deploying Shortly on peerflux.in",
    image: Project1,
    liveUrl: "https://peerflux.in/",
    description: "A specialized, high-security WebRTC video conferencing and remote telehealth consultation SaaS platform architected specifically for healthcare providers, diagnostic clinics, and insurance TPA claims adjusters.",
    problem: "Traditional video conferencing platforms lack HIPAA-aligned session controls, secure patient tokenization, claims record attachments, and bandwidth adaptation for high-latency hospital network environments.",
    solution: "Engineering a purpose-built real-time video architecture utilizing WebRTC mesh/SFU topology, Socket.io signaling, ephemeral session encryption, bandwidth degradation fallbacks, and claims audit logs.",
    architectureHighlights: [
      "Real-time peer-to-peer and SFU video conferencing powered by WebRTC and Socket.io.",
      "End-to-end ephemeral session security tailored for healthcare consultations and insurance assessments.",
      "Bandwidth-adaptive streaming algorithms ensuring low packet drop in constrained clinic bandwidth.",
      "Seamless integration pipeline for TPA claim workflows and clinical records."
    ],
    technologies: ["WebRTC", "Socket.io", "React 18", "Node.js", "Express.js", "TypeScript", "Tailwind CSS", "Healthcare Security"]
  },
  {
    id: 10,
    title: "The Illume by REGA",
    tagline: "Luxury Handcrafted Candle Atelier, Urli Centerpieces & Lookbook Engine",
    category: "Frontend",
    projectType: "Client Platform",
    featured: true,
    hasLivePreview: true,
    metrics: "Luxury editorial aesthetic • Interactive catalog & instant PDF lookbook engine",
    image: Project2,
    liveUrl: "https://theillumebyrega.in/",
    description: "A high-end e-commerce lookbook and candle atelier platform engineered with Next.js, immersive video storytelling, interactive product catalogs, ambient sound synthesizer, and direct customer inquiry routing.",
    problem: "A bespoke luxury candle atelier required a digital showcase that felt like an editorial art gallery, reflecting handcrafted brass urlis and sculpted florals with zero mobile lag.",
    solution: "Engineered an editorial digital storefront with responsive Next.js rendering, video background streaming, dynamic catalog filters, and automated PDF lookbook downloads.",
    architectureHighlights: [
      "Component-driven Next.js architecture with optimized responsive image pipelines.",
      "Ambient audio synthesizer and seamless video streaming hero experience.",
      "Interactive product filtering across Urli centerpieces, sculpted florals, and hampers.",
      "Direct WhatsApp and email order inquiry bridge with catalog integration."
    ],
    technologies: ["Next.js", "React 18", "Tailwind CSS", "Framer Motion", "Video Streaming", "Lookbook PDF Engine"]
  },
  {
    id: 11,
    title: "OptivaCare Healthcare Platform",
    tagline: "Modern Healthcare Services & Patient Consultation Digital Portal",
    category: "Full-Stack",
    projectType: "Commercial Platform",
    featured: true,
    hasLivePreview: true,
    metrics: "Sub-second load times • Seamless responsive patient care workflow",
    image: Project7,
    liveUrl: "https://optivacare.in/",
    description: "A modern, patient-first healthcare digital platform engineered for OptivaCare, streamlining clinical department navigation, medical service discovery, and patient inquiry workflows.",
    problem: "Healthcare clinics and patients faced fragmented appointment scheduling and confusing service discovery across digital devices.",
    solution: "Engineered a clean, responsive web application with lightning-fast Vite bundling, accessible navigation architecture, and interactive department services.",
    architectureHighlights: [
      "High-performance modular React component architecture optimized for mobile responsiveness.",
      "Accessible UI/UX navigation structure adhering to modern clinical accessibility standards.",
      "Optimized production asset bundling delivering sub-second initial page loads.",
      "Integrated patient consultation intake workflows."
    ],
    technologies: ["React.js", "Vite.js", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs", "Responsive UI/UX"]
  },
  {
    id: 3,
    title: "Dattakrupa Jewellers",
    tagline: "Commercial Jewelry Digital Showcase & Direct WhatsApp Bridge",
    category: "Frontend",
    projectType: "Client Platform",
    featured: true,
    hasLivePreview: true,
    metrics: "Increased online brand presence by 70% • Sub-second load times",
    image: Project3,
    liveUrl: "https://dattakrupajewellers.in/",
    githubUrl: "https://github.com/amrutgawade/dattakrupajewellers",
    description: "A tailored commercial web storefront engineered for Dattakrupa Jewellers to showcase jewelry collections with high visual fidelity, shop metadata, and direct customer inquiry routing.",
    problem: "The retail jewelry business required a modern digital showcase to present intricate gold and silver catalogs to regional customers without mobile performance lag.",
    solution: "Delivered a lightweight, mobile-first web storefront built with React, Vite, and Tailwind CSS, featuring fast asset loading and direct WhatsApp ordering channels.",
    architectureHighlights: [
      "Optimized asset pipelines and responsive picture formatting boosting digital presence by 70%.",
      "Direct omnichannel integration connecting web inquiries to WhatsApp business channels.",
      "Structured product presentation and accessible navigation hierarchy."
    ],
    technologies: ["React.js", "Tailwind CSS", "Vite.js", "JavaScript (ES6+)", "WhatsApp Business API", "Responsive UI/UX"]
  },
  {
    id: 2,
    title: "FreakDevs Digital Hub",
    tagline: "Agency Portal, Engineering Collective & Full-Stack Solutions",
    category: "Frontend",
    projectType: "Client Platform",
    featured: true,
    hasLivePreview: true,
    metrics: "Production agency brand portal • Integrated lead generation pipeline",
    image: Project2,
    liveUrl: "https://freakdevs.in/",
    githubUrl: "https://github.com/amrutgawade/FreakDevs-Official-Site/tree/dev",
    description: "The official agency web portal and engineering services showcase for FreakDevs digital collective, featuring modern UI interactions, dark mode, completed case studies, and inbound lead pipelines.",
    problem: "The collective needed a unified digital front to communicate technical capabilities to prospective clients and capture inbound project leads.",
    solution: "Engineered a modern web experience with integrated dark mode, smooth navigation, service breakdowns, and client lead intake workflows.",
    architectureHighlights: [
      "Component-driven React architecture with clean layout separation.",
      "Accessible dark mode and interactive state management.",
      "Optimized build bundling with Vite and Tailwind CSS."
    ],
    technologies: ["React.js", "Tailwind CSS", "Vite.js", "JavaScript", "UI/UX Design", "Dark Theme Engine"]
  },
  {
    id: 1,
    title: "Senior Developer Portfolio & Interactive CLI",
    tagline: "Interactive Developer Portfolio, CLI Terminal & Web Audio Haptics",
    category: "Frontend",
    projectType: "Hackathon & Open Source",
    featured: true,
    hasLivePreview: true,
    metrics: "100% TypeScript type safety • Interactive CLI Sandbox • Web Audio Haptics",
    image: Project1,
    liveUrl: "https://amrut.is-a.dev/",
    githubUrl: "https://github.com/amrutgawade/Portfolio",
    description: "This personal developer portfolio engineered as an interactive technical showcase with a functional CLI terminal, Cmd+K command palette, Web Audio synthesizers, interactive canvas, and live website preview frames.",
    problem: "Standard developer portfolio templates fail to reflect senior engineering capabilities, system thinking, and deep architectural rigor.",
    solution: "Engineered a custom technical interface featuring an interactive command-line interface, tactile audio feedback, verified case studies, and responsive design systems.",
    architectureHighlights: [
      "Strict TypeScript typings across all data entities and component interfaces.",
      "Hardware-accelerated 60FPS background particle canvas with low CPU footprint.",
      "Integrated CLI interpreter with tab auto-complete and custom command execution.",
      "Live interactive website previews and accessible command palette (Cmd+K) navigation."
    ],
    technologies: ["React 18", "TypeScript", "Vite.js", "Tailwind CSS", "Framer Motion", "Web Audio API"]
  },
  {
    id: 4,
    title: "FreakDevs Invoice SaaS",
    tagline: "Full-Stack Invoicing & Automated Financial Operations Engine",
    category: "Full-Stack",
    projectType: "Commercial SaaS",
    featured: true,
    hasLivePreview: false,
    metrics: "Reduced invoice processing time by 80% • 75% security increase via JWT Bearer Auth",
    image: Project4,
    githubUrl: "https://github.com/amrutgawade/FreakDevs-Invoice",
    description: "A production full-stack MERN invoicing platform built to automate customer billing workflows, itemized tax calculations, real-time invoice preview, and instant stream PDF exports.",
    problem: "Manual invoicing workflows caused payment delays, calculation discrepancies, and lacked unified customer ledger tracking.",
    solution: "Engineered an end-to-end MERN billing engine featuring JWT Bearer Authentication, automated invoice calculations, live PDF stream generation, and MongoDB aggregation for financial status tracking.",
    architectureHighlights: [
      "Secured REST APIs utilizing JWT Bearer Authentication, elevating data privacy by 75%.",
      "Real-time PDF invoice generation and instant client download, slashing processing time by 80%.",
      "Modular Express controllers and MongoDB indexing on client ledgers.",
      "Responsive client interface with optimistic state management and status badges."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT Auth", "REST APIs"]
  },
  {
    id: 6,
    title: "CeramicsHeaven E-Commerce Platform",
    tagline: "Java Full-Stack Storefront & Administrative Analytics Hub",
    category: "Spring Boot",
    projectType: "Commercial SaaS",
    featured: false,
    hasLivePreview: false,
    metrics: "50% higher user engagement • 60% operational efficiency with Admin Hub",
    image: Project6,
    githubUrl: "https://github.com/amrutgawade/ceramicsheaven-client",
    description: "An enterprise Java Full-stack ceramics and home decor e-commerce storefront paired with an administrative management dashboard providing visual sales analytics.",
    problem: "Artisan business owners needed an automated platform to manage inventory, process customer orders, and track revenue trends in real time.",
    solution: "Designed and built a full-stack e-commerce system with Java Spring Boot backend services, Hibernate ORM, MySQL relational storage, and a React administrative analytics dashboard.",
    architectureHighlights: [
      "Layered Spring Boot architecture (Controller -> Service -> DAO / Repository).",
      "Administrative dashboard for centralized user, order, and inventory management, improving efficiency by 60%.",
      "Visual sales trends and business insights boosting operational decision-making speed by 40%.",
      "Relational schema design in MySQL with foreign key integrity and transactional safety."
    ],
    technologies: ["Java", "Spring Boot", "Hibernate", "MySQL", "React.js", "REST APIs", "Tailwind CSS"]
  },
  {
    id: 7,
    title: "MediSync (National Hackathon Winner)",
    tagline: "Emergency Healthcare Coordination & Medical Record Hub",
    category: "Spring Boot",
    projectType: "Hackathon & Open Source",
    featured: false,
    hasLivePreview: false,
    metrics: "Secured 5th Rank nationally in Codebits 2.0 Hackathon with Cash Prize",
    image: Project7,
    githubUrl: "https://github.com/amrutgawade/MediSync",
    description: "A centralized healthcare coordination application designed to eliminate medical history silos during emergency patient handoffs across diagnostic centers and clinics.",
    problem: "Emergency medical personnel often lack critical patient history during transit and triage, resulting in diagnostic delays.",
    solution: "Architected a Java Spring Boot coordination hub providing authenticated medical records lookup, emergency alerts, and unified doctor-patient consultation logs.",
    architectureHighlights: [
      "Spring Security access guards ensuring verified medical personnel permissions.",
      "Normalized relational schema in MySQL preventing duplicated patient records.",
      "RESTful API design for hospital record ingestion."
    ],
    technologies: ["Java", "Spring Boot", "MySQL", "Spring Security", "REST APIs"]
  },
  {
    id: 5,
    title: "NOTE-APP Cloud Productivity",
    tagline: "Full-Stack Note Management with Cloud Sync & Authentication",
    category: "Full-Stack",
    projectType: "Hackathon & Open Source",
    featured: false,
    hasLivePreview: false,
    metrics: "Instant CRUD sync & token validation",
    image: Project5,
    githubUrl: "https://github.com/amrutgawade/NOTE-APP",
    description: "A distraction-free cloud productivity tool allowing developers to create, categorize, pin, and search notes with instant multi-device synchronization.",
    problem: "Many note tools are weighed down by heavy feature bloat or lack straightforward lightweight cloud access with clear privacy controls.",
    solution: "Built a sleek MERN note application with instant full-text client search, tag classification, and secure backend token authorization.",
    architectureHighlights: [
      "Express.js / Node.js REST API with structured CRUD endpoints.",
      "MongoDB indexing on user identifiers for fast query resolution.",
      "Clean React state management for optimistic client UI updates."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend & Enterprise Architecture",
    subtitle: "High-throughput REST APIs, .NET Core services, Java Spring Boot, and database management",
    icon: "Server",
    skills: [
      {
        name: "C#",
        category: "Programming Language",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "2+ Years Production",
        productionUsage: "Core backend language for enterprise claims processing and service architectures at Health India TPA & Alphonsol. Object-oriented design, async/await pipelines, and clean architecture."
      },
      {
        name: "ASP.Net / .NET Core",
        category: "Backend Framework",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "2+ Years Production",
        productionUsage: "Building robust enterprise RESTful APIs, dependency injection pipelines, MVC controllers, and SQL data access layers for claims and customer operations."
      },
      {
        name: "Java",
        category: "Programming Language",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years",
        productionUsage: "Certified by NPTEL & Capgemini. Multithreading, OOP, Collections, JVM fundamentals, and full-stack enterprise applications."
      },
      {
        name: "Spring Boot & Hibernate",
        category: "Backend Framework",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "2+ Years Production",
        productionUsage: "Engineered e-commerce REST services (CeramicsHeaven) and emergency health synchronization (MediSync) with Spring Security and Hibernate ORM."
      },
      {
        name: "Node.js & Express.js",
        category: "Backend Framework",
        tier: "Professional Experience",
        proficiencyLevel: "Advanced",
        experienceYears: "2+ Years Production",
        productionUsage: "Engineered the FreakDevs-Invoice billing engine, JWT token authorization, middleware validation, and asynchronous REST endpoints."
      },
      {
        name: "RESTful API Engineering",
        category: "Architecture",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years",
        productionUsage: "Designing versioned, idempotent, resource-oriented REST endpoints with structured JSON schemas, HTTP status codes, and input validation."
      },
    ]
  },
  {
    id: "frontend",
    title: "Frontend Engineering & UI/UX",
    subtitle: "Modern, responsive, component-driven client applications and state management",
    icon: "Layout",
    skills: [
      {
        name: "React.js & Next.js",
        category: "Frontend Framework",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years Production",
        productionUsage: "Core frontend architecture for PeerFlux, The Illume by REGA, OptivaCare, Dattakrupa Jewellers, and portfolio."
      },
      {
        name: "TypeScript",
        category: "Programming Language",
        tier: "Core Expertise",
        proficiencyLevel: "Advanced",
        experienceYears: "2+ Years",
        productionUsage: "Strict static typing, interfaces, generics, and type-safe component contracts across production web applications."
      },
      {
        name: "JavaScript (ES6+)",
        category: "Programming Language",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years",
        productionUsage: "Modern asynchronous workflows (Promises, async/await), closures, DOM optimization, and modular code architecture."
      },
      {
        name: "Framer Motion & Animations",
        category: "Motion & UX",
        tier: "Core Expertise",
        proficiencyLevel: "Advanced",
        experienceYears: "2+ Years",
        productionUsage: "Smooth layout transitions, physics-based springs, staggered entrance animations, and interactive gesture feedback."
      },
      {
        name: "Tailwind CSS & Bootstrap",
        category: "Styling & Design Systems",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years",
        productionUsage: "Utility-first design tokens, responsive grid layouts, custom dark/light theme systems, and CSS keyframe animations."
      },
      {
        name: "Redux Toolkit",
        category: "State Management",
        tier: "Professional Experience",
        proficiencyLevel: "Proficient",
        experienceYears: "2+ Years",
        productionUsage: "Centralized state management, slices, and immutable updates for multi-step workflows and user authentication states."
      },
    ]
  },
  {
    id: "databases",
    title: "Databases & Data Management",
    subtitle: "Relational integrity, SQL Server stored procedures, MySQL, and MongoDB NoSQL stores",
    icon: "Database",
    skills: [
      {
        name: "SQL & Microsoft SQL Server",
        category: "Relational Database",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "2+ Years Production",
        productionUsage: "Daily production database at Health India TPA & Alphonsol. Writing complex queries, stored procedures, table indexing, and ensuring transactional consistency."
      },
      {
        name: "MySQL",
        category: "Relational Database",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years",
        productionUsage: "Relational schema design with foreign key constraints, ACID transactions, and Spring Data JPA integration in CeramicsHeaven."
      },
      {
        name: "MongoDB",
        category: "NoSQL Database",
        tier: "Professional Experience",
        proficiencyLevel: "Advanced",
        experienceYears: "2+ Years Production",
        productionUsage: "Document schema modeling, aggregation pipelines, and high-speed ledger retrieval in the FreakDevs-Invoice SaaS engine."
      },
    ]
  },
  {
    id: "tools",
    title: "Tooling, DevOps & Workflows",
    subtitle: "Version control, API test suites, build bundlers, and cloud foundations",
    icon: "Terminal",
    skills: [
      {
        name: "Git & GitHub",
        category: "Version Control",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "4+ Years",
        productionUsage: "Branching workflows (GitFlow), code reviews, pull requests, release tagging, and team collaboration."
      },
      {
        name: "Postman",
        category: "API Testing",
        tier: "Core Expertise",
        proficiencyLevel: "Primary Stack",
        experienceYears: "3+ Years",
        productionUsage: "Creating automated API test collections, environment variables, authentication simulation, and response verification."
      },
      {
        name: "Vite.js & Build Tooling",
        category: "Bundler",
        tier: "Professional Experience",
        proficiencyLevel: "Advanced",
        experienceYears: "2+ Years",
        productionUsage: "High-speed HMR development, production bundling, asset optimization, and tree-shaking for static deployments."
      },
      {
        name: "AWS & Cloud Foundations",
        category: "Cloud",
        tier: "Working Knowledge",
        proficiencyLevel: "Working Knowledge",
        experienceYears: "1+ Years",
        productionUsage: "Cloud deployment concepts, static asset distribution, and server environments."
      },
      {
        name: "UI/UX & Figma",
        category: "Design",
        tier: "Working Knowledge",
        proficiencyLevel: "Working Knowledge",
        experienceYears: "2+ Years",
        productionUsage: "Wireframing interfaces, responsive UI prototyping, and translating mockups into pixel-perfect React components."
      },
    ]
  }
];

export const TIMELINE_DATA: Milestone[] = [
  {
    year: "2026 — Present",
    period: "Aug 2026 — Present (Current SDE)",
    role: "Software Development Engineer (SDE)",
    organization: "Health India TPA Services Pvt. Ltd.",
    location: "Mumbai, India",
    type: "experience",
    description: "Engineering core healthcare Third Party Administration (TPA) software, enterprise claims management services, and scalable web infrastructure. Architecting resilient backend solutions in C#, ASP.Net Core, and SQL Server for mission-critical healthcare workflows.",
    achievements: [
      "Engineer and optimize high-throughput backend services and REST APIs for health insurance claim processing and policy operations.",
      "Develop secure, transactional database procedures and data pipelines in Microsoft SQL Server, ensuring data privacy and compliance.",
      "Modernize enterprise internal provider portals with high-performance responsive web architectures.",
      "Collaborate with enterprise domain leads and cross-functional engineering teams to maintain 99.9% service uptime."
    ],
    skills: ["C#", "ASP.Net Core", "SQL Server", "REST APIs", "Healthcare TPA Architecture", "Microservices", "System Optimization"]
  },
  {
    year: "2024 — 2026",
    period: "Aug 2024 — Aug 2026 (2 Years Experience)",
    role: "Software Developer",
    organization: "Alphonsol Pvt. Ltd. (alphonsol.com)",
    location: "Thane, Mumbai, India",
    type: "experience",
    description: "Engineered and maintained enterprise web applications using C#, ASP.Net, and SQL database management for 2 full years. Designed and implemented high-efficiency REST APIs to streamline client workflows and eliminate latency.",
    achievements: [
      "Engineered backend modules and web services utilizing C#, ASP.Net, and SQL Server across client production workflows for 2 years.",
      "Designed and deployed REST APIs reducing request latency and boosting client operational efficiency.",
      "Administered relational database tables, query execution plans, and stored procedures in Microsoft SQL Server.",
      "Collaborated with cross-functional product and engineering teams to deliver high-reliability web applications."
    ],
    skills: ["C#", "ASP.Net", "SQL Server", "REST APIs", "Database Management", "2 Years Experience"]
  },
  {
    year: "2022 — 2024",
    period: "Dec 2022 — Aug 2024 (1.8+ Years Experience)",
    role: "Full-Stack Developer",
    organization: "FreakDevs (freakdevs.in)",
    location: "Mumbai, India",
    type: "experience",
    description: "Engineered production full-stack web applications, commercial SaaS tools, and client platforms utilizing Java Spring Boot, the MERN stack, and modern database systems over 1.8+ years.",
    achievements: [
      "Engineered FreakDevs-Invoice SaaS: Reduced invoice processing time by 80% and elevated data security by 75% using JWT Bearer Authentication.",
      "Built CeramicsHeaven E-Commerce platform with Java Spring Boot, MySQL, and a comprehensive React Admin dashboard, improving operational efficiency by 60%.",
      "Delivered Dattakrupa Jewellers, The Illume by REGA, and OptivaCare digital platforms, expanding client online reach.",
      "Architected REST endpoints, relational & NoSQL schemas, and responsive client interfaces."
    ],
    skills: ["Java", "Spring Boot", "Hibernate", "ReactJS", "Node.js", "Express.js", "MongoDB", "MySQL", "TailwindCSS", "1.8+ Years"]
  },
  {
    year: "2020 — 2024",
    period: "2020 — 2024 (4 Years)",
    role: "Bachelor of Engineering (Computer Engineering)",
    organization: "Gharda Institute of Technology (University of Mumbai)",
    location: "Khed, Maharashtra, India",
    type: "education",
    description: "Graduated with a strong CGPA of 8.50/10 in Computer Engineering from the University of Mumbai, with a solid grounding in Data Structures, Algorithms, Object-Oriented Design, Operating Systems, and DBMS.",
    achievements: [
      "Graduated with First Class with Distinction (CGPA: 8.50 / 10.0).",
      "Secured 5th Rank nationally with Cash Consolation Prize in the National Level Hackathon (Codebits 2.0) for the MediSync healthcare hub.",
      "Completed certifications in Java Programming (NPTEL) and Full Stack Development (Symbiosis & Capgemini).",
      "Awarded Gold Medal in University Sports Powerlifting and 2nd Winner in Cultural Singing."
    ],
    skills: ["Computer Engineering", "Data Structures", "Algorithms", "Java", "C#", "DBMS", "Operating Systems", "CGPA 8.50"]
  },
  {
    year: "2018 — 2021",
    period: "2018 — 2021 (3 Years)",
    role: "Diploma in Computer Engineering",
    organization: "Yashwantrao Bhonsale Polytechnic (MSBTE)",
    location: "Sawantwadi, Maharashtra, India",
    type: "education",
    description: "Comprehensive 3-year technical diploma program in Computer Engineering with deep focus on C programming, fundamentals of computing, database systems, and web technologies.",
    achievements: [
      "Graduated with Distinction scoring 89.66% across the MSBTE curriculum.",
      "Secured 2nd Rank in State Level C Programming Competition (2019–20).",
      "Built solid practical foundation in algorithmic problem solving and modular code construction."
    ],
    skills: ["C Programming", "Computer Engineering", "MSBTE", "Algorithms", "89.66%"]
  }
];

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: "dotnet-architecture",
    title: "C# & ASP.Net Enterprise API Architecture",
    subtitle: "Clean service layers, dependency injection & structured error handling",
    icon: "Server",
    description: "Drawing from enterprise healthcare and claims engineering at Health India TPA & Alphonsol, I architect structured backend services in C# and ASP.Net Core. Decoupled controllers, service layers, and repository interfaces ensure maintainability, testability, and fast execution.",
    bulletPoints: [
      "Strict separation of concerns: Controller -> Business Service -> Data Access Layer.",
      "Dependency Injection pipelines for low coupling and modular feature extensibility.",
      "Standardized API error contracts with consistent HTTP status codes, validation mappings, and logging.",
      "Asynchronous I/O pipelines (async/await) maximizing throughput under concurrent client traffic."
    ],
    codeSnippet: `// Enterprise Controller & Service Contract in C# / ASP.Net
[ApiController]
[Route("api/v1/[controller]")]
public class ClaimsController : ControllerBase
{
    private readonly IClaimService _claimService;
    private readonly ILogger<ClaimsController> _logger;

    public ClaimsController(IClaimService claimService, ILogger<ClaimsController> logger)
    {
        _claimService = claimService;
        _logger = logger;
    }

    [HttpPost("process")]
    public async Task<IActionResult> ProcessClaimAsync([FromBody] ProcessClaimRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await _claimService.ProcessClaimAsync(request);
        return result.IsSuccess 
            ? Ok(result.Data) 
            : StatusCode(result.StatusCode, result.ErrorMessage);
    }
}`,
    tags: ["C#", "ASP.Net Core", "Enterprise APIs", "Clean Architecture", "Health India TPA"]
  },
  {
    id: "database-optimization",
    title: "SQL Server & Relational Database Engineering",
    subtitle: "Stored procedures, index tuning & ACID transactional integrity",
    icon: "Database",
    description: "At Health India TPA, Alphonsol, and across my full-stack projects, I design normalized relational schemas in SQL Server and MySQL. Strategic indexing on foreign keys and search criteria eliminates costly full table scans and ensures query speed.",
    bulletPoints: [
      "Optimized non-clustered composite indexes on high-cardinality foreign keys and filter criteria.",
      "Stored procedures and parameterized queries preventing SQL injection and caching execution plans.",
      "ACID transactional consistency during financial and claim state transitions.",
      "Query optimization: Avoiding N+1 select bottlenecks via batch lookups and eager loading."
    ],
    codeSnippet: `/* SQL Server Indexing & Stored Procedure Execution */
CREATE NONCLUSTERED INDEX IX_Claims_MemberId_Status_Date
ON dbo.Claims (MemberId, Status, SubmissionDate DESC)
INCLUDE (ApprovedAmount, ClaimReferenceNumber);

CREATE PROCEDURE dbo.sp_GetMemberClaimSummary
    @MemberId INT,
    @Status VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        c.ClaimReferenceNumber,
        c.ApprovedAmount,
        c.SubmissionDate,
        m.MemberName
    FROM dbo.Claims c WITH (NOLOCK)
    INNER JOIN dbo.Members m ON m.MemberId = c.MemberId
    WHERE c.MemberId = @MemberId AND c.Status = @Status
    ORDER BY c.SubmissionDate DESC;
END;`,
    tags: ["SQL Server", "MySQL", "Index Tuning", "Stored Procedures", "ACID Transactions"]
  },
  {
    id: "spring-hibernate",
    title: "Java Spring Boot & Hibernate Microservices",
    subtitle: "Enterprise REST services, Spring Data JPA & admin analytics",
    icon: "Server",
    description: "As engineered in CeramicsHeaven and MediSync, I build robust Java Spring Boot web applications. Decoupled Spring Data JPA repositories, Hibernate ORM caching, and Spring Security access controls ensure scalable operations.",
    bulletPoints: [
      "Spring Boot RESTful controllers adhering to standardized JSON payload contracts.",
      "Hibernate ORM entity mappings with optimized lazy/eager fetch strategies.",
      "Administrative dashboard backend powering operational efficiency by 60%.",
      "Spring Security authentication and role-based endpoint protection."
    ],
    codeSnippet: `// Spring Boot Service Layer with Transactional Integrity
@Service
@Transactional
public class OrderServiceImpl implements OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderServiceImpl(OrderRepository orderRepo, ProductRepository productRepo) {
        this.orderRepository = orderRepo;
        this.productRepository = productRepo;
    }

    @Override
    public OrderResponseDto createOrder(OrderRequestDto request) {
        Product product = productRepository.findById(request.getProductId())
            .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
            
        product.decrementStock(request.getQuantity());
        Order order = new Order(product, request.getQuantity(), request.getCustomerId());
        Order saved = orderRepository.save(order);
        return OrderResponseDto.fromEntity(saved);
    }
}`,
    tags: ["Java", "Spring Boot", "Hibernate", "Spring Security", "MySQL"]
  },
  {
    id: "jwt-security",
    title: "JWT Bearer Authentication & Role-Based Security",
    subtitle: "Stateless token verification, route guards & client tenancy isolation",
    icon: "Shield",
    description: "As implemented in FreakDevs-Invoice (increasing security by 75%), I implement stateless JWT Bearer token authentication, bcrypt password hashing, and role authorization middleware to protect sensitive client financial data.",
    bulletPoints: [
      "Cryptographically signed JWT tokens with expiration guards and refresh routines.",
      "Middleware authorization guards enforcing role-based access control (RBAC).",
      "Input sanitization and parameter validation protecting against OWASP Top 10 vulnerabilities.",
      "Client-level data tenancy isolation ensuring private financial record boundaries."
    ],
    codeSnippet: `// JWT Bearer Token Verification Middleware in Node.js / Express
export const authenticateJWT = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token payload.' });
  }
};`,
    tags: ["JWT", "Authentication", "RBAC", "Node.js", "Security Best Practices"]
  }
];

export const NOW_DATA: NowItem[] = [
  {
    status: "Currently Using",
    title: "Healthcare TPA Software & C# / .NET Core",
    description: "Engineering high-throughput insurance claims processing and backend services at Health India TPA Services Pvt. Ltd., optimizing SQL Server data workflows.",
    tags: ["C#", ".NET Core", "SQL Server", "REST APIs", "Health India TPA"]
  },
  {
    status: "Currently Using",
    title: "PeerFlux & Modern React 18, Next.js, TypeScript & Framer Motion",
    description: "Architecting real-time WebRTC healthcare video platforms (PeerFlux) and high-fidelity client applications with fluid motion physics and modern responsive UI.",
    tags: ["WebRTC", "React 18", "Next.js", "TypeScript", "Tailwind CSS"]
  },
  {
    status: "Currently Exploring",
    title: "Advanced Distributed Architectures & DX",
    description: "Exploring advanced microservices design patterns, distributed caching with Redis, and hardware-accelerated Canvas & Web Audio experiences.",
    tags: ["Distributed Systems", "Redis", "Microservices", "Web Audio"]
  }
];
