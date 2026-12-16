// Riwayat pengalaman & pengelompokan skill. Urutan terbaru di paling atas.

export const experiences = [
  {
    id: 'front-end-developer-intern-gtech',
    role: { id: 'Front-End Developer Intern (Praktik Kerja Lapangan)', en: 'Front-End Developer Intern' },
    organization: { id: 'PT. Gtech Digital Asia — Customer Experience Solution Division', en: 'PT. Gtech Digital Asia — Customer Experience Solution Division' },
    period: { id: 'Maret 2026 – Desember 2026', en: 'March 2026 – December 2026' },
    type: { id: 'Magang', en: 'Internship' },
    summary:
      { id: 'Mengembangkan dan memelihara fitur front-end pada platform e-commerce enterprise serta dashboard admin internal berbasis Vue/Nuxt, menangani perbaikan bug antarmuka, menulis unit test, serta menyusun dokumentasi perubahan sistem.', en: 'Develop and maintain front-end features for an enterprise e-commerce platform and internal Vue/Nuxt admin dashboard, address UI defects, write unit tests, and document system changes.' },
    achievements: { id: ['Menangani perbaikan bug front-end dan peningkatan UX pada alur transaksi serta modul return/refund berbasis Vue/Nuxt.', 'Menyusun dan menjalankan suite unit testing dengan Jest serta menjaga standar kualitas kode menggunakan SonarQube sebelum rilis produksi.', 'Berperan aktif dalam alur rilis enterprise, termasuk penyusunan dokumentasi Change Control Board (CCB) dan Implementation Review bersama tim IT Governance.'], en: ['Address front-end defects and improve UX across Vue/Nuxt transaction flows and return/refund modules.', 'Create and run Jest unit test suites and maintain code quality standards with SonarQube ahead of production releases.', 'Contribute to enterprise release processes, including Change Control Board (CCB) documentation and Implementation Reviews with IT Governance.'] },
  },
  {
    id: 'kadiv-web-development-ikte',
    role: { id: 'Kepala Divisi Web Development (Departemen Kominfo)', en: 'Head of Web Development Division (Communications Department)' },
    organization:
      { id: 'Ikatan Keluarga Teknik Elektronika (IKTE / HIMTI) — Kabinet Samasta, Politeknik Gajah Tunggal', en: 'Ikatan Keluarga Teknik Elektronika (IKTE / HIMTI) — Kabinet Samasta, Politeknik Gajah Tunggal' },
    period: { id: 'September 2026 – Sekarang', en: 'September 2026 – Present' },
    type: { id: 'Kepemimpinan', en: 'Leadership' },
    summary:
      { id: 'Memimpin tim pengembangan web divisi Kominfo dalam merancang, membangun, dan memelihara website resmi organisasi berbasis Laravel 12, melakukan review pull request anggota, serta mengatur standar deployment dan alur kerja sprint.', en: 'Lead the Communications Division web team in designing, building, and maintaining the organization’s Laravel 12 website, reviewing pull requests, and coordinating deployment standards and sprint workflows.' },
    achievements: { id: ['Merancang arsitektur CMS organisasi, portal aspirasi publik, dan sistem presensi kegiatan berbasis QR Code menggunakan Laravel 12 dan Tailwind CSS.', 'Mengonfigurasi pipeline CI/CD otomatis via GitHub Actions untuk deployment serta mengelola pembagian tugas sprint tim melalui Kanboard.', 'Melakukan mentoring teknis dan code review rutin agar anggota terbiasa dengan standar Git workflow (branching development & main).'], en: ['Design the organization CMS, public feedback portal, and QR-code event attendance system with Laravel 12 and Tailwind CSS.', 'Configure GitHub Actions CI/CD deployment pipelines and coordinate sprint task allocation through Kanboard.', 'Provide technical mentoring and regular code reviews, supporting consistent Git branching practices across the team.'] },
  },
  {
    id: 'mentor-programming-club',
    role: { id: 'Mentor Pemrograman & Juri Kompetisi Jaringan', en: 'Programming Mentor & Network Competition Judge' },
    organization: { id: 'UKM Programming Club & Lab Otomasi — Politeknik Gajah Tunggal', en: 'UKM Programming Club & Lab Otomasi — Politeknik Gajah Tunggal' },
    period: { id: 'Oktober 2025 – Februari 2026', en: 'October 2025 – February 2026' },
    type: { id: 'Komunitas', en: 'Community' },
    summary:
      { id: 'Membawakan workshop pemrograman dasar hingga pengembangan web bagi mahasiswa serta bertugas sebagai panitia dan juri kompetisi simulasi jaringan komputer kampus.', en: 'Run workshops covering programming fundamentals and web development, and serve as an organizer and judge for a campus computer network simulation competition.' },
    achievements: { id: ['Mengajar sesi praktik langsung mengenai Linux permissions (chmod/chown), HTML/CSS, Tailwind CSS, dan CRUD PHP Native di UKM Programming Club.', 'Menyusun skenario soal dan menilai kompetisi jaringan berbasis Cisco Packet Tracer (VLAN, Trunking, Inter-VLAN Routing, dan RIPv2) di Lab Otomasi.'], en: ['Teach hands-on sessions on Linux permissions (chmod/chown), HTML/CSS, Tailwind CSS, and native PHP CRUD at UKM Programming Club.', 'Create scenarios and evaluate Cisco Packet Tracer network competition entries covering VLAN, trunking, inter-VLAN routing, and RIPv2 at Lab Otomasi.'] },
  },
]

export const skillGroups = [
  {
    category: { id: 'Frontend', en: 'Frontend' },
    items: [
      'Vue.js (Vue 2 & 3)',
      'Nuxt.js',
      'React.js',
      'Tailwind CSS',
      'Alpine.js',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Blade',
      'Element UI',
    ],
  },
  {
    category: { id: 'Backend & Database', en: 'Backend & Database' },
    items: [
      'Laravel (11 & 12)',
      'PHP 8.4',
      'Node.js (Express)',
      'REST API',
      'MySQL',
      'SQLite',
      'Firebase (Firestore & RTDB)',
    ],
  },
  {
    category: { id: 'Tools & Workflow', en: 'Tools & Workflow' },
    items: [
      'Git & GitHub',
      'GitHub Actions (CI/CD)',
      'Vite',
      'Jest',
      'SonarQube',
      'Postman',
      'Docker',
      'Linux (Debian/Arch)',
      'cPanel',
      'DBeaver',
    ],
  },
]
