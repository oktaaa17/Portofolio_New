import slugify from 'slugify';
import type { LevelEnum, ProjectData, Timeline, WorkLevelFilter, WorkSortOption } from '~/types/stepper';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatShortDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return '';
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatDateRange(start: Date | string, end: Date | string): string {
  const s = formatShortDate(start);
  const e = formatShortDate(end);
  if (s && e && s === e) return s;
  return [s, e].filter(Boolean).join(' – ');
}

export function toProjectSlug(value: string): string {
  return slugify(value, { lower: true, strict: true });
}

export function sortProjects(list: ProjectData[], sort: WorkSortOption = 'most-recent'): ProjectData[] {
  const copy = [...list];
  if (sort === 'most-complex') {
    return copy.sort((a, b) => {
      const levelDiff = (a.level?.id ?? 99) - (b.level?.id ?? 99);
      if (levelDiff !== 0) return levelDiff;
      return new Date(b.dateEnd).getTime() - new Date(a.dateEnd).getTime();
    });
  }
  if (sort === 'oldest') {
    return copy.sort((a, b) => new Date(a.dateEnd).getTime() - new Date(b.dateEnd).getTime());
  }
  return copy.sort((a, b) => new Date(b.dateEnd).getTime() - new Date(a.dateEnd).getTime());
}

