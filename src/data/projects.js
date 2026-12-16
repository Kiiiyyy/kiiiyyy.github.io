// Data proyek portofolio. Field repoUrl dan demoUrl boleh dikosongkan ('') jika belum tersedia.

export const projectCategories = [
  { id: 'all', value: 'all' },
  { id: 'web', value: 'Web App' },
  { id: 'organization', value: 'Organisasi' },
  { id: 'ui', value: 'UI & Frontend' },
]

export const projects = [
  {
    id: 'website-ikte-portal-aspirasi',
    slug: 'ikte-portal',
    title: { id: 'Website Resmi & Portal Aspirasi IKTE', en: 'IKTE Official Website & Feedback Portal' },
    category: { id: 'Organisasi', en: 'Organization' },
    status: { id: 'Live', en: 'Live' },
    role: { id: 'Lead Developer / Kepala Divisi Web Development', en: 'Lead Developer / Head of Web Development' },
    tagline:
      { id: 'Platform digital terpusat IKTE Politeknik Gajah Tunggal untuk publikasi kabinet, aspirasi mahasiswa, dan presensi QR Code.', en: 'A centralized digital platform for IKTE Politeknik Gajah Tunggal, supporting cabinet updates, student feedback, and QR-code attendance.' },
    description:
      { id: 'Platform web organisasi untuk Ikatan Keluarga Teknik Elektronika (IKTE) Politeknik Gajah Tunggal yang mengatasi masalah publikasi informasi kabinet yang tersebar, pendokumentasian aspirasi mahasiswa, serta pencatatan kehadiran agenda organisasi.', en: 'An organizational website for Ikatan Keluarga Teknik Elektronika (IKTE) Politeknik Gajah Tunggal, bringing cabinet updates, student feedback, and event attendance records into one platform.' },
    techStack: [
      'Laravel 12',
      'PHP 8.4',
      'Tailwind CSS',
      'MySQL',
      'Google Calendar API',
      'GitHub Actions',
    ],
    highlights: { id: [
      'CMS profil kabinet, sinkronisasi agenda otomatis via Google Calendar API, dan portal aspirasi publik.',
      'Sistem presensi kegiatan organisasi terintegrasi berbasis QR Code.',
      'Pipeline CI/CD otomatis via GitHub Actions ke server produksi lengkap dengan proteksi keamanan dan optimasi build Vite.',
    ], en: ['Organization cabinet CMS, automated Google Calendar API schedule synchronization, and a public feedback portal.', 'Integrated QR-code attendance for organization events.', 'Automated GitHub Actions CI/CD deployment to production, with security protections and Vite build optimization.'] },
    repoUrl: '',
    demoUrl: 'https://ikte.or.id',
  },
  {
    id: 'siperu-pgt',
    slug: 'siperu-pgt',
    title: { id: 'SIPERU PGT (Sistem Peminjaman Ruangan)', en: 'SIPERU PGT (Room Booking System)' },
    category: { id: 'Web App', en: 'Web App' },
    status: { id: 'Live', en: 'Live' },
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    tagline:
      { id: 'Sistem digitalisasi pengajuan dan penjadwalan peminjaman ruangan kampus Politeknik Gajah Tunggal.', en: 'A digital system for room booking requests and scheduling at Politeknik Gajah Tunggal.' },
    description:
      { id: 'Aplikasi web untuk mendigitalisasi alur pengajuan dan penjadwalan peminjaman ruangan kampus di Politeknik Gajah Tunggal, menggantikan proses manual yang rawan bentrok jadwal dan lambat dalam konfirmasi.', en: 'A web application that digitizes campus room booking requests and scheduling at Politeknik Gajah Tunggal, replacing a manual process prone to schedule conflicts and slow confirmations.' },
    techStack: [
      'Laravel 12',
      'Tailwind CSS',
      'MySQL',
      'FullCalendar',
      'Fonnte WhatsApp API',
      'DomPDF',
    ],
    highlights: { id: [
      'Kalender ketersediaan ruangan interaktif berbasis FullCalendar untuk mencegah bentrok jadwal.',
      'Notifikasi status pengajuan dan persetujuan real-time melalui integrasi WhatsApp Gateway (Fonnte).',
      'Generate otomatis surat bukti peminjaman ruangan berformat PDF siap tanda tangan menggunakan DomPDF.',
    ], en: ['Interactive FullCalendar room availability to help prevent scheduling conflicts.', 'Real-time request status and approval notifications through the Fonnte WhatsApp Gateway integration.', 'Automated generation of signable PDF room booking confirmation letters with DomPDF.'] },
    repoUrl: 'https://github.com/Kiiiyyy/siperu-pgt',
    demoUrl: '',
  },
  {
    id: 'website-profil-kopma',
    slug: 'kopma-profile',
    title: { id: 'Website Profil KOPMA Politeknik Gajah Tunggal', en: 'KOPMA Politeknik Gajah Tunggal Profile Website' },
    category: { id: 'UI & Frontend', en: 'UI & Frontend' },
    status: { id: 'Live', en: 'Live' },
    role: { id: 'Front-End Developer', en: 'Front-End Developer' },
    tagline:
      { id: 'Website profil modern untuk Koperasi Mahasiswa (KOPMA) Politeknik Gajah Tunggal dengan dukungan tema ganda.', en: 'A modern profile website for Koperasi Mahasiswa (KOPMA) Politeknik Gajah Tunggal, with support for light and dark themes.' },
    description:
      { id: 'Website profil organisasi untuk Koperasi Mahasiswa (KOPMA) Politeknik Gajah Tunggal guna memperkenalkan layanan unit usaha, struktur kepengurusan, dan informasi keanggotaan secara modern dan responsif.', en: 'A responsive organizational website introducing KOPMA Politeknik Gajah Tunggal services, leadership structure, and membership information.' },
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Vercel'],
    highlights: { id: [
      'Antarmuka responsif dan ringan dibangun menggunakan Vue 3 dan Tailwind CSS.',
      'Dukungan penuh Dark Mode & Light Mode untuk kenyamanan baca di berbagai perangkat.',
      'Arsitektur informasi layanan koperasi dan struktur kabinet yang bersih serta mudah dinavigasi.',
    ], en: ['A lightweight, responsive interface built with Vue 3 and Tailwind CSS.', 'Dark and light themes for comfortable reading across devices.', 'Clear, navigable information architecture for cooperative services and leadership.'] },
    repoUrl: 'https://github.com/Kiiiyyy/kopma-profile',
    demoUrl: 'https://kopma-profile.vercel.app/',
  },
  {
    id: 'pkl-timesheet-helper',
    slug: 'pkl-timesheet-helper',
    title: { id: 'PKL Timesheet Helper', en: 'Internship Timesheet Helper' },
    category: { id: 'Web App', en: 'Web App' },
    status: { id: 'Live', en: 'Live' },
    role: { id: 'Creator & Front-End Developer', en: 'Creator & Front-End Developer' },
    tagline:
      { id: 'Aplikasi utilitas pencatatan log aktivitas harian magang dan rekap jam kerja otomatis.', en: 'A utility for logging daily internship activities and automatically calculating work-hour totals.' },
    description:
      { id: 'Aplikasi utilitas web untuk mempercepat pencatatan log aktivitas harian selama magang sesuai format standar tim ([ticket] title: activity) sekaligus menghitung rekap total jam kerja secara otomatis.', en: 'A web utility that streamlines daily internship activity logs in the team’s [ticket] title: activity format and automatically calculates total work hours.' },
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Firebase Firestore'],
    highlights: { id: [
      'Generator format laporan aktivitas otomatis berbasis nomor tiket dengan fitur sekali klik salin ke Markdown list.',
      'Navigasi riwayat tanggal dan kalkulasi otomatis total jam kerja harian.',
      'Sinkronisasi data cloud real-time menggunakan Firebase Firestore.',
    ], en: ['Generate ticket-based activity report entries and copy them as a Markdown list in one click.', 'Browse activity by date and calculate daily work hours automatically.', 'Synchronize data in real time with Firebase Firestore.'] },
    repoUrl: 'https://github.com/Kiiiyyy/timesheet-helper',
    demoUrl: '',
  },
]
