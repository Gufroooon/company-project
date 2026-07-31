import type { TeamMember, ServiceItem, ProcessStep, Testimonial } from '../types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'gufron-nadhif',
    name: 'Gufron Nadhif',
    role: {
      id: 'Chief Technology Officer & Lead Architect',
      en: 'Chief Technology Officer & Lead Architect'
    },
    bio: {
      id: 'Spesialis arsitektur komputasi awan, distributed systems, dan performa tinggi React/Node. Memiliki pengalaman 7+ tahun memimpin rekayasa lunak enterprise.',
      en: 'Specialist in cloud compute architecture, distributed systems, and high-performance React/Node engines. 7+ years leading enterprise software engineering.'
    },
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    portfolioUrl: 'https://react.dev',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      website: 'https://react.dev'
    },
    skills: ['React / Next.js', 'TypeScript', 'System Design', 'GraphQL', 'AWS / Kubernetes']
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: {
      id: 'Head of Design & Motion Systems',
      en: 'Head of Design & Motion Systems'
    },
    bio: {
      id: 'Desainer UI/UX pemenang penghargaan Awwwards dengan spesialisasi mikro-interaksi, 3D web graphics, dan sistem desain scalable.',
      en: 'Awwwards-winning UI/UX designer specializing in micro-interactions, 3D web graphics, and scalable design systems.'
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    portfolioUrl: 'https://framer.com',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      website: 'https://framer.com'
    },
    skills: ['UI/UX Design', 'Figma', 'Framer Motion', '3D WebGL', 'Design Systems']
  },
  {
    id: 'alexander-vance',
    name: 'Alexander Vance',
    role: {
      id: 'Lead Full-Stack & AI Engineer',
      en: 'Lead Full-Stack & AI Engineer'
    },
    bio: {
      id: 'Pakar integrasi AI, Large Language Models, backend throughput tinggi, dan infrastruktur data real-time.',
      en: 'Expert in AI integration, Large Language Models, high-throughput backend systems, and real-time data pipelines.'
    },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    portfolioUrl: 'https://vercel.com',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      website: 'https://vercel.com'
    },
    skills: ['Python / PyTorch', 'Node.js / Go', 'PostgreSQL', 'Docker', 'REST & gRPC']
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    title: {
      id: 'Pengembangan Website & App Web',
      en: 'Website & Web App Development'
    },
    subtitle: {
      id: 'Performa sub-detik & UI Awwwards',
      en: 'Sub-second performance & Awwwards UI'
    },
    description: {
      id: 'Aplikasi web modern berkecepatan tinggi yang dibangun dengan React, Next.js, TypeScript, dan arsitektur modular terkini.',
      en: 'High-speed modern web applications built with React, Next.js, TypeScript, and state-of-the-art modular architecture.'
    },
    iconName: 'Globe',
    badge: 'RECOMMENDED FOR ENTERPRISE',
    colSpan: 'md:col-span-8',
    colorGradient: 'from-blue-600/20 via-indigo-600/10 to-transparent',
    techTags: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite']
  },
  {
    id: 'mobile-dev',
    title: {
      id: 'Aplikasi Mobile iOS & Android',
      en: 'iOS & Android Mobile Apps'
    },
    subtitle: {
      id: 'Cross-platform native',
      en: 'Cross-platform native power'
    },
    description: {
      id: 'Pengalaman aplikasi seluler yang responsif, intuitif, dan responsif dengan integrasi hardware mendalam.',
      en: 'Responsive, intuitive mobile application experiences with deep hardware integration.'
    },
    iconName: 'Smartphone',
    badge: 'MOBILE FIRST',
    colSpan: 'md:col-span-4',
    colorGradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    techTags: ['React Native', 'Flutter', 'iOS Swift', 'Android Kotlin']
  },
  {
    id: 'ui-ux',
    title: {
      id: 'UI/UX & System Design Editorial',
      en: 'UI/UX & Editorial System Design'
    },
    subtitle: {
      id: 'Estetika visual mewah 2026',
      en: '2026 Luxury Visual Aesthetic'
    },
    description: {
      id: 'Merancang antarmuka memukau dengan standar Awwwards, mikro-interaksi dinamis, dan sistem komponen yang konsisten.',
      en: 'Crafting stunning interfaces with Awwwards standards, dynamic micro-interactions, and consistent component systems.'
    },
    iconName: 'Layout',
    badge: 'AWWWARDS GRADE',
    colSpan: 'md:col-span-4',
    colorGradient: 'from-purple-500/20 via-pink-500/10 to-transparent',
    techTags: ['Figma', 'Framer', 'Prototyping', 'Design Tokens']
  },
  {
    id: 'system-integration',
    title: {
      id: 'Integrasi Sistem Enterprise',
      en: 'Enterprise System Integration'
    },
    subtitle: {
      id: 'Skalabilitas tanpa batas',
      en: 'Limitless Scalability'
    },
    description: {
      id: 'Menghubungkan platform eksternal, cloud database, dan layanan pihak ketiga dalam satu saluran terpadu.',
      en: 'Connecting external platforms, cloud databases, and third-party services into a single unified pipeline.'
    },
    iconName: 'Cpu',
    badge: 'HIGH THROUGHPUT',
    colSpan: 'md:col-span-8',
    colorGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    techTags: ['Microservices', 'Docker', 'Kubernetes', 'Event Bus']
  },
  {
    id: 'api-dev',
    title: {
      id: 'Pengembangan API & Backend',
      en: 'API Development & Backend'
    },
    subtitle: {
      id: 'RESTful & GraphQL kilat',
      en: 'Blazing RESTful & GraphQL'
    },
    description: {
      id: 'Arsitektur server yang aman, berkecepatan tinggi, dan mampu menangani ribuan request per detik.',
      en: 'Secure server architecture built for speed and capable of serving thousands of requests per second.'
    },
    iconName: 'Server',
    badge: 'SECURE BACKEND',
    colSpan: 'md:col-span-6',
    colorGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    techTags: ['Node.js', 'Go', 'GraphQL', 'PostgreSQL', 'Redis']
  },
  {
    id: 'maintenance',
    title: {
      id: 'Pemeliharaan & Pemantauan 24/7',
      en: '24/7 Maintenance & Support'
    },
    subtitle: {
      id: 'Garansi Uptime 99.99%',
      en: '99.99% Uptime Guarantee'
    },
    description: {
      id: 'Dukungan teknis proaktif, pembaruan keamanan otomatis, dan pemantauan performa tanpa henti.',
      en: 'Proactive technical support, automated security updates, and continuous performance monitoring.'
    },
    iconName: 'ShieldCheck',
    badge: '24/7 SUPPORT',
    colSpan: 'md:col-span-6',
    colorGradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    techTags: ['SLA 99.99%', 'Datadog', 'Security Audit', 'Patching']
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: {
      id: 'Discovery & Riset',
      en: 'Discovery & Research'
    },
    description: {
      id: 'Memahami visi bisnis, menganalisis kompetitor, dan menentukan arsitektur teknis terbaik.',
      en: 'Understanding your business vision, analyzing competitors, and establishing the optimal tech architecture.'
    },
    duration: {
      id: '1 Minggu',
      en: '1 Week'
    },
    deliverables: {
      id: ['Dokumen Spesifikasi Teknis', 'User Flow Diagram', 'Project Roadmap'],
      en: ['Technical Specification Document', 'User Flow Diagram', 'Project Roadmap']
    }
  },
  {
    number: '02',
    title: {
      id: 'Perencanaan Arsitektur',
      en: 'Architecture Planning'
    },
    description: {
      id: 'Merancang struktur basis data, skema API, dan memilih stack teknologi paling optimal.',
      en: 'Designing database schemas, API contracts, and selecting the optimal technology stack.'
    },
    duration: {
      id: '1 Minggu',
      en: '1 Week'
    },
    deliverables: {
      id: ['Database ERD Schema', 'API Swagger Specs', 'Cloud Infrastructure Design'],
      en: ['Database ERD Schema', 'API Swagger Specs', 'Cloud Infrastructure Design']
    }
  },
  {
    number: '03',
    title: {
      id: 'Desain UI/UX Editorial',
      en: 'Editorial UI/UX Design'
    },
    description: {
      id: 'Membangun prototipe interaktif berkesan tinggi dengan sistem desain yang rapi.',
      en: 'Crafting high-impact interactive prototypes with a clean, reusable design system.'
    },
    duration: {
      id: '2-3 Minggu',
      en: '2-3 Weeks'
    },
    deliverables: {
      id: ['High-Fidelity Figma Mockups', 'Framer Prototype', 'Design System Tokens'],
      en: ['High-Fidelity Figma Mockups', 'Framer Prototype', 'Design System Tokens']
    }
  },
  {
    number: '04',
    title: {
      id: 'Pengembangan Kode Modular',
      en: 'Modular Code Development'
    },
    description: {
      id: 'Mengontruksi sistem frontend dan backend dengan prinsip clean code dan type safety.',
      en: 'Constructing frontend and backend systems with clean code principles and type safety.'
    },
    duration: {
      id: '4-8 Minggu',
      en: '4-8 Weeks'
    },
    deliverables: {
      id: ['React / TS Codebase', 'Backend Microservices', 'CI/CD Automated Pipeline'],
      en: ['React / TS Codebase', 'Backend Microservices', 'CI/CD Automated Pipeline']
    }
  },
  {
    number: '05',
    title: {
      id: 'Pengujian & Keamanan',
      en: 'Testing & Security Audit'
    },
    description: {
      id: 'Audit beban kerja, uji penetrasi keamanan, dan verifikasi skor Core Web Vitals.',
      en: 'Workload load testing, security penetration testing, and Core Web Vitals validation.'
    },
    duration: {
      id: '1-2 Minggu',
      en: '1-2 Weeks'
    },
    deliverables: {
      id: ['Automated Jest/Cypress Tests', 'Security Audit Report', 'Lighthouse 95+ Score'],
      en: ['Automated Jest/Cypress Tests', 'Security Audit Report', 'Lighthouse 95+ Score']
    }
  },
  {
    number: '06',
    title: {
      id: 'Peluncuran & Pemantauan',
      en: 'Launch & 24/7 Ops'
    },
    description: {
      id: 'Peluncuran zero-downtime, pengaktifan pemantauan real-time, dan handover dokumentasi.',
      en: 'Zero-downtime deployment, real-time monitoring activation, and documentation handover.'
    },
    duration: {
      id: 'Berkelanjutan',
      en: 'Ongoing'
    },
    deliverables: {
      id: ['Production Deployment', 'Monitoring Dashboards', 'Technical Documentation'],
      en: ['Production Deployment', 'Monitoring Dashboards', 'Technical Documentation']
    }
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Budi Santoso',
    role: 'Chief Product Officer',
    company: 'FintechGlobal Corp',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    projectType: 'Enterprise Web App & Integration',
    content: {
      id: 'Nexus Labs berhasil mengubah seluruh arsitektur sistem kami dalam waktu kurang dari 3 bulan. Kecepatan loading aplikasi kami meningkat 300% dan konversi pengguna naik secara signifikan.',
      en: 'Nexus Labs transformed our entire system architecture in under 3 months. Our application load speed increased by 300% and user conversion rose significantly.'
    }
  },
  {
    id: 'test-2',
    name: 'Sarah Jenkins',
    role: 'VP of Engineering',
    company: 'Veloce AI Solutions (US)',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    projectType: 'AI Dashboard & Motion UI',
    content: {
      id: 'Kualitas kode dan perhatian pada detail visual yang ditunjukkan tim ini sejajar dengan standar agensi Awwwards Silicon Valley. Sangat profesional!',
      en: 'The code quality and attention to visual detail demonstrated by this team is on par with Silicon Valley Awwwards-grade agencies. Truly exceptional work!'
    }
  },
  {
    id: 'test-3',
    name: 'Rian Pratama',
    role: 'Founder & CEO',
    company: 'Aura Logistics System',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    projectType: 'Mobile App & Cloud API',
    content: {
      id: 'Responsivitas dan komunikasi tim Nexus Labs sangat luar biasa. Iframe preview modal portfolio mereka memudahkan kami melihat standar eksekusi nyata sebelum memulai proyek.',
      en: 'The responsiveness and communication from Nexus Labs were stellar. Their engineering transparency gave us 100% confidence from day one.'
    }
  }
];