export function filterProjects(
  list: ProjectData[],
  options: { query?: string; level?: WorkLevelFilter; sort?: WorkSortOption } = {}
): ProjectData[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const level = options.level ?? 'all';
  const filtered = list.filter((project) => {
    const matchesLevel = level === 'all' || project.level?.name === level;
    if (!matchesLevel) return false;
    if (!q) return true;
    const haystack = [
      project.title,
      project.tagline ?? '',
      project.category ?? '',
      project.description,
      ...(project.coreTech ?? []),
      ...(project.tech ?? []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
  return sortProjects(filtered, options.sort ?? 'most-recent');
}

export const WORK_PROJECTS: ProjectData[] = [
  {
    slug: 'oktamindjourney',
    picture: '/v1748937093/portofolio/oktamindjourney/Screenshot_2025-06-03_144929_jdnxd6.png',
    title: 'Oktamindjourney',
    tagline: 'AI-Powered Blog & Analytics Platform',
    category: 'Full-Stack Web App',
    featured: true,
    dateStart: new Date('2025-02-12'),
    dateEnd: new Date('2025-05-27'),
    description:
      'Sistem manajemen konten modern yang mengintegrasikan AI (deepseek-r1-distill-llama-70b) untuk generasi ide & artikel, dilengkapi real-time updates via Pusher, autentikasi multi-provider, dan dashboard analytics interaktif.',
    highlights: [
      'Generasi ide & konten artikel berbasis AI dengan editor Markdown real-time',
      'Komentar, likes, dan metrik dashboard tersinkronisasi live via Pusher',
      'Autentikasi JWT + Google OAuth, rate limiting, dan RBAC (User/Admin/SuperAdmin)',
    ],
    links: [
      {
        link: 'https://oktamindjourney.space/home',
        live: 'Live Preview',
        preview: 'mdi:open-in-new',
      },
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748937093/portofolio/oktamindjourney/Screenshot_2025-06-03_144929_jdnxd6.png',
        alt: 'Oktamindjourney landing and blog feed view',
        id: 1,
      },
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748937092/portofolio/oktamindjourney/Screenshot_2025-06-03_145008_ibfods.png',
        alt: 'Oktamindjourney analytics dashboard view',
        id: 2,
      },
    ],
    level: { id: 1, name: 'High' as LevelEnum },
    coreTech: ['Vue 3', 'TypeScript', 'Hono.js', 'Prisma', 'Pusher', 'Tailwind CSS'],
    tech: [
      'Vue 3',
      'TypeScript',
      'Pinia',
      'Vue Router',
      'Tailwind CSS',
      'Hono.js',
      'Prisma',
      'Pusher',
      'ApexCharts',
      'Markdown-it',
      'md-editor-v3',
      'KaTeX',
      'Mermaid',
      'Cloudinary',
      'Google OAuth',
      'JWT',
      'Zod',
      'FormKit',
      'Axios',
      'VueUse',
      'Highlight.js',
      'Cropper.js',
      'Flatpickr',
      'jsVectorMap',
      'Pexels API',
      'Nodemailer',
    ],
  },
  {
    slug: 'data-entry',
    picture: '/v1748935150/portofolio/data-entry/Screenshot_2025-06-03_133742_j1soff.png',
    title: 'Data Entry',
    tagline: 'Employee Management & Data Visualization',
    category: 'Dashboard & CRUD',
    featured: true,
    dateStart: new Date('2024-02-01'),
    dateEnd: new Date('2024-05-30'),
    description:
      'Aplikasi manajemen data karyawan berbasis Firebase dengan fitur CRUD lengkap, autentikasi email & Google OAuth, filter bertingkat wilayah Indonesia, visualisasi grafik interaktif, serta export ke Excel.',
    highlights: [
      'Autentikasi multi-provider (Email/Password & Google OAuth) dengan verifikasi email',
      'Visualisasi distribusi karyawan menggunakan ApexCharts dan peta wilayah',
      'Filter lokasi bertingkat (Provinsi → Kelurahan) dan export laporan .xls',
    ],
    links: [
      {
        link: 'https://github.com/Dimas-oktavian17/Data-entry-apps.git',
        live: 'GitHub',
        preview: 'mdi:github',
      },
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748935150/portofolio/data-entry/Screenshot_2025-06-03_133742_j1soff.png',
        alt: 'Data Entry employee dashboard overview',
        id: 1,
      },
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748935149/portofolio/data-entry/Screenshot_2025-06-03_133906_jfgptd.png',
        alt: 'Data Entry employee form and table interface',
        id: 2,
      },
    ],
    linkYt: '/v1748966705/ulsf0u2becmkykwejqy9.mp4',
    level: { id: 2, name: 'Medium' as LevelEnum },
    coreTech: ['Vue 3', 'Firebase', 'Pinia', 'ApexCharts', 'Tailwind CSS', 'FormKit'],
    tech: [
      'Vue 3',
      'Firebase',
      'VueFire',
      'Pinia',
      'Vue Router',
      'ApexCharts',
      'jsVectorMap',
      'FormKit',
      'Tailwind CSS',
      'Axios',
      'Flatpickr',
      'VueUse',
      'Excel Export',
      'Vite',
    ],
  },
  {
    slug: 'volcano',
    picture: '/v1681990026/portofolio/mountain.png',
    title: 'Volcano',
    tagline: 'Indonesian Volcano Explorer',
    category: 'Web App',
    featured: true,
    dateStart: new Date('2023-12-19'),
    dateEnd: new Date('2024-01-13'),
    description:
      'Aplikasi web eksplorasi gunung berapi di Indonesia menggunakan API publik dari Yogi Saputro. Dilengkapi pencarian real-time, filter berbasis computed properties, dan reset instan.',
    highlights: [
      'Pencarian dan filter dinamis gunung berapi di Indonesia secara real-time',
      'Migrasi arsitektur dari Vanilla JS ke Vue 3 Composition API',
    ],
    links: [
      {
        link: 'https://volcano-vue.vercel.app/',
        live: 'Live Preview',
        preview: 'mdi:open-in-new',
      },
      {
        link: 'https://github.com/Dimas-oktavian17/Volcano-vue.git',
        live: 'GitHub',
        preview: 'mdi:github',
      },
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1681990026/portofolio/mountain.png',
        alt: 'Volcano explorer preview card',
        id: 1,
      },
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748843360/portofolio/Screenshot_2025-06-02_124330-front_ucv11v.png',
        alt: 'Volcano explorer main search interface',
        id: 2,
      },
    ],
    level: { id: 3, name: 'Basic' as LevelEnum },
    coreTech: ['Vue 3', 'Axios', 'Tailwind CSS', 'Vue Router', 'AutoAnimate'],
    tech: ['Vue 3', 'Vue Router', 'Axios', 'Tailwind CSS', '@formkit/auto-animate', 'Iconify', 'Vite'],
  },
  {
    slug: 'mstskp-landing-page',
    picture: '/v1681990025/portofolio/vue.png',
    title: 'MSTSKP Landing Page',
    tagline: 'Figma-to-Vue Animated Landing Page',
    category: 'Landing Page',
    featured: false,
    dateStart: new Date('2023-03-05'),
    dateEnd: new Date('2023-04-02'),
    description:
      'Landing page responsif hasil slicing desain Figma menggunakan Vue 3 dengan integrasi animasi interaktif, carousel responsif, dan simulasi autentikasi berbasis local storage.',
    highlights: [
      'Implementasi pixel-conscious slicing dari desain Figma ke Vue 3',
      'Interaksi animasi halus dengan Vue Kinesis, Flicking, dan Swiper',
    ],
    links: [
      {
        link: 'https://mstskp-id.vercel.app/',
        live: 'Live Preview',
        preview: 'mdi:open-in-new',
      },
      {
        link: 'https://github.com/Dimas-oktavian17/Mtskp--arrayid.git',
        live: 'GitHub',
        preview: 'mdi:github',
      },
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1681990025/portofolio/vue.png',
        alt: 'MSTSKP Landing Page hero preview',
        id: 1,
      },
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748844690/portofolio/mstkp/Screenshot_2025-06-02_131039_so8sav.png',
        alt: 'MSTSKP Landing Page section layout',
        id: 2,
      },
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748844690/portofolio/mstkp/Screenshot_2025-06-02_131019_l5asch.png',
        alt: 'MSTSKP Landing Page interactive cards',
        id: 3,
      },
    ],
    level: { id: 3, name: 'Basic' as LevelEnum },
    coreTech: ['Vue 3', 'Tailwind CSS', 'Swiper', 'Vue Kinesis', 'Vite'],
    tech: ['Vue 3', 'Tailwind CSS', 'Swiper', 'Vue Kinesis', 'Flicking', 'EmailJS', 'Vite'],
  },
  {
    slug: 'website-ppdb-kawung-1',
    picture: '/v1681990026/portofolio/PPDB.png',
    title: 'Website PPDB Kawung 1',
    tagline: 'School Admission Portal Frontend',
    category: 'Landing Page',
    featured: false,
    dateStart: new Date('2022-11-01'),
    dateEnd: new Date('2022-12-14'),
    description:
      'Website pendaftaran peserta didik baru (PPDB) untuk SMK Kawung 1 Surabaya. Fokus pengerjaan pada sisi front-end responsif, dark mode, dan carousel informasi menggunakan JavaScript murni.',
    highlights: [
      'Dibangun untuk kebutuhan nyata sekolah dengan deployment cPanel',
      'Transisi dark mode dan manajemen tabs dinamis menggunakan Vanilla JS',
    ],
    links: [
      {
        link: 'https://psb.smkkawung1sby.sch.id/',
        live: 'Archive Link',
        preview: 'mdi:open-in-new',
      },
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1681990026/portofolio/PPDB.png',
        alt: 'Website PPDB SMK Kawung 1 preview',
        id: 1,
      },
    ],
    level: { id: 3, name: 'Basic' as LevelEnum },
    coreTech: ['HTML', 'Tailwind CSS', 'JavaScript', 'Swiper'],
    tech: ['HTML', 'Tailwind CSS', 'JavaScript', 'Swiper'],
  },
];

