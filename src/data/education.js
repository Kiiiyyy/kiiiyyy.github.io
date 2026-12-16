// Riwayat pendidikan & aktivitas. Urutan terbaru di paling atas.

export const educations = [
  {
    id: 'politeknik-gajah-tunggal',
    school: { id: 'Politeknik Gajah Tunggal', en: 'Politeknik Gajah Tunggal' },
    period: { id: 'September 2024 – Sekarang', en: 'September 2024 – Present' },
    major: { id: 'D3 Teknologi Informasi — Angkatan 38 (Semester 5)', en: 'D3 Information Technology — Class of 38 (Semester 5)' },
    location: { id: 'Kec. Jatiuwung, Kota Tangerang', en: 'Jatiuwung District, Tangerang City' },
    description:
      { id: 'Menempuh pendidikan D3 Teknologi Informasi dengan konsentrasi pada Full-Stack & Front-End Web Development, administrasi sistem Linux, dan arsitektur jaringan.', en: 'Pursuing a D3 in Information Technology, with a focus on full-stack and front-end web development, Linux system administration, and network architecture.' },
    highlights: { id: [
      'Kontributor penyusunan dokumen Renstra Penelitian (2025–2029) dan Peta Jalan Penelitian/PkM Program Studi Teknologi Informasi bersama dosen prodi.',
      'Pengembang GAPIN Bot (Asisten informasi kampus berbasis AI & IoT menggunakan Raspberry Pi 5 dan ESP32-S3) yang dipresentasikan langsung dalam bahasa Inggris di hadapan jajaran direksi Gajah Tunggal.',
    ], en: ['Contributed with program faculty to the 2025–2029 Research Strategic Plan and the Information Technology study program research and community-service roadmap.', 'Developed GAPIN Bot, an AI and IoT campus information assistant using Raspberry Pi 5 and ESP32-S3, and presented it in English to Gajah Tunggal executives.'] },
    logo: '/images/edu-poltek.png',
    url: 'https://poltek-gt.ac.id/v2/',
  },
  {
    id: 'smkn-2-kabupaten-tangerang',
    school: { id: 'SMKN 2 Kabupaten Tangerang (Nedukabta)', en: 'SMKN 2 Kabupaten Tangerang (Nedukabta)' },
    period: { id: '2021 – 2024', en: '2021 – 2024' },
    major: { id: 'Teknik Komputer dan Jaringan (TKJ)', en: 'Computer and Network Engineering (TKJ)' },
    location: { id: 'Kec. Sepatan, Kabupaten Tangerang', en: 'Sepatan District, Tangerang Regency' },
    description:
      { id: 'Mempelajari fondasi teknis jaringan komputer, administrasi server, dan pemrograman dasar yang menjadi titik awal ketertarikan pada rekayasa perangkat lunak, sembari aktif di kegiatan organisasi teknologi dan seni sekolah.', en: 'Studied computer networking, server administration, and programming fundamentals, which sparked an interest in software engineering, while participating in school technology and arts organizations.' },
    highlights: { id: [], en: [] },
    logo: '/images/edu-smk.png',
    url: 'https://smkn2kabtangerang.sch.id/profil',
  },
]

