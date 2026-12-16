// Data proyek portofolio. Field repoUrl dan demoUrl boleh dikosongkan ('') jika belum tersedia.

export const projectCategories = ['Semua', 'Web App', 'Organisasi', 'UI & Frontend']

export const projects = [
  {
    id: 'website-ikte-portal-aspirasi',
    slug: 'ikte-portal',
    title: 'Website Resmi & Portal Aspirasi IKTE',
    category: 'Organisasi',
    status: 'Live',
    role: 'Lead Developer / Kepala Divisi Web Development',
    tagline:
      'Platform digital terpusat IKTE Politeknik Gajah Tunggal untuk publikasi kabinet, aspirasi mahasiswa, dan presensi QR Code.',
    description:
      'Platform web organisasi untuk Ikatan Keluarga Teknik Elektronika (IKTE) Politeknik Gajah Tunggal yang mengatasi masalah publikasi informasi kabinet yang tersebar, pendokumentasian aspirasi mahasiswa, serta pencatatan kehadiran agenda organisasi.',
    techStack: [
      'Laravel 12',
      'PHP 8.4',
      'Tailwind CSS',
      'MySQL',
      'Google Calendar API',
      'GitHub Actions',
    ],
    highlights: [
      'CMS profil kabinet, sinkronisasi agenda otomatis via Google Calendar API, dan portal aspirasi publik.',
      'Sistem presensi kegiatan organisasi terintegrasi berbasis QR Code.',
      'Pipeline CI/CD otomatis via GitHub Actions ke server produksi lengkap dengan proteksi keamanan dan optimasi build Vite.',
    ],
    repoUrl: '',
    demoUrl: 'https://ikte.or.id',
  },
  {
    id: 'siperu-pgt',
    slug: 'siperu-pgt',
    title: 'SIPERU PGT (Sistem Peminjaman Ruangan)',
    category: 'Web App',
    status: 'Live',
    role: 'Full-Stack Developer',
    tagline:
      'Sistem digitalisasi pengajuan dan penjadwalan peminjaman ruangan kampus Politeknik Gajah Tunggal.',
    description:
      'Aplikasi web untuk mendigitalisasi alur pengajuan dan penjadwalan peminjaman ruangan kampus di Politeknik Gajah Tunggal, menggantikan proses manual yang rawan bentrok jadwal dan lambat dalam konfirmasi.',
    techStack: [
      'Laravel 12',
      'Tailwind CSS',
      'MySQL',
      'FullCalendar',
      'Fonnte WhatsApp API',
      'DomPDF',
    ],
    highlights: [
      'Kalender ketersediaan ruangan interaktif berbasis FullCalendar untuk mencegah bentrok jadwal.',
      'Notifikasi status pengajuan dan persetujuan real-time melalui integrasi WhatsApp Gateway (Fonnte).',
      'Generate otomatis surat bukti peminjaman ruangan berformat PDF siap tanda tangan menggunakan DomPDF.',
    ],
    repoUrl: 'https://github.com/Kiiiyyy/siperu-pgt',
    demoUrl: '',
  },
  {
    id: 'website-profil-kopma',
    slug: 'kopma-profile',
    title: 'Website Profil KOPMA Politeknik Gajah Tunggal',
    category: 'UI & Frontend',
    status: 'Live',
    role: 'Front-End Developer',
    tagline:
      'Website profil modern untuk Koperasi Mahasiswa (KOPMA) Politeknik Gajah Tunggal dengan dukungan tema ganda.',
    description:
      'Website profil organisasi untuk Koperasi Mahasiswa (KOPMA) Politeknik Gajah Tunggal guna memperkenalkan layanan unit usaha, struktur kepengurusan, dan informasi keanggotaan secara modern dan responsif.',
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Antarmuka responsif dan ringan dibangun menggunakan Vue 3 dan Tailwind CSS.',
      'Dukungan penuh Dark Mode & Light Mode untuk kenyamanan baca di berbagai perangkat.',
      'Arsitektur informasi layanan koperasi dan struktur kabinet yang bersih serta mudah dinavigasi.',
    ],
    repoUrl: 'https://github.com/Kiiiyyy/kopma-profile',
    demoUrl: 'https://kopma-profile.vercel.app/',
  },
  {
    id: 'pkl-timesheet-helper',
    slug: 'pkl-timesheet-helper',
    title: 'PKL Timesheet Helper',
    category: 'Web App',
    status: 'Live',
    role: 'Creator & Front-End Developer',
    tagline:
      'Aplikasi utilitas pencatatan log aktivitas harian magang dan rekap jam kerja otomatis.',
    description:
      'Aplikasi utilitas web untuk mempercepat pencatatan log aktivitas harian selama magang sesuai format standar tim ([ticket] title: activity) sekaligus menghitung rekap total jam kerja secara otomatis.',
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Firebase Firestore'],
    highlights: [
      'Generator format laporan aktivitas otomatis berbasis nomor tiket dengan fitur sekali klik salin ke Markdown list.',
      'Navigasi riwayat tanggal dan kalkulasi otomatis total jam kerja harian.',
      'Sinkronisasi data cloud real-time menggunakan Firebase Firestore.',
    ],
    repoUrl: 'https://github.com/Kiiiyyy/timesheet-helper',
    demoUrl: '',
  },
]