export const timelineStore = async () => {
  const route = useRoute();
  const projectsResult = useState<ProjectData[]>('projects-result', () =>
    sortProjects(WORK_PROJECTS, 'most-recent')
  );

  const experinceWork = useState<Timeline[]>('timeline-work', () => [
    {
      title: 'DB-Klik | Curriculum Developer – Kontrak (onsite)',
      company: 'DB-Klik',
      role: 'Curriculum Developer',
      locationType: 'Kontrak · Onsite',
      description:
        'Mengembangkan dan menyusun materi pembelajaran PHP dengan pendekatan project-based, memimpin tim kecil, serta merancang modul dan rubrik evaluasi menggunakan Figma.',
      dateStart: new Date('2024-11-06'),
      dateEnd: new Date('2025-02-06'),
      tech: ['PHP', 'Figma', 'HackerRank', 'HTML', 'CSS', 'Project-Based Learning'],
      images: [
        {
          url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748939969/portofolio/curicculum-dev/6_xw7irq.png',
          alt: 'DB-Klik PHP curriculum developer showcase',
          id: 1,
        },
      ],
    },
    {
      title: 'DB-Klik | Curriculum Developer – Intern (Scratch) (hybrid)',
      company: 'DB-Klik',
      role: 'Curriculum Developer Intern',
      locationType: 'Intern · Hybrid',
      description:
        'Memimpin tim kecil dalam pengembangan materi Scratch, merancang modul kolaboratif berbasis proyek, dan menciptakan evaluasi interaktif serta rubrik penilaian terstruktur.',
      dateStart: new Date('2024-08-07'),
      dateEnd: new Date('2024-11-06'),
      tech: ['Scratch', 'Figma', 'Google Docs', 'Interactive Quiz', 'Project-Based Learning'],
      images: [
        {
          url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748939936/portofolio/curicculum-dev/5_qmbn6r.png',
          alt: 'DB-Klik Scratch curriculum module showcase',
          id: 1,
        },
      ],
    },
    {
      title: 'DB-Klik | Curriculum Developer – Intern (ScratchJr) (onsite)',
      company: 'DB-Klik',
      role: 'Curriculum Developer Intern',
      locationType: 'Intern · Onsite',
      description:
        'Mengembangkan modul pembelajaran ScratchJr secara mandiri, menyusun worksheet interaktif ramah anak, dan membangun struktur materi berjenjang dalam pendekatan project-based learning.',
      dateStart: new Date('2024-05-06'),
      dateEnd: new Date('2024-08-06'),
      tech: ['ScratchJr', 'Figma', 'Google Docs', 'Visual Worksheet', 'Project-Based Learning'],
      images: [
        {
          url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1748939959/portofolio/curicculum-dev/4_ggnjy3.png',
          alt: 'DB-Klik ScratchJr worksheet showcase',
          id: 1,
        },
      ],
    },
    {
      title: 'Rakamin PBI | Front-End Developer – Virtual Internship',
      company: 'Rakamin Academy',
      role: 'Front-End Developer Intern',
      locationType: 'Virtual Internship',
      description:
        'Mengembangkan antarmuka pengguna menggunakan Vue.js dan mengimplementasikan manipulasi data berbasis API dalam program magang berbasis proyek.',
      dateStart: new Date('2024-02-01'),
      dateEnd: new Date('2024-03-31'),
      tech: ['Vue.js', 'HTML', 'CSS', 'JavaScript', 'Fake Store API'],
    },
    {
      title: 'Rumah Juang Sahabat Prabowo | IT Staff – Kontrak (onsite)',
      company: 'Rumah Juang Sahabat Prabowo',
      role: 'IT Staff',
      locationType: 'Kontrak · Onsite',
      description:
        'Berperan dalam operasional IT organisasi, mulai dari pengelolaan data hingga mendukung kegiatan daring seperti presentasi dan Zoom meeting.',
      dateStart: new Date('2023-05-01'),
      dateEnd: new Date('2023-10-01'),
      tech: ['Microsoft Excel', 'Zoom', 'PowerPoint'],
    },
    {
      title: 'IT Support – Intern (onsite)',
      company: 'Lab Komputer',
      role: 'IT Support Intern',
      locationType: 'Intern · Onsite',
      description:
        'Menangani perawatan lab komputer, troubleshooting perangkat lunak dan perangkat keras, serta mengoptimalkan sumber daya untuk efisiensi laboratorium.',
      dateStart: new Date('2022-01-01'),
      dateEnd: new Date('2022-04-01'),
      tech: ['Windows OS', 'Microsoft Office', 'Troubleshooting', 'Hardware Diagnostics'],
    },
  ]);

  const experinceEducation = useState<Timeline[]>('timeline-education', () => [
    {
      title: 'Sarjana Sistem Informasi',
      company: 'Universitas Terbuka',
      locationType: 'Daring',
      description:
        'Mahasiswa Sistem Informasi di Universitas Terbuka. Mempelajari dasar-dasar bisnis, manajemen, serta sistem informasi sembari aktif mengikuti perkuliahan daring.',
      dateStart: new Date('2024-06-01'),
      dateEnd: new Date('2028-06-01'),
    },
    {
      title: 'SMK Kawung 1 Surabaya – Rekayasa Perangkat Lunak (RPL)',
      company: 'SMK Kawung 1 Surabaya',
      locationType: 'Lulus 2023',
      description:
        'Lulus dari jurusan RPL. Pernah menjadi Asisten Ketua Jurusan dan membantu proses mengajar serta berkontribusi membangun website landing page PPDB sekolah.',
      dateStart: new Date('2020-06-01'),
      dateEnd: new Date('2023-06-01'),
    },
  ]);

  const projects = useState<ProjectData[]>('work-projects', () =>
    sortProjects(WORK_PROJECTS, 'most-recent')
  );

  const totalStories = computed(() => experinceWork.value.length);
  const projectsResultComputed = computed(() => projectsResult.value);

  const latestProjectSlug = computed(() => {
    const sorted = sortProjects(projects.value, 'most-recent');
    return sorted[0]?.slug ?? '';
  });

  const addStory = (newStory: Timeline) => {
    experinceWork.value.push(newStory);
  };

  const fetchSortedWorks = async (data: ProjectData[], sort: string) => {
    const mode: WorkSortOption =
      sort === 'most-complex' || sort === 'oldest' ? sort : 'most-recent';
    projectsResult.value = sortProjects(data, mode);
    return projectsResult.value;
  };

  const loadContentByTitle = async (collection: string, titleString: string) => {
    try {
      return await queryContent(collection).where({ title: titleString }).findOne();
    } catch {
      return null;
    }
  };

  const fetchContent = async (slugString: string) => {
    const contentPath = String(route.name || 'work').split('-')[0];
    return loadContentByTitle(contentPath, slugString);
  };

  return {
    experinceWork,
    experinceEducation,
    projects,
    totalStories,
    projectsResultComputed,
    latestProjectSlug,
    addStory,
    fetchContent,
    loadContentByTitle,
    fetchSortedWorks,
  };
};