export const activities = [
  {
    id: 'ikte-kabinet-samasta',
    name: { id: 'Ikatan Keluarga Teknik Elektronika (IKTE) — Kabinet Samasta', en: 'Ikatan Keluarga Teknik Elektronika (IKTE) — Kabinet Samasta' },
    role: { id: 'Kepala Divisi Web Development', en: 'Head of Web Development' },
    period: { id: '2026 – 2027', en: '2026 – 2027' },
    description:
      { id: 'Memimpin pengembangan dan pemeliharaan platform web resmi organisasi, mengatur alur sprint Kanboard, serta membimbing anggota divisi dalam praktik Git workflow dan Laravel.', en: 'Lead development and maintenance of the organization’s official web platform, coordinate Kanboard sprint workflows, and mentor members on Git practices and Laravel.' },
    logo: '',
    icon: 'code',
    url: 'https://ikte.or.id',
  },
  {
    id: 'ukm-programming-club',
    name: { id: 'UKM Programming Club — Politeknik Gajah Tunggal', en: 'UKM Programming Club — Politeknik Gajah Tunggal' },
    role: { id: 'Mentor & Pemateri Workshop Web Development & Linux', en: 'Web Development & Linux Workshop Mentor and Speaker' },
    period: { id: '2025 – 2026', en: '2025 – 2026' },
    description:
      { id: 'Berbagi materi praktik seputar Linux permissions (chmod/chown), HTML/CSS, Tailwind CSS, dan CRUD PHP Native kepada sesama mahasiswa.', en: 'Deliver hands-on sessions for fellow students on Linux permissions (chmod/chown), HTML/CSS, Tailwind CSS, and native PHP CRUD.' },
    logo: '',
    icon: 'terminal',
    url: '',
  },
  {
    id: 'juri-kompetisi-jaringan',
    name: { id: 'Kompetisi Jaringan Cisco Packet Tracer E-link — Lab Otomasi PGT', en: 'Cisco Packet Tracer E-link Network Competition — Lab Otomasi PGT' },
    role: { id: 'Juri Kompetisi Jaringan', en: 'Network Competition Judge' },
    period: { id: 'Februari 2026', en: 'February 2026' },
    description:
      { id: 'Menyusun studi kasus simulasi jaringan (VLAN, Trunking, Inter-VLAN Routing, RIPv2) sekaligus menilai ketepatan konfigurasi peserta kompetisi.', en: 'Create network simulation scenarios covering VLAN, trunking, inter-VLAN routing, and RIPv2, and assess the accuracy of competition configurations.' },
    logo: '',
    icon: 'network',
    url: '',
  },
  {
    id: 'psm-pgt',
    name: { id: 'UKK Paduan Suara (PSM PGT)', en: 'UKK Paduan Suara (PSM PGT)' },
    role: { id: 'Anggota Aktif', en: 'Active Member' },
    period: { id: '2024 – Sekarang', en: '2024 – Present' },
    description:
      { id: 'Aktif berlatih olah vokal dan tampil dalam tim paduan suara kampus untuk mengasah kolaborasi, disiplin, dan kerja sama tim di luar bidang teknis.', en: 'Rehearse and perform with the campus choir, developing collaboration, discipline, and teamwork beyond technical work.' },
    logo: '/images/act-padus.png',
    icon: '',
    url: 'https://www.instagram.com/psm_pgt/',
  },
  {
    id: 'it-club-nedukabta',
    name: { id: 'IT Club Nedukabta', en: 'IT Club Nedukabta' },
    role: { id: 'Divisi Program', en: 'Programming Division' },
    period: { id: '2021 – 2024', en: '2021 – 2024' },
    description:
      { id: 'Mempelajari dasar pengembangan tampilan web dan teknik pemrograman bersama komunitas teknologi sekolah saat menempuh pendidikan di SMKN 2 Kabupaten Tangerang.', en: 'Learned web interface development and programming fundamentals with the school technology community while attending SMKN 2 Kabupaten Tangerang.' },
    logo: '/images/act-itclub.png',
    icon: '',
    url: 'https://www.instagram.com/itclubnedukabta/',
  },
  {
    id: 'dwi-natya-laksita',
    name: { id: 'Dwi Natya Laksita', en: 'Dwi Natya Laksita' },
    role: { id: 'Pemain Bedug — Seni Tradisional', en: 'Bedug Player — Traditional Arts' },
    period: { id: '2021 – 2024', en: '2021 – 2024' },
    description:
      { id: 'Berperan sebagai pemain bedug dalam ekstrakurikuler seni tradisional untuk mendalami kesenian dan budaya lokal bersama tim musik sekolah.', en: 'Play bedug in the traditional arts extracurricular, exploring local arts and culture with the school music team.' },
    logo: '/images/act-dnl.jpg',
    icon: '',
    url: 'https://www.instagram.com/dwinatyalaksita/',
  },
]
