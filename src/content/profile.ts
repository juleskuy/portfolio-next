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

export interface AboutStat {
  key: string;
  value: string;
  label: Record<Locale, string>;
}

export const PROFILE = {
  name: 'Zulfan Nurrahman',
  handle: 'juleskuy',
  nickname: 'Jule',
  title: {
    en: 'Full-Stack Web Developer',
    id: 'Full-Stack Web Developer',
  },
  about: {
    en: 'Dynamic Full-Stack Web Developer based in Bandung, Indonesia (S.Kom., UNIKOM). Shipping scalable, interactive, user-centric web applications, REST APIs, and edge-deployed platforms since 2020 with strict attention to Core Web Vitals, accessibility, and long-term maintainability.',
    id: 'Full-Stack Web Developer berbasis di Bandung, Indonesia (S.Kom., UNIKOM). Membangun aplikasi web interaktif, REST API, dan platform edge berperforma tinggi sejak 2020 dengan fokus pada Core Web Vitals, aksesibilitas, dan kode yang mudah dirawat.',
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
      en: 'Backend & Web CMS Developer',
      id: 'Backend & Web CMS Developer',
    },
    company: 'Rensa ID',
    location: 'Bandung',
    period: { en: 'Jan 2026 - Present', id: 'Jan 2026 - Sekarang' },
    summary: {
      en: 'Architecting Laravel 12 REST webservices and a 12-module admin CMS powering the Rensa ID mobile and web ecosystem at 100% production uptime.',
      id: 'Merancang REST webservice Laravel 12 dan admin CMS 12 modul yang menopang ekosistem mobile dan web Rensa ID dengan 100% uptime produksi.',
    },
    deliverables: {
      en: [
        'Architected paginated REST API endpoints and per-category wallpanel calculation APIs powering the Rensa ID mobile app.',
        'Built a 12-module Web CMS Admin panel for catalog, series, formulas, tutorials, survey requests, banners, and stores.',
        'Designed normalized MySQL database schemas with Firebase integration for seamless mobile-to-web synchronization.',
      ],
      id: [
        'Merancang endpoint REST API berpaginasi dan API rumus hitung material wallpanel per kategori untuk aplikasi mobile Rensa ID.',
        'Membangun Web CMS Admin 12 modul untuk katalog, seri produk, rumus material, tutorial foto/video, survei, banner, dan toko.',
        'Menyusun struktur database MySQL ternormalisasi dengan integrasi Firebase demi sinkronisasi web dan mobile yang stabil.',
      ],
    },
    stack: ['Laravel 12', 'PHP', 'MySQL', 'REST API', 'Firebase'],
  },
  {
    id: 'pancaran-kasih-2025',
    role: {
      en: 'Full-Stack Web Developer',
      id: 'Full-Stack Web Developer',
    },
    company: 'Pancaran Kasih Abadi',
    location: 'Bekasi',
    period: { en: 'Jul 2025 - Sep 2025', id: 'Jul 2025 - Sep 2025' },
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
      en: 'Full-Stack Web Developer',
      id: 'Full-Stack Web Developer',
    },
    company: 'Rensa ID',
    location: 'Bandung',
    period: { en: 'Apr 2025 - Sep 2025', id: 'Apr 2025 - Sep 2025' },
    summary: {
      en: 'Shipped Rensa ID’s multi-branch Laravel catalog website, interactive 360° showroom tour, and role-based admin CMS serving 1,500+ monthly visitors under 2s.',
      id: 'Merilis website katalog Laravel multi-cabang Rensa ID, tur showroom 360° interaktif, dan panel admin berbasis peran untuk 1.500+ pengunjung/bulan di bawah 2 detik.',
    },
    deliverables: {
      en: [
        'Developed responsive Laravel catalog and material calculator pages achieving a 2.5% conversion rate and sub-2s loads.',
        'Integrated interactive Pannellum 360° showroom panorama tours with hotspots manager, Quill rich-text CMS, and dynamic theme presets.',
        'Collaborated directly with stakeholders across 5+ on-schedule multi-branch delivery milestones.',
      ],
      id: [
        'Mengembangkan halaman katalog dan kalkulator kebutuhan material Laravel dengan tingkat konversi 2,5% dan loading di bawah 2 detik.',
        'Mengintegrasikan tur panorama showroom 360° Pannellum dengan pengelola hotspot, editor konten Quill, serta preset tema dinamis.',
        'Berkolaborasi langsung bersama pemangku kepentingan di 5+ milestone rilis lintas cabang tepat waktu.',
      ],
    },
    stack: ['Laravel 10', 'Bootstrap 5', 'Pannellum 360°', 'MySQL'],
  },
  {
    id: 'jaeda-2024',
    role: {
      en: 'Social Media Specialist',
      id: 'Social Media Specialist',
    },
    company: 'Jaeda',
    location: 'Bandung',
    period: { en: 'Apr 2024 - Aug 2024', id: 'Apr 2024 - Agu 2024' },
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
      en: 'Full-Stack Web Developer',
      id: 'Full-Stack Web Developer',
    },
    company: 'PLN Kota Bandung',
    location: 'Bandung',
    period: { en: 'Aug 2020 - Nov 2020', id: 'Agu 2020 - Nov 2020' },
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
    period: '2019 - 2023',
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
    period: '2014 - 2017',
    focus: {
      en: 'Foundational web programming, relational databases, and MVC application craft.',
      id: 'Pemrograman web dasar, basis data relasional, dan pengembangan aplikasi MVC.',
    },
  },
];

export const TOOLKIT_LAYERS: ToolkitLayer[] = [
  {
    index: '01',
    group: 'WEB & CLIENT UI',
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
      'Hono',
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

export const ABOUT_STATS: AboutStat[] = [
  {
    key: 'experience',
    value: '4+',
    label: {
      en: 'Years Experience',
      id: 'Tahun Pengalaman',
    },
  },
  {
    key: 'projects',
    value: '12+',
    label: {
      en: 'Shipped Projects',
      id: 'Proyek Dirilis',
    },
  },
  {
    key: 'technologies',
    value: '15+',
    label: {
      en: 'Core Technologies',
      id: 'Teknologi Inti',
    },
  },
];
