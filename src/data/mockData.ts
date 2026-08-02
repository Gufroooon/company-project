import type { ServiceItem, ProcessStep, Testimonial } from '../types';


export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    title: {
      id: 'Website Profil Usaha',
      en: 'Business Profile Website'
    },
    subtitle: {
      id: 'Untuk toko, jasa, dan UMKM',
      en: 'For shops, services, and SMBs'
    },
    description: {
      id: 'Website rapi berisi profil usaha, layanan, keunggulan, lokasi, dan tombol WhatsApp agar pelanggan mudah menghubungi Anda.',
      en: 'A clear website with business profile, services, advantages, location, and WhatsApp contact.'
    },
    iconName: 'Globe',
    badge: 'PALING DIMINATI',
    colSpan: 'md:col-span-8',
    colorGradient: 'from-emerald-300/35 via-lime-200/20 to-transparent',
    techTags: ['Profil Usaha', 'SEO Dasar', 'WhatsApp', 'Maps', 'Mobile Friendly']
  },
  {
    id: 'mobile-dev',
    title: {
      id: 'Katalog Produk dan Jasa',
      en: 'Product and Service Catalog'
    },
    subtitle: {
      id: 'Mudah dilihat dari HP',
      en: 'Easy to browse on mobile'
    },
    description: {
      id: 'Tampilkan produk, menu, paket layanan, harga, dan foto usaha dengan susunan yang mudah dipahami.',
      en: 'Show products, menus, service packages, pricing, and photos in an easy-to-understand layout.'
    },
    iconName: 'Smartphone',
    badge: 'KATALOG ONLINE',
    colSpan: 'md:col-span-4',
    colorGradient: 'from-green-200/30 via-emerald-200/20 to-transparent',
    techTags: ['Produk', 'Menu', 'Harga', 'Galeri']
  },
  {
    id: 'ui-ux',
    title: {
      id: 'Desain Website Profesional',
      en: 'Professional Website Design'
    },
    subtitle: {
      id: 'Rapi dan mudah dibaca',
      en: 'Clean and easy to read'
    },
    description: {
      id: 'Tampilan website disesuaikan dengan identitas usaha agar lebih dipercaya calon pelanggan.',
      en: 'Website visuals matched to your business identity so customers can trust it more easily.'
    },
    iconName: 'Layout',
    badge: 'DESAIN BRAND',
    colSpan: 'md:col-span-4',
    colorGradient: 'from-lime-200/30 via-emerald-100/25 to-transparent',
    techTags: ['Warna Brand', 'Layout Rapi', 'Konten Jelas']
  },
  {
    id: 'system-integration',
    title: {
      id: 'Integrasi WhatsApp dan Maps',
      en: 'WhatsApp and Maps Integration'
    },
    subtitle: {
      id: 'Pelanggan mudah bertindak',
      en: 'Customers can act quickly'
    },
    description: {
      id: 'Hubungkan website ke WhatsApp, peta lokasi, email, media sosial, dan link penting lainnya.',
      en: 'Connect the website to WhatsApp, map location, email, social media, and other important links.'
    },
    iconName: 'Cpu',
    badge: 'RESPON CEPAT',
    colSpan: 'md:col-span-8',
    colorGradient: 'from-emerald-400/25 via-teal-200/20 to-transparent',
    techTags: ['WhatsApp', 'Maps', 'Email', 'Media Sosial']
  },
  {
    id: 'api-dev',
    title: {
      id: 'Landing Page Promosi',
      en: 'Promotion Landing Page'
    },
    subtitle: {
      id: 'Untuk iklan dan campaign',
      en: 'For ads and campaigns'
    },
    description: {
      id: 'Halaman promosi khusus untuk paket, promo, event, atau peluncuran produk agar calon pelanggan cepat paham.',
      en: 'A focused promotion page for packages, offers, events, or product launches.'
    },
    iconName: 'Server',
    badge: 'PROMOSI',
    colSpan: 'md:col-span-6',
    colorGradient: 'from-green-200/30 via-lime-100/25 to-transparent',
    techTags: ['Promo', 'Iklan', 'CTA', 'Form Kontak']
  },
  {
    id: 'maintenance',
    title: {
      id: 'Perawatan Website',
      en: 'Website Maintenance'
    },
    subtitle: {
      id: 'Update konten dan bantuan ringan',
      en: 'Content updates and light support'
    },
    description: {
      id: 'Bantuan update teks, foto, layanan, harga, dan pengecekan tampilan agar website tetap layak dipakai.',
      en: 'Help with text, photo, service, pricing updates, and display checks.'
    },
    iconName: 'ShieldCheck',
    badge: 'PERAWATAN',
    colSpan: 'md:col-span-6',
    colorGradient: 'from-teal-200/30 via-emerald-100/25 to-transparent',
    techTags: ['Update Konten', 'Cek Tampilan', 'Backup', 'Bantuan']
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
    role: 'Pemilik Usaha Kuliner',
    company: 'Dapur Bunda Sari',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    projectType: 'Website Menu dan Lokasi Usaha',
    content: {
      id: 'Website kami sekarang terlihat lebih rapi. Pelanggan bisa lihat menu, lokasi, dan langsung pesan lewat WhatsApp.',
      en: 'Our website now looks cleaner. Customers can view the menu, location, and order directly through WhatsApp.'
    }
  },
  {
    id: 'test-2',
    name: 'Siti Rahma',
    role: 'Owner Toko Fashion',
    company: 'Rahma Collection',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    projectType: 'Katalog Produk Online',
    content: {
      id: 'Katalog produk jadi mudah dibagikan ke calon pembeli. Tampilannya profesional dan tidak membingungkan.',
      en: 'The product catalog is easy to share with potential buyers. It looks professional and is not confusing.'
    }
  },
  {
    id: 'test-3',
    name: 'Rian Pratama',
    role: 'Pemilik Jasa Servis',
    company: 'Rian Service Center',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    projectType: 'Website Profil Jasa',
    content: {
      id: 'Calon pelanggan lebih mudah paham layanan kami dan langsung menghubungi lewat WhatsApp.',
      en: 'Potential customers understand our services more easily and contact us directly through WhatsApp.'
    }
  }
];
