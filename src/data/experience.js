// Riwayat pengalaman & pengelompokan skill. Urutan terbaru di paling atas.

export const experiences = [
  {
    id: 'front-end-developer-intern-gtech',
    role: 'Front-End Developer Intern (Praktik Kerja Lapangan)',
    organization: 'PT. Gtech Digital Asia — Customer Experience Solution Division',
    period: 'Maret 2026 – Desember 2026',
    type: 'Internship',
    summary:
      'Mengembangkan dan memelihara fitur front-end pada platform e-commerce enterprise serta dashboard admin internal berbasis Vue/Nuxt, menangani perbaikan bug antarmuka, menulis unit test, serta menyusun dokumentasi perubahan sistem.',
    achievements: [
      'Menangani perbaikan bug front-end dan peningkatan UX pada alur transaksi serta modul return/refund berbasis Vue/Nuxt.',
      'Menyusun dan menjalankan suite unit testing dengan Jest serta menjaga standar kualitas kode menggunakan SonarQube sebelum rilis produksi.',
      'Berperan aktif dalam alur rilis enterprise, termasuk penyusunan dokumentasi Change Control Board (CCB) dan Implementation Review bersama tim IT Governance.',
    ],
  },
  {
    id: 'kadiv-web-development-ikte',
    role: 'Kepala Divisi Web Development (Departemen Kominfo)',
    organization:
      'Ikatan Keluarga Teknik Elektronika (IKTE / HIMTI) — Kabinet Samasta, Politeknik Gajah Tunggal',
    period: 'September 2026 – Sekarang',
    type: 'Leadership',
    summary:
      'Memimpin tim pengembangan web divisi Kominfo dalam merancang, membangun, dan memelihara website resmi organisasi berbasis Laravel 12, melakukan review pull request anggota, serta mengatur standar deployment dan alur kerja sprint.',
    achievements: [
      'Merancang arsitektur CMS organisasi, portal aspirasi publik, dan sistem presensi kegiatan berbasis QR Code menggunakan Laravel 12 dan Tailwind CSS.',
      'Mengonfigurasi pipeline CI/CD otomatis via GitHub Actions untuk deployment serta mengelola pembagian tugas sprint tim melalui Kanboard.',
      'Melakukan mentoring teknis dan code review rutin agar anggota terbiasa dengan standar Git workflow (branching development & main).',
    ],
  },
  {
    id: 'mentor-programming-club',
    role: 'Mentor Pemrograman & Juri Kompetisi Jaringan',
    organization: 'UKM Programming Club & Lab Otomasi — Politeknik Gajah Tunggal',
    period: 'Oktober 2025 – Februari 2026',
    type: 'Community',
    summary:
      'Membawakan workshop pemrograman dasar hingga pengembangan web bagi mahasiswa serta bertugas sebagai panitia dan juri kompetisi simulasi jaringan komputer kampus.',
    achievements: [
      'Mengajar sesi praktik langsung mengenai Linux permissions (chmod/chown), HTML/CSS, Tailwind CSS, dan CRUD PHP Native di UKM Programming Club.',
      'Menyusun skenario soal dan menilai kompetisi jaringan berbasis Cisco Packet Tracer (VLAN, Trunking, Inter-VLAN Routing, dan RIPv2) di Lab Otomasi.',
    ],
  },
]

export const skillGroups = [
  {
    category: 'Frontend',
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
    category: 'Backend & Database',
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
    category: 'Tools & Workflow',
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
