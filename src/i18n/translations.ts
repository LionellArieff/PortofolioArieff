import type { Language } from '../context/LanguageContext'

export type ProjectData = {
  id: string
  title: string
  subtitle: string
  description: string
  problemPurpose: string
  role: string
  category: string
  techIds: string[]
  status: 'completed' | 'in-development'
  github?: string
  demo?: string
  image: string
  isMobileApp?: boolean
  accentBg: string
}

export type ExperienceData = {
  category: 'education' | 'experience'
  logo?: string
  period: string
  role: string
  org: string
  orgFull: string
  type: string
  description: string
  highlights: string[]
  tags: string[]
}

export type CertificateData = {
  id: string
  title: string
  event: string
  issuer: string
  year: string
  date?: string
  certificateNo?: string
  type: 'award' | 'participation' | 'achievement'
  description: string
  imagePath: string
}

export const translations = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      experience: 'Pengalaman',
      projects: 'Proyek',
      certificates: 'Sertifikat',
      contact: 'Kontak',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
    },
    hero: {
      status: 'Terbuka untuk Peluang & Kolaborasi',
      greeting: 'Halo, saya',
      roleHeadline: 'Full Stack Developer',
      roles: [
        'Full Stack Web Developer',
        'Flutter Mobile Developer',
        'UI/UX Designer',
        'IT & Network Enthusiast',
      ],
      description:
        'Mahasiswa Teknik Informatika yang membangun aplikasi web dan mobile modern dari frontend hingga backend.',
      ctaProjects: 'Lihat Proyek',
      ctaViewCv: 'Lihat CV',
      ctaDownloadCv: 'Unduh CV',
      followMe: 'Temukan saya',
      scroll: 'Gulir ke bawah',
      viewPhoto: 'Lihat Foto',
      clickPhotoTitle: 'Klik foto untuk melihat ukuran penuh',
      close: 'Tutup',
      cardFocusLabel: 'KEAHLIAN UTAMA',
      cardFocusValue: 'Full Stack & Flutter',
      cardStudyLabel: 'BERKULIAH DI',
      cardStudyValue: 'Polije',
      terminalTitle: 'workspace.ts',
      terminalLines: {
        role: 'Full Stack Developer',
        focus: ['Frontend', 'Backend', 'Database', 'Mobile'],
        status: 'Membangun solusi nyata',
      },
      skipIntro: 'Lewati',
      introBadgeTop: 'FS',
      introBadgeBottom: '2026',
      introHeading: 'PERKENALAN',
      introBlurb:
        'Mahasiswa Teknik Informatika — membangun aplikasi web & mobile modern dari frontend hingga backend.',
      locationLine: 'Nganjuk, Indonesia',
      campusLine: 'Politeknik Negeri Jember — TI',
      eyebrow: 'Full Stack Developer',
      currentFocusTitle: 'Fokus Saat Ini !!',
      currentFocusText:
        'Mengembangkan sistem web (React, PHP/Laravel) dan aplikasi mobile Flutter dengan arsitektur bersih dan basis data terstruktur.',
      principleTitle: 'Prinsip Kerja:',
      principleQuote:
        'Mimpi besar, bangun kode lebih besar — setiap sistem dimulai dari satu solusi nyata.',
      marqueeItems: [
        'Arief Dwi Firmansyah',
        'Full Stack Developer',
        'Teknik Informatika',
        'Frontend & Backend',
        'Flutter & Web',
        'Politeknik Negeri Jember',
      ],
    },
    stackFlow: {
      badge: 'Arsitektur Full Stack',
      title: 'Dari Antarmuka Hingga',
      titleHighlight: 'Infrastruktur',
      subtitle:
        'Membangun aplikasi secara menyeluruh—mulai dari antarmuka pengguna yang responsif, integrasi API, logika backend, hingga pengelolaan basis data dan deployment.',
      layers: [
        {
          step: '01',
          name: 'Frontend',
          desc: 'UI responsif & interaktif',
          techs: 'React, HTML5, CSS3, Flutter',
        },
        {
          step: '02',
          name: 'API Layer',
          desc: 'Komunikasi data & REST API',
          techs: 'JSON, HTTP/REST, Auth',
        },
        {
          step: '03',
          name: 'Backend',
          desc: 'Logika bisnis & keamanan',
          techs: 'PHP, Laravel, Python',
        },
        {
          step: '04',
          name: 'Database',
          desc: 'Penyimpanan & relasi data',
          techs: 'MySQL, PostgreSQL, Firebase',
        },
        {
          step: '05',
          name: 'Deployment',
          desc: 'Versi kontrol & rilis produksi',
          techs: 'Git, GitHub, Vercel, Docker',
        },
      ],
    },
    about: {
      label: '01. Tentang Saya',
      title: 'Mengenal Lebih',
      titleHighlight: 'Dekat',
      subtitle:
        'Mahasiswa Teknik Informatika yang terus belajar dan membangun aplikasi nyata dari sisi antarmuka hingga sistem backend.',
      bio: [
        'Saya Arief Dwi Firmansyah, mahasiswa Teknologi Informasi di Politeknik Negeri Jember (Kampus 3 Nganjuk) dan lulusan Teknik Komputer dan Jaringan dari SMK Negeri 1 Kasongan.',
        'Ketertarikan saya pada software development berangkat dari kebiasaan memecahkan masalah teknis secara langsung—mulai dari merancang antarmuka UI/UX yang nyaman digunakan, membangun aplikasi mobile dengan Flutter, hingga mengembangkan sistem web berbasis PHP, Laravel, dan database relasional.',
        'Melalui pengalaman Praktik Kerja Lapangan sebagai Teknisi Komputer di PT Logos Mandiri Teknologi serta pengerjaan berbagai proyek aplikasi nyata seperti TIF Hub, SENTRA, Pudingku Smart System, K Sixteen Cafe, dan SCAMGUARD, saya terbiasa menangani alur pengembangan aplikasi secara utuh.',
        'Di luar aktivitas coding, saya aktif di divisi PSDM Akademik Informatics Community untuk mendukung workshop teknologi mahasiswa, serta menjaga keseimbangan lewat kegiatan mendaki gunung dan bermain sepak bola.',
      ],
      quickInfoTitle: 'Informasi Singkat',
      quickInfo: [
        { label: 'Nama', value: 'Arief Dwi Firmansyah' },
        { label: 'Fokus', value: 'Full Stack Developer' },
        { label: 'Kampus', value: 'Politeknik Negeri Jember' },
        { label: 'Email', value: 'dputara336@gmail.com' },
        { label: 'Lokasi', value: 'Nganjuk / Wonosobo, Indonesia' },
      ],
      interestsLabel: 'Minat',
      interests: ['Mendaki Gunung', 'Sepak Bola', 'Open Source', 'Desain Digital'],
      spotlightGreeting: 'Halo, saya',
      spotlightHint: 'Arahkan kursor / ketuk foto untuk melihat sisi lain',
      viewProjects: 'Lihat Proyek',
      skillsTitle: 'Keahlian & Bidang Kerja',
      skillsSubtitle: 'Fondasi teknis yang saya terapkan dalam pengembangan aplikasi',
      skills: [
        {
          title: 'Frontend & UI/UX',
          description:
            'Merancang antarmuka web yang bersih dan responsif serta alur pengguna yang jelas sebelum masuk ke tahap implementasi kode.',
        },
        {
          title: 'Mobile Development',
          description:
            'Mengembangkan aplikasi mobile lintas platform menggunakan Flutter dan Dart dengan integrasi database real-time.',
        },
        {
          title: 'Backend Development',
          description:
            'Membangun logika server, pengelolaan sesi, validasi data, dan integrasi sistem menggunakan PHP, Laravel, serta Python.',
        },
        {
          title: 'Manajemen Database',
          description:
            'Merancang skema tabel, relasi data, serta kueri terstruktur menggunakan MySQL, PostgreSQL, dan Firebase.',
        },
        {
          title: 'Software Engineering',
          description:
            'Menulis kode yang terstruktur, mudah dipelihara, serta mengelola kolaborasi versi menggunakan Git dan GitHub.',
        },
        {
          title: 'Jaringan & Sistem IT',
          description:
            'Pemahaman praktis perangkat keras, instalasi OS, troubleshooting laptop, keamanan jaringan, dan dynamic routing.',
        },
      ],
      techTitle: 'Teknologi & Alat Kerja',
      techSubtitle: 'Bahasa pemrograman, framework, database, dan alat yang saya gunakan di proyek nyata',
      techCategories: {
        frontend: 'Frontend & Mobile',
        backend: 'Backend',
        database: 'Database',
        tools: 'Tools & Workflow',
      },
    },
    experience: {
      label: '02. Pengalaman & Pendidikan',
      title: 'Perjalanan',
      titleHighlight: 'Saya',
      subtitle:
        'Riwayat pendidikan, pengalaman praktik lapangan, dan keterlibatan organisasi yang membentuk kemampuan teknis saya.',
      educationTitle: 'Pendidikan',
      experienceTitle: 'Pengalaman',
      moreComing: 'Terus belajar dan mengembangkan karya berikutnya...',
      items: [
        {
          category: 'education',
          logo: '/logo-polije.png',
          period: '2025 — Sekarang',
          role: 'Mahasiswa Teknologi Informasi (PSDKU Nganjuk)',
          org: 'Politeknik Negeri Jember',
          orgFull: 'Kampus 3 Nganjuk',
          type: 'Pendidikan Tinggi',
          description:
            'Menempuh studi di jurusan Teknologi Informasi dengan fokus pada pengembangan perangkat lunak, perancangan antarmuka (UI/UX), dan manajemen sistem.',
          highlights: [
            'Fokus Studi: Pengembangan TI, Desain Antarmuka (UI/UX), dan Manajemen Sistem',
            'Mengerjakan proyek aplikasi web dan mobile berbasis studi kasus nyata',
          ],
          tags: ['Teknologi Informasi', 'Full Stack', 'UI/UX Design', 'Manajemen Sistem'],
        },
        {
          category: 'experience',
          period: '2025 — Sekarang',
          role: 'Staff — PSDM Akademik',
          org: 'Informatics Community',
          orgFull: 'Politeknik Negeri Jember',
          type: 'Organisasi Mahasiswa',
          description:
            'Berperan dalam divisi Pengembangan Sumber Daya Manusia Akademik untuk mendukung peningkatan kemampuan teknis mahasiswa informatika.',
          highlights: [
            'Mengadakan workshop teknologi dan sesi berbagi keterampilan pemrograman',
            'Membantu penyusunan program edukatif dan kegiatan komunitas mahasiswa',
          ],
          tags: ['Kepemimpinan', 'Workshop Teknologi', 'Manajemen Acara', 'Komunitas'],
        },
        {
          category: 'experience',
          period: 'Sep 2024 — Des 2024',
          role: 'Teknisi Komputer (Magang / PKL)',
          org: 'PT Logos Mandiri Teknologi (Logos Computer)',
          orgFull: 'Palangka Raya, Kalimantan Tengah',
          type: 'Magang / PKL',
          description:
            'Melaksanakan Praktik Kerja Lapangan dengan predikat Kompeten dalam layanan technical support, diagnosis kerusakan perangkat keras, dan optimasi sistem operasi.',
          highlights: [
            'Mendiagnosis kerusakan perangkat dan melakukan servis perbaikan laptop (hardware)',
            'Melakukan instalasi ulang sistem operasi Windows serta software pendukung secara optimal',
            'Memberikan layanan technical support langsung kepada pelanggan dengan penilaian Kompeten',
          ],
          tags: ['Hardware Troubleshooting', 'Servis Laptop', 'Windows OS', 'Predikat Kompeten'],
        },
        {
          category: 'education',
          logo: '/logo-smkn1-kasongan.jpg',
          period: '2022 — 2025',
          role: 'Teknik Komputer dan Jaringan (TKJ)',
          org: 'SMK Negeri 1 Kasongan',
          orgFull: 'Kabupaten Katingan, Kalimantan Tengah',
          type: 'Pendidikan Vokasi',
          description:
            'Mempelajari perakitan perangkat keras, instalasi perangkat lunak, pemeliharaan sistem komputer, keamanan jaringan, dan konfigurasi dynamic routing.',
          highlights: [
            'Lulus sertifikasi kompetensi kejuruan Rancang Bangun Keamanan Jaringan & Dynamic Routing (Kompeten)',
            'Meraih predikat Siswa Berprestasi Angkatan-21 dan Juara 1 LKS IT Network Systems Administration',
          ],
          tags: ['Keamanan Jaringan', 'Dynamic Routing', 'Perakitan Hardware', 'Siswa Berprestasi'],
        },
      ] as ExperienceData[],
    },
    folders: {
      projectsLabel: 'Proyek',
      projectsSub: 'Web & Mobile Apps',
      certificatesLabel: 'Sertifikat',
      certificatesSub: 'Kompetensi & Prestasi',
      stackLabel: 'Teknologi',
      stackSub: 'Frontend hingga Backend',
      openHint: 'Klik untuk membuka',
    },
    kineticBanner: ['PORTOFOLIO', 'FULL STACK', 'ARIEFF'],
    projects: {
      label: '03. Proyek',
      title: 'Karya &',
      titleHighlight: 'Proyek',
      subtitle:
        'Aplikasi web dan mobile yang saya bangun dari perancangan antarmuka, logika backend, hingga integrasi basis data.',
      statusCompleted: 'Selesai',
      statusInDev: 'Dalam Pengembangan',
      problemLabel: 'Tujuan & Masalah:',
      roleLabel: 'Peran:',
      readMore: 'Lihat detail',
      showLess: 'Sembunyikan',
      viewFullPhoto: 'Lihat Foto Penuh',
      privateRepo: 'Repositori Privat',
      github: 'GitHub',
      liveDemo: 'Demo Langsung',
      moreOnGithub: 'Proyek lainnya tersedia di',
      items: [
        {
          id: 'tif-hub',
          title: 'TIF Hub',
          subtitle: 'Platform Karya & Klaim Proyek Mahasiswa Teknik Informatika',
          description:
            'Platform web Jurusan Teknologi Informasi Politeknik Negeri Jember (PSDKU Nganjuk) untuk menjelajahi karya mahasiswa, menyaring proyek berdasarkan kategori, semester, atau teknologi, serta mengklaim proyek semester secara real-time dengan tiket digital.',
          problemPurpose:
            'Memusatkan katalog karya mahasiswa TIF dan mendigitalisasi proses klaim proyek semester (Project War Real-time) yang terintegrasi dengan akun kampus.',
          role: 'Full Stack Web Developer (Perancangan antarmuka, fitur jelajah & klaim real-time, serta integrasi sistem)',
          category: 'Aplikasi Web',
          techIds: ['react', 'typescript', 'tailwindcss', 'laravel', 'mysql'],
          status: 'completed',
          image: '/project-tifhub.jpg',
          isMobileApp: false,
          accentBg: 'from-[#072B3A] via-[#0B3C4E] to-[#0A2230]',
        },
        {
          id: 'sentra',
          title: 'SENTRA',
          subtitle: 'Sistem Entitas Pelaporan dan Tanggap Respons Aksi',
          description:
            'Platform layanan publik digital untuk pelaporan dan respons cepat di bidang sosial, pemberdayaan perempuan, dan perlindungan anak (DPPPA Nganjuk).',
          problemPurpose:
            'Mempermudah masyarakat menyampaikan laporan pengaduan secara aman dan terstruktur agar tim DPPPA Nganjuk dapat menindaklanjuti lebih cepat.',
          role: 'Mobile & UI/UX Developer (Flutter, desain antarmuka, dan integrasi database)',
          demo: 'https://sentra.pbltifnganjuk.com/',
          category: 'Aplikasi Mobile',
          techIds: ['flutter', 'dart', 'figma', 'firebase'],
          status: 'completed',
          image: '/project-sentra.png',
          isMobileApp: true,
          accentBg: 'from-[#3B856E] via-[#4D8386] to-[#4A6B88]',
        },
        {
          id: 'pudingku',
          title: 'Pudingku Smart System',
          subtitle: 'Aplikasi Mobile Pemesanan & Manajemen Produk',
          description:
            'Aplikasi mobile berbasis Flutter untuk katalog produk, pemesanan, dan pengelolaan data transaksi secara terintegrasi.',
          problemPurpose:
            'Mendigitalisasi proses pencatatan pesanan dan manajemen produk kuliner agar lebih rapi, cepat, dan mudah dipantau.',
          role: 'Full Stack Mobile Developer (Flutter UI/UX hingga integrasi database)',
          category: 'Aplikasi Mobile',
          techIds: ['flutter', 'dart', 'figma', 'firebase'],
          status: 'completed',
          image: '/project-pudingku.jpg',
          isMobileApp: true,
          accentBg: 'from-[#E5B887] via-[#D9A26C] to-[#C88B54]',
        },
        {
          id: 'k16-cafe',
          title: 'K Sixteen Cafe',
          subtitle: 'Website Pemesanan Menu Kafe Digital',
          description:
            'Aplikasi web pemesanan kafe lengkap dengan katalog menu, keranjang belanja, dan integrasi database pesanan secara real-time.',
          problemPurpose:
            'Mengurangi antrean pemesanan manual di kafe dan membantu pengelola memantau pesanan masuk secara terpusat.',
          role: 'Full Stack Web Developer (Frontend UI, Backend PHP, dan Database MySQL)',
          category: 'Aplikasi Web',
          techIds: ['php', 'mysql', 'html5', 'css3', 'javascript'],
          status: 'completed',
          image: '/project-k16.jpg',
          isMobileApp: false,
          accentBg: 'from-[#2A241E] to-[#1A1612]',
        },
        {
          id: 'scamguard',
          title: 'SCAMGUARD',
          subtitle: 'Sistem Deteksi Risiko Tautan Phishing',
          description:
            'Aplikasi web keamanan siber untuk memeriksa URL mencurigakan dan memberikan indikator tingkat risiko phishing secara instan.',
          problemPurpose:
            'Membantu pengguna awam mengenali tautan berbahaya sebelum diklik melalui analisis heuristik dan indikator risiko yang jelas.',
          role: 'Full Stack Web Developer (Antarmuka web, logika deteksi backend, & integrasi)',
          demo: 'https://scamguard-akpol.vercel.app/#/',
          category: 'Keamanan Web',
          techIds: ['python', 'php', 'javascript', 'html5', 'css3'],
          status: 'completed',
          image: '/project-scamguard.jpg',
          isMobileApp: false,
          accentBg: 'from-[#0F3152] to-[#0A2239]',
        },
      ] as ProjectData[],
    },
    certificates: {
      label: '04. Sertifikat & Penghargaan',
      title: 'Pencapaian &',
      titleHighlight: 'Sertifikasi',
      subtitle:
        'Sertifikat kompetensi dan penghargaan resmi yang mencerminkan dedikasi serta penguasaan teknis di bidang IT.',
      stats: [
        { label: 'Juara 1 Tingkat Kabupaten', value: '1st' },
        { label: 'Peserta LKS Provinsi', value: 'Prov' },
        { label: 'Siswa Berprestasi', value: '2025' },
      ],
      viewFull: 'Lihat Sertifikat Lengkap',
      detail: 'Detail',
      verified: 'Terverifikasi • Dokumen Asli',
      openOriginal: 'Buka Resolusi Penuh',
      close: 'Tutup',
      typeLabels: {
        award: 'Juara 1 / Penghargaan',
        participation: 'Tingkat Provinsi',
        achievement: 'Siswa Berprestasi',
      },
      items: [
        {
          id: 'it-network-first',
          title: 'Juara 1 LKS IT Network Systems Administration',
          event: 'Lomba Kompetensi Siswa Tingkat Kabupaten Katingan 2024',
          issuer: 'SMK Negeri 1 Kasongan — Pemprov Kalimantan Tengah',
          year: '2024',
          date: '7 — 8 Maret 2024',
          certificateNo: '421.2/867/502/SMKN-1/KSN/III/2024',
          type: 'award',
          description:
            'Meraih Juara 1 pada Lomba Kompetensi Siswa (LKS) bidang IT Network Systems Administration, membuktikan penguasaan teknis administrasi jaringan komputer, konfigurasi perangkat, dan troubleshooting sistem IT.',
          imagePath: '/cert-lks-juara1.jpg',
        },
        {
          id: 'it-network-provincial',
          title: 'Peserta LKS IT Network Systems Administration',
          event: 'LKS SMK Tingkat Provinsi Kalimantan Tengah 2024',
          issuer: 'Dinas Pendidikan Pemerintah Provinsi Kalimantan Tengah',
          year: '2024',
          date: 'Palangka Raya, 22 — 25 April 2024',
          certificateNo: '421.7/852/PSMK.03/IV/2024',
          type: 'participation',
          description:
            'Terpilih mewakili Kabupaten Katingan dan SMKN 1 Kasongan sebagai Peserta Lomba Kompetensi Siswa (LKS) SMK Tingkat Provinsi Kalimantan Tengah Tahun 2024 untuk bidang keahlian IT Network Systems Administration.',
          imagePath: '/cert-lks-provinsi.jpg',
        },
        {
          id: 'outstanding-student',
          title: 'Siswa Berprestasi Angkatan-21',
          event: 'Tahun Pelajaran 2024/2025',
          issuer: 'SMK Negeri 1 Kasongan',
          year: '2025',
          certificateNo: '421.4/1750/420/SMKN-1/KSN/V/2025',
          type: 'achievement',
          description:
            'Dianugerahi penghargaan resmi sebagai Siswa Berprestasi Angkatan-21 Tahun Pelajaran 2024/2025 oleh SMK Negeri 1 Kasongan atas pencapaian akademik dan kontribusi positif bagi sekolah.',
          imagePath: '/cert-siswa-berprestasi.jpg',
        },
      ] as CertificateData[],
    },
    contact: {
      label: '05. Kontak',
      titleStart: 'Punya ide atau proyek?',
      titleHighlight: 'Mari berkolaborasi',
      titleEnd: 'membangun solusi nyata.',
      subtitle:
        'Terbuka untuk diskusi proyek web/mobile, kolaborasi pengembangan aplikasi, maupun peluang magang.',
      bestWay: 'Cara tercepat menghubungi saya',
      copy: 'Salin',
      copied: 'Tersalin!',
      sendEmail: 'Kirim Email Sekarang',
      orConnect: 'atau terhubung melalui',
    },
    footer: {
      tagline:
        'Mahasiswa Teknik Informatika yang membangun aplikasi web dan mobile modern dari frontend hingga backend.',
      navigate: 'Navigasi',
      connect: 'Terhubung',
      rights: 'Hak cipta dilindungi.',
      builtWith: 'Dibangun dengan',
      using: 'menggunakan React & Vite',
    },
  },

  en: {
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      certificates: 'Certificates',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      status: 'Available for Opportunities',
      greeting: "Hello, I'm",
      roleHeadline: 'Full Stack Developer',
      roles: [
        'Full Stack Web Developer',
        'Flutter Mobile Developer',
        'UI/UX Designer',
        'IT & Network Enthusiast',
      ],
      description:
        'An Informatics Engineering student building modern web and mobile applications from frontend to backend.',
      ctaProjects: 'Explore My Work',
      ctaViewCv: 'View CV',
      ctaDownloadCv: 'Download CV',
      followMe: 'Follow me',
      scroll: 'Scroll down',
      viewPhoto: 'View Photo',
      clickPhotoTitle: 'Click photo to view full size',
      close: 'Close',
      cardFocusLabel: 'CORE FOCUS',
      cardFocusValue: 'Full Stack & Flutter',
      cardStudyLabel: 'STUDYING AT',
      cardStudyValue: 'Polije',
      terminalTitle: 'workspace.ts',
      terminalLines: {
        role: 'Full Stack Developer',
        focus: ['Frontend', 'Backend', 'Database', 'Mobile'],
        status: 'Building real-world apps',
      },
      skipIntro: 'Skip',
      introBadgeTop: 'FS',
      introBadgeBottom: '2026',
      introHeading: 'INTRODUCTION',
      introBlurb:
        'Informatics Engineering student — building modern web & mobile apps from frontend to backend.',
      locationLine: 'Nganjuk, Indonesia',
      campusLine: 'Politeknik Negeri Jember — IT',
      eyebrow: 'Full Stack Developer',
      currentFocusTitle: 'Current Focus !!',
      currentFocusText:
        'Building full-stack web systems (React, PHP/Laravel) and Flutter mobile applications with clean architecture and relational databases.',
      principleTitle: 'The Principle Is:',
      principleQuote:
        'Dream big, code bigger — every great system starts with solving a real problem.',
      marqueeItems: [
        'Arief Dwi Firmansyah',
        'Full Stack Developer',
        'Informatics Engineering',
        'Frontend & Backend',
        'Flutter & Web',
        'Politeknik Negeri Jember',
      ],
    },
    stackFlow: {
      badge: 'Full Stack Architecture',
      title: 'From Interface to',
      titleHighlight: 'Infrastructure',
      subtitle:
        'Developing end-to-end applications—from responsive user interfaces and API integration to backend logic, database design, and deployment.',
      layers: [
        {
          step: '01',
          name: 'Frontend',
          desc: 'Responsive & interactive UI',
          techs: 'React, HTML5, CSS3, Flutter',
        },
        {
          step: '02',
          name: 'API Layer',
          desc: 'Data flow & REST integration',
          techs: 'JSON, HTTP/REST, Auth',
        },
        {
          step: '03',
          name: 'Backend',
          desc: 'Business logic & validation',
          techs: 'PHP, Laravel, Python',
        },
        {
          step: '04',
          name: 'Database',
          desc: 'Structured storage & queries',
          techs: 'MySQL, PostgreSQL, Firebase',
        },
        {
          step: '05',
          name: 'Deployment',
          desc: 'Version control & production',
          techs: 'Git, GitHub, Vercel, Docker',
        },
      ],
    },
    about: {
      label: '01. About Me',
      title: 'Getting to Know',
      titleHighlight: 'My Work',
      subtitle:
        'An Informatics Engineering student focused on learning and building practical software from user interface to backend systems.',
      bio: [
        "I'm Arief Dwi Firmansyah, an Information Technology student at Politeknik Negeri Jember (Campus 3 Nganjuk) and a Computer & Network Engineering graduate from SMK Negeri 1 Kasongan.",
        'My interest in software development grew out of solving practical technical problems—from designing intuitive UI/UX layouts and building Flutter mobile apps to developing full-stack web systems with PHP, Laravel, and relational databases.',
        'Through my hands-on internship as a Computer Technician at PT Logos Mandiri Teknologi and real project work such as TIF Hub, SENTRA, Pudingku Smart System, K Sixteen Cafe, and SCAMGUARD, I have grown comfortable handling the full application lifecycle.',
        'Outside of writing code, I contribute to the Academic Human Resource Development division at the Informatics Community to support student tech workshops, and recharge through mountain hiking and football.',
      ],
      quickInfoTitle: 'Quick Info',
      quickInfo: [
        { label: 'Name', value: 'Arief Dwi Firmansyah' },
        { label: 'Role', value: 'Full Stack Developer' },
        { label: 'University', value: 'Politeknik Negeri Jember' },
        { label: 'Email', value: 'dputara336@gmail.com' },
        { label: 'Location', value: 'Nganjuk / Wonosobo, Indonesia' },
      ],
      interestsLabel: 'Interests',
      interests: ['Mountain Hiking', 'Football', 'Open Source', 'Digital Design'],
      spotlightGreeting: "Hi, I'm",
      spotlightHint: 'Hover or tap photo to reveal alternate look',
      viewProjects: 'View Projects',
      skillsTitle: 'Skills & Capabilities',
      skillsSubtitle: 'Technical foundations I apply across web, mobile, and system projects',
      skills: [
        {
          title: 'Frontend & UI/UX',
          description:
            'Designing clean, responsive web interfaces and clear user flows before moving into structured frontend implementation.',
        },
        {
          title: 'Mobile Development',
          description:
            'Building cross-platform mobile applications with Flutter and Dart backed by real-time database integration.',
        },
        {
          title: 'Backend Development',
          description:
            'Implementing server-side logic, session handling, input validation, and system workflows with PHP, Laravel, and Python.',
        },
        {
          title: 'Database Management',
          description:
            'Structuring tables, entity relationships, and reliable queries across MySQL, PostgreSQL, and Firebase.',
        },
        {
          title: 'Software Engineering',
          description:
            'Writing maintainable, modular code and managing collaborative workflows using Git and GitHub.',
        },
        {
          title: 'Network & IT Systems',
          description:
            'Practical foundation in hardware troubleshooting, laptop servicing, OS installation, network security, and dynamic routing.',
        },
      ],
      techTitle: 'Technologies & Tools',
      techSubtitle: 'Languages, frameworks, databases, and tools I actively use in my projects',
      techCategories: {
        frontend: 'Frontend & Mobile',
        backend: 'Backend',
        database: 'Database',
        tools: 'Tools & Workflow',
      },
    },
    experience: {
      label: '02. Experience & Education',
      title: 'My',
      titleHighlight: 'Journey',
      subtitle:
        'Academic background, hands-on technical internship, and campus involvement that shaped my engineering mindset.',
      educationTitle: 'Education',
      experienceTitle: 'Experience',
      moreComing: 'Continuously learning and building what comes next...',
      items: [
        {
          category: 'education',
          logo: '/logo-polije.png',
          period: '2025 — Present',
          role: 'Information Technology Student (PSDKU Nganjuk)',
          org: 'Politeknik Negeri Jember',
          orgFull: 'Campus 3 Nganjuk',
          type: 'Higher Education',
          description:
            'Studying Information Technology with a focus on software engineering, user interface design (UI/UX), and system management.',
          highlights: [
            'Study Focus: IT Development, Interface Design (UI/UX), and System Management',
            'Developing web and mobile applications grounded in real-world use cases',
          ],
          tags: ['Information Technology', 'Full Stack', 'UI/UX Design', 'System Management'],
        },
        {
          category: 'experience',
          period: '2025 — Present',
          role: 'Staff — Academic HRD (PSDM Akademik)',
          org: 'Informatics Community',
          orgFull: 'Politeknik Negeri Jember',
          type: 'Student Organization',
          description:
            'Active member of the Academic Human Resource Development division, supporting technical growth and peer learning among informatics students.',
          highlights: [
            'Organizing technical workshops and practical coding skill-building sessions',
            'Supporting educational programs and collaborative student community events',
          ],
          tags: ['Leadership', 'Tech Workshops', 'Event Management', 'Community'],
        },
        {
          category: 'experience',
          period: 'Sep 2024 — Dec 2024',
          role: 'Computer Technician (Internship / PKL)',
          org: 'PT Logos Mandiri Teknologi (Logos Computer)',
          orgFull: 'Palangka Raya, Central Kalimantan',
          type: 'Internship',
          description:
            'Completed industrial internship with a Competent rating, handling customer technical support, hardware diagnostics, and operating system optimization.',
          highlights: [
            'Diagnosed hardware issues and performed laptop hardware repairs',
            'Performed clean Windows OS installations and essential software setups',
            'Delivered direct technical support to customers; rated Competent in final evaluation',
          ],
          tags: ['Hardware Troubleshooting', 'Laptop Repair', 'Windows OS', 'Competent Rated'],
        },
        {
          category: 'education',
          logo: '/logo-smkn1-kasongan.jpg',
          period: '2022 — 2025',
          role: 'Computer & Network Engineering (TKJ)',
          org: 'SMK Negeri 1 Kasongan',
          orgFull: 'Katingan Regency, Central Kalimantan',
          type: 'Vocational High School',
          description:
            'Trained in computer fundamentals, hardware assembly, software installation, system maintenance, network security, and dynamic routing configuration.',
          highlights: [
            'Certified Competent in Network Security Design & Dynamic Routing Configuration',
            'Awarded Outstanding Student of Class 21 and 1st Place in LKS IT Network Systems Administration',
          ],
          tags: ['Network Security', 'Dynamic Routing', 'Hardware Assembly', 'Outstanding Student'],
        },
      ] as ExperienceData[],
    },
    folders: {
      projectsLabel: 'Projects',
      projectsSub: 'Web & Mobile Apps',
      certificatesLabel: 'Certificates',
      certificatesSub: 'Competency & Awards',
      stackLabel: 'Tech Stack',
      stackSub: 'Frontend to Backend',
      openHint: 'Click to explore',
    },
    kineticBanner: ['PORTFOLIO', 'FULL STACK', 'ARIEFF'],
    projects: {
      label: '03. Projects',
      title: 'Featured',
      titleHighlight: 'Work',
      subtitle:
        'Web and mobile applications I designed and built end-to-end—covering UI, backend logic, and database integration.',
      statusCompleted: 'Completed',
      statusInDev: 'In Development',
      problemLabel: 'Problem & Purpose:',
      roleLabel: 'Role:',
      readMore: 'View details',
      showLess: 'Show less',
      viewFullPhoto: 'View Full Preview',
      privateRepo: 'Private Repository',
      github: 'GitHub',
      liveDemo: 'Live Demo',
      moreOnGithub: 'More projects available on',
      items: [
        {
          id: 'tif-hub',
          title: 'TIF Hub',
          subtitle: 'Informatics Engineering Student Showcase & Project Claim Platform',
          description:
            'A web platform for Information Technology students at Politeknik Negeri Jember (PSDKU Nganjuk) to explore student projects by category, semester, or tech stack and claim semester projects in real time with digital claim tickets.',
          problemPurpose:
            'Centralizes student portfolio showcases and digitizes semester project allocation (Real-time Project War) integrated with official campus accounts.',
          role: 'Full Stack Web Developer (UI/UX design, project discovery & real-time claim flow, & backend integration)',
          category: 'Web Application',
          techIds: ['react', 'typescript', 'tailwindcss', 'laravel', 'mysql'],
          status: 'completed',
          image: '/project-tifhub.jpg',
          isMobileApp: false,
          accentBg: 'from-[#072B3A] via-[#0B3C4E] to-[#0A2230]',
        },
        {
          id: 'sentra',
          title: 'SENTRA',
          subtitle: 'Public Reporting & Rapid Response System',
          description:
            "Digital public service platform for social welfare, women's empowerment, and child protection reporting (DPPPA Nganjuk).",
          problemPurpose:
            'Provides the public with an accessible, structured reporting channel so DPPPA Nganjuk officers can respond to cases quickly.',
          role: 'Mobile & UI/UX Developer (Flutter app development, UI design, & database integration)',
          demo: 'https://sentra.pbltifnganjuk.com/',
          category: 'Mobile Application',
          techIds: ['flutter', 'dart', 'figma', 'firebase'],
          status: 'completed',
          image: '/project-sentra.png',
          isMobileApp: true,
          accentBg: 'from-[#3B856E] via-[#4D8386] to-[#4A6B88]',
        },
        {
          id: 'pudingku',
          title: 'Pudingku Smart System',
          subtitle: 'Mobile Ordering & Product Management App',
          description:
            'A Flutter-based mobile application for browsing products, placing orders, and managing integrated transaction records.',
          problemPurpose:
            'Digitizes manual order tracking and product catalog management so daily sales and customer orders stay organized.',
          role: 'Full Stack Mobile Developer (Flutter UI/UX through database integration)',
          category: 'Mobile Application',
          techIds: ['flutter', 'dart', 'figma', 'firebase'],
          status: 'completed',
          image: '/project-pudingku.jpg',
          isMobileApp: true,
          accentBg: 'from-[#E5B887] via-[#D9A26C] to-[#C88B54]',
        },
        {
          id: 'k16-cafe',
          title: 'K Sixteen Cafe',
          subtitle: 'Digital Cafe Ordering Web Application',
          description:
            'A web-based cafe ordering platform featuring a digital menu catalog, shopping cart, and real-time order database integration.',
          problemPurpose:
            'Streamlines table and counter ordering while giving cafe staff a centralized view of incoming orders.',
          role: 'Full Stack Web Developer (Frontend UI, PHP Backend, & MySQL Database)',
          category: 'Web Application',
          techIds: ['php', 'mysql', 'html5', 'css3', 'javascript'],
          status: 'completed',
          image: '/project-k16.jpg',
          isMobileApp: false,
          accentBg: 'from-[#2A241E] to-[#1A1612]',
        },
        {
          id: 'scamguard',
          title: 'SCAMGUARD',
          subtitle: 'Phishing URL Risk Detection System',
          description:
            'A web security application that inspects suspicious URLs and displays instant phishing risk indicators to keep users safe online.',
          problemPurpose:
            'Helps everyday users evaluate unfamiliar links before clicking by surfacing clear heuristic risk signals.',
          role: 'Full Stack Web Developer (Web interface, backend detection logic, & integration)',
          demo: 'https://scamguard-akpol.vercel.app/#/',
          category: 'Web Security',
          techIds: ['python', 'php', 'javascript', 'html5', 'css3'],
          status: 'completed',
          image: '/project-scamguard.jpg',
          isMobileApp: false,
          accentBg: 'from-[#0F3152] to-[#0A2239]',
        },
      ] as ProjectData[],
    },
    certificates: {
      label: '04. Certificates & Achievements',
      title: 'Recognized',
      titleHighlight: 'Excellence',
      subtitle:
        'Official competency certifications and awards reflecting hands-on technical skill and academic dedication.',
      stats: [
        { label: 'Regency 1st Place', value: '1st' },
        { label: 'Provincial Finalist', value: 'Prov' },
        { label: 'Outstanding Student', value: '2025' },
      ],
      viewFull: 'View Full Certificate',
      detail: 'Details',
      verified: 'Verified • Original Document',
      openOriginal: 'Open Full Resolution',
      close: 'Close',
      typeLabels: {
        award: '1st Place / Award',
        participation: 'Provincial Level',
        achievement: 'Outstanding Student',
      },
      items: [
        {
          id: 'it-network-first',
          title: '1st Place — LKS IT Network Systems Administration',
          event: 'Katingan Regency Student Competency Competition 2024',
          issuer: 'SMK Negeri 1 Kasongan — Central Kalimantan',
          year: '2024',
          date: 'March 7 — 8, 2024',
          certificateNo: '421.2/867/502/SMKN-1/KSN/III/2024',
          type: 'award',
          description:
            'Won 1st Place in the Student Competency Competition (LKS) for IT Network Systems Administration, demonstrating practical mastery in network administration, device configuration, and IT troubleshooting.',
          imagePath: '/cert-lks-juara1.jpg',
        },
        {
          id: 'it-network-provincial',
          title: 'Participant — LKS IT Network Systems Administration',
          event: 'Central Kalimantan Provincial LKS 2024',
          issuer: 'Department of Education, Central Kalimantan Province',
          year: '2024',
          date: 'Palangka Raya, April 22 — 25, 2024',
          certificateNo: '421.7/852/PSMK.03/IV/2024',
          type: 'participation',
          description:
            'Selected to represent Katingan Regency and SMKN 1 Kasongan at the 2024 Central Kalimantan Provincial Student Competency Competition (LKS) in IT Network Systems Administration.',
          imagePath: '/cert-lks-provinsi.jpg',
        },
        {
          id: 'outstanding-student',
          title: 'Outstanding Student — Class of 21',
          event: 'Academic Year 2024/2025',
          issuer: 'SMK Negeri 1 Kasongan',
          year: '2025',
          certificateNo: '421.4/1750/420/SMKN-1/KSN/V/2025',
          type: 'achievement',
          description:
            'Awarded official recognition as Outstanding Student of Class 21 (2024/2025) by SMK Negeri 1 Kasongan for strong academic achievement and positive contributions to the school.',
          imagePath: '/cert-siswa-berprestasi.jpg',
        },
      ] as CertificateData[],
    },
    contact: {
      label: '05. Contact',
      titleStart: 'Have a project in mind?',
      titleHighlight: "Let's collaborate",
      titleEnd: 'and build it.',
      subtitle:
        'Open to discussing web or mobile development projects, collaboration, and internship opportunities.',
      bestWay: 'Best way to reach me',
      copy: 'Copy',
      copied: 'Copied!',
      sendEmail: 'Send an Email',
      orConnect: 'or connect via',
    },
    footer: {
      tagline:
        'Informatics Engineering student building modern web and mobile applications from frontend to backend.',
      navigate: 'Navigate',
      connect: 'Connect',
      rights: 'All rights reserved.',
      builtWith: 'Built with',
      using: 'using React & Vite',
    },
  },
} as const

export function getTranslations(lang: Language) {
  return translations[lang]
}
