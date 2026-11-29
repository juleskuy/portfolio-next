import type { Locale } from '@/lib/i18n-types';

export interface ExperienceItem {
  id: string;
  role: Record<Locale, string>;
  company: string;
  location: string;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  stack: string[];
}

export interface EducationItem {
  degree: Record<Locale, string>;
  school: string;
  period: string;
  focus: Record<Locale, string>;
}

export interface ToolkitLayer {
  index: string;
  group: string;
  role: Record<Locale, string>;
  items: string[];
}

export interface CareerReceiptPhase {
  group: string;
  metric: string;
  items: [string, string][];
}

export const PROFILE = {
  name: 'Zulfan Nurrahman',
  handle: 'juleskuy',
  nickname: 'Jule',
  title: {
    en: 'Full-Stack & Front-End Web Developer',
    id: 'Full-Stack & Front-End Web Developer',
  },
  about: {
    en: 'Dynamic Full-Stack & Front-End Web Developer based in Bandung, Indonesia (S.Kom., UNIKOM). Shipping scalable, interactive, user-centric web applications, REST APIs, and edge-deployed platforms since 2020 with strict attention to Core Web Vitals, accessibility, and long-term maintainability.',
    id: 'Full-Stack & Front-End Web Developer berbasis di Bandung, Indonesia (S.Kom., UNIKOM). Membangun aplikasi web interaktif, REST API, dan platform edge berperforma tinggi sejak 2020 dengan fokus pada Core Web Vitals, aksesibilitas, dan kode yang mudah dirawat.',
  },
  email: 'info@juleprod.cloud',
  phone: '+62 812 2217 9661',
  whatsappUrl:
    'https://wa.me/6281222179661?text=Hello%20Zulfan%2C%20I%20visited%20juleskuy.cloud%20and%20would%20like%20to%20connect.',
  location: 'Bandung, West Java, Indonesia',
  coords: '6.9175° S · 107.6191° E',
  website: 'https://juleskuy.cloud',
  studioUrl: 'https://juleprod.cloud',
  github: 'https://github.com/juleskuy',
  linkedin: 'https://www.linkedin.com/in/juleskuy',
  instagram: 'https://www.instagram.com/zulfann22/',
  discord: 'https://discord.com/users/344847173386502149',
  profileImage: '/images/profile.png',
  profileCasualImage: '/images/profile-casual.webp',
  stats: {
    projects: '35+',
    productionSystems: '12+',
    clients: '8+',
    since: '2020',
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'rensa-backend-2026',
    role: {
      en: 'Backend & Web CMS Developer (Freelance)',
      id: 'Backend & Web CMS Developer (Freelance)',
    },
    company: 'Rensa ID',
    location: 'Bandung',
    period: { en: 'Jan 2026 – Present', id: 'Jan 2026 – Sekarang' },
    summary: {
      en: 'Architecting REST webservices and an 8+ module admin CMS powering the Rensa ID mobile and web ecosystem at 100% production uptime.',
      id: 'Merancang REST webservice dan admin CMS 8+ modul yang menopang ekosistem mobile dan web Rensa ID dengan 100% uptime produksi.',
    },
    deliverables: {
      en: [
        'Architected 12–15 scalable REST API endpoints powering the Rensa ID mobile app.',
        'Built a comprehensive Web CMS Admin panel for catalog, series, banners, and user orchestration.',
        'Designed normalized MySQL database schemas for seamless mobile-to-web synchronization.',
      ],
      id: [
        'Merancang 12–15 endpoint REST API terstruktur untuk menopang aplikasi mobile Rensa ID.',
        'Membangun Web CMS Admin panel lengkap untuk katalog, seri produk, banner, dan manajemen pengguna.',
        'Menyusun struktur database MySQL ternormalisasi demi sinkronisasi data web dan mobile yang stabil.',
      ],
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API'],
  },
  {
    id: 'pancaran-kasih-2025',
    role: {
      en: 'Front-End Web Developer (Freelance)',
      id: 'Front-End Web Developer (Freelance)',
    },
    company: 'Pancaran Kasih Abadi',
    location: 'Bekasi',
    period: { en: 'Jul 2025 – Sep 2025', id: 'Jul 2025 – Sep 2025' },
    summary: {
      en: 'Delivered a custom PHP MVC organizational platform (18 routes, 14 controllers, 11 models) serving 16 branches and 250+ sponsors.',
      id: 'Membangun platform organisasi berbasis PHP MVC custom (18 route, 14 controller, 11 model) untuk melayani 16 cabang dan 250+ sponsor.',
    },
    deliverables: {
      en: [
        'Built custom PHP MVC architecture separating public assets from private core logic.',
        'Implemented CRUD for worker records, payroll, work experience logs, RBAC auth, and PHPMailer alerts.',
        'Hardened .htaccess rules, Composer autoloading, validation, and secure session handling.',
      ],
      id: [
        'Membangun arsitektur PHP MVC custom dengan pemisahan aset publik dan inti privat.',
        'Mengimplementasikan CRUD data pekerja, penggajian, riwayat kerja, autentikasi RBAC, dan notifikasi PHPMailer.',
        'Memperkuat aturan .htaccess, Composer autoload, validasi input, dan keamanan session.',
      ],
    },
    stack: ['PHP MVC', 'MySQL', 'PHPMailer', 'Bootstrap'],
  },
  {
    id: 'rensa-fullstack-2025',
    role: {
      en: 'Full Stack Web Developer (Freelance)',
      id: 'Full Stack Web Developer (Freelance)',
    },
    company: 'Rensa ID',
    location: 'Bandung',
    period: { en: 'Apr 2025 – Sep 2025', id: 'Apr 2025 – Sep 2025' },
    summary: {
      en: 'Shipped Rensa ID’s high-converting Laravel landing page and Vuex admin dashboard serving 1,500+ monthly visitors under 2s.',
      id: 'Merilis landing page Laravel Rensa ID dan dashboard admin Vuex untuk 1.500+ pengunjung/bulan dengan waktu muat di bawah 2 detik.',
    },
    deliverables: {
      en: [
        'Developed responsive Laravel landing pages achieving a 2.5% conversion rate and sub-2s loads.',
        'Built Vuex-powered admin dashboard bridging frontend views with backend catalog APIs.',
        'Collaborated directly with stakeholders across 5+ on-schedule delivery milestones.',
      ],
      id: [
        'Mengembangkan landing page Laravel responsif dengan tingkat konversi 2,5% dan loading di bawah 2 detik.',
        'Membangun dashboard admin berbasis Vuex yang terintegrasi penuh dengan API katalog backend.',
        'Berkolaborasi langsung bersama pemangku kepentingan di 5+ milestone rilis tepat waktu.',
      ],
    },
    stack: ['Laravel', 'Vue (Vuex)', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'jaeda-2024',
    role: {
      en: 'Social Media Specialist',
      id: 'Social Media Specialist',
    },
    company: 'Jaeda',
    location: 'Bandung',
    period: { en: 'Apr 2024 – Aug 2024', id: 'Apr 2024 – Agu 2024' },
    summary: {
      en: 'Directed digital content strategy, audience engagement analytics, and community growth campaigns.',
      id: 'Mengelola strategi konten digital, analitik keterlibatan audiens, dan kampanye pertumbuhan komunitas.',
    },
    deliverables: {
      en: [
        'Managed editorial calendars and multi-format brand storytelling across social channels.',
        'Measured engagement metrics and refined content hooks to strengthen community reach.',
      ],
      id: [
        'Mengelola kalender editorial dan penceritaan brand lintas kanal media sosial.',
        'Menganalisis metrik performa konten untuk meningkatkan jangkauan dan interaksi komunitas.',
      ],
    },
    stack: ['Content Strategy', 'Analytics', 'Community Ops'],
  },
  {
    id: 'pln-bandung-2020',
    role: {
      en: 'Front-End Web Developer',
      id: 'Front-End Web Developer',
    },
    company: 'PLN Kota Bandung',
    location: 'Bandung',
    period: { en: 'Aug 2020 – Nov 2020', id: 'Agu 2020 – Nov 2020' },
    summary: {
      en: 'Re-engineered Google Maps location finder UI for 5,000+ monthly visitors, cutting map initialization wait times by 50%.',
      id: 'Merancang ulang UI pencari lokasi Google Maps untuk 5.000+ pengunjung/bulan, memangkas waktu muat peta sebesar 50%.',
    },
    deliverables: {
      en: [
        'Implemented multi-marker location features with lazy info-window hydration via Google Maps API.',
        'Cut map load latency from 5.0s to 2.5s across 95% cross-browser compatibility.',
      ],
      id: [
        'Mengimplementasikan fitur multi-marker lokasi dengan hidrasi info-window bertahap via Google Maps API.',
        'Memangkas latensi muat peta dari 5,0 detik menjadi 2,5 detik pada kompatibilitas browser 95%.',
      ],
    },
    stack: ['JavaScript', 'Google Maps API', 'HTML5', 'CSS3'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      en: 'Bachelor of Computer Science (S.Kom.)',
      id: 'Sarjana Ilmu Komputer (S.Kom.)',
    },
    school: 'Universitas Komputer Indonesia (UNIKOM), Bandung',
    period: '2019 – 2023',
    focus: {
      en: 'Software architecture, databases, web systems engineering, and algorithms.',
      id: 'Arsitektur perangkat lunak, basis data, rekayasa sistem web, dan algoritma.',
    },
  },
  {
    degree: {
      en: 'Software Engineering (RPL)',
      id: 'Rekayasa Perangkat Lunak (RPL)',
    },
    school: 'SMKN 4 Bandung, Bandung',
    period: '2014 – 2017',
    focus: {
      en: 'Foundational web programming, relational databases, and MVC application craft.',
      id: 'Pemrograman web dasar, basis data relasional, dan pengembangan aplikasi MVC.',
    },
  },
];

export const TOOLKIT_LAYERS: ToolkitLayer[] = [
  {
    index: '01',
    group: 'FRONTEND',
    role: {
      en: 'Edge UI, fluid typography & kinetic motion',
      id: 'UI edge, tipografi fluida & gerak kinetik',
    },
    items: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'JavaScript (ES6+)',
      'Vue / Vuex',
      'Tailwind CSS 4',
      'Bootstrap',
      'HTML5 / CSS3',
    ],
  },
  {
    index: '02',
    group: 'BACKEND & API',
    role: {
      en: 'Edge runtimes, REST contracts & PHP/Laravel systems',
      id: 'Runtime edge, kontrak REST & sistem PHP/Laravel',
    },
    items: [
      'Cloudflare Workers',
      'Node.js',
      'Laravel',
      'PHP (MVC)',
      'REST API',
      'OpenAPI 3.1',
    ],
  },
  {
    index: '03',
    group: 'DATA & CLOUD',
    role: {
      en: 'Relational schemas, query indexes & edge persistence',
      id: 'Skema relasional, indeks query & persistensi edge',
    },
    items: [
      'Cloudflare D1',
      'MySQL',
      'MariaDB',
      'PostgreSQL',
      'Firebase',
      'Drizzle ORM',
    ],
  },
  {
    index: '04',
    group: 'AI & TOOLING',
    role: {
      en: 'LLM pipelines, automation & shipping workflow',
      id: 'Pipeline LLM, otomasi & alur rilis terstruktur',
    },
    items: [
      'Gemini AI',
      'OpenAI',
      'Claude',
      'Git / GitHub',
      'CI/CD',
      'Agile / Scrum',
      'pnpm / NPM',
    ],
  },
];

export function getCareerReceiptPhases(locale: Locale): CareerReceiptPhase[] {
  if (locale === 'id') {
    return [
      {
        group: '2014–2023 · FONDASI & AKADEMIK',
        metric: 'S.KOM. UNIKOM',
        items: [
          ['SMKN 4 Bandung — Rekayasa Perangkat Lunak', '2014–2017'],
          ['UNIKOM Bandung — Sarjana Komputer (S.Kom.)', '2019–2023'],
        ],
      },
      {
        group: '2020–2024 · PRODUKSI AWAL & KONTEN',
        metric: '5.000+ /BLN',
        items: [
          ['PLN Kota Bandung — Optimasi Google Maps (-50% muat)', '2020'],
          ['Apotikita & SpendSense — -65% latensi, 1.200+ MAU', '2022–2024'],
          ['Jaeda Bandung — Strategi & Analitik Sosial', '2024'],
        ],
      },
      {
        group: '2025 · SISTEM SKALA BISNIS',
        metric: '16 CABANG',
        items: [
          ['Rensa ID — Landing Page & Dashboard Vuex (<2 dtk)', '2025'],
          ['Pancaran Kasih Abadi — PHP MVC 18 routes / 16 cabang', '2025'],
        ],
      },
      {
        group: '2026 · ARSITEKTUR & STUDIO',
        metric: '100% UPTIME',
        items: [
          ['Rensa ID — 12–15 REST API & CMS Admin 8+ modul', '2026–KINI'],
          ['JuleProd Studio — Edge Web App & Bilingual EN/ID', 'LIVE'],
        ],
      },
    ];
  }

  return [
    {
      group: '2014–2023 · ACADEMIC FOUNDATION',
      metric: 'S.KOM. UNIKOM',
      items: [
        ['SMKN 4 Bandung — Software Engineering (RPL)', '2014–2017'],
        ['UNIKOM Bandung — Bachelor of Computer Science', '2019–2023'],
      ],
    },
    {
      group: '2020–2024 · EARLY PRODUCTION SYSTEMS',
      metric: '5,000+ /MO',
      items: [
        ['PLN Kota Bandung — Google Maps optimization (-50% load)', '2020'],
        ['Apotikita & SpendSense — -65% load, 1,200+ MAU', '2022–2024'],
        ['Jaeda Bandung — Digital & Social Analytics', '2024'],
      ],
    },
    {
      group: '2025 · COMMERCIAL WEB PLATFORMS',
      metric: '16 BRANCHES',
      items: [
        ['Rensa ID — Laravel Landing & Vuex Admin (<2s)', '2025'],
        ['Pancaran Kasih Abadi — PHP MVC 18 routes / 16 branches', '2025'],
      ],
    },
    {
      group: '2026 · EDGE & WEB SERVICES',
      metric: '100% UPTIME',
      items: [
        ['Rensa ID — 12–15 REST APIs & 8-Module CMS', '2026–NOW'],
        ['JuleProd Studio — Founder-Led Edge Engineering', 'LIVE'],
      ],
    },
  ];
}
