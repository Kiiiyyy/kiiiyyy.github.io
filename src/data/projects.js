// TODO: sesuaikan link repo/demo dan detail proyek asli
// Data proyek portofolio. Field repoUrl dan demoUrl boleh dikosongkan ('') jika belum tersedia.

export const projectCategories = ['Semua', 'Web App', 'Organisasi', 'UI & Frontend']

export const projects = [
  {
    id: 'portal-webdev-hima',
    title: 'Portal & Sistem Informasi Organisasi WebDev HIMA',
    category: 'Organisasi',
    tagline: 'Pusat informasi dan pengelolaan konten kegiatan divisi WebDev.',
    description:
      'Portal internal organisasi untuk merangkum profil divisi, agenda kegiatan, dan dokumentasi proyek. Konten dikelola lewat panel sederhana agar pengurus tidak perlu menyentuh kode saat memperbarui informasi.',
    role: 'Ketua Divisi & Developer',
    techStack: ['Vue 3', 'Tailwind CSS', 'Laravel', 'MySQL'],
    highlights: [
      'Struktur halaman modular sehingga penambahan agenda baru tidak mengubah komponen inti.',
      'Panel admin untuk mengelola data kegiatan dan dokumentasi proyek.',
      'Tampilan responsif untuk pengurus yang mengakses dari ponsel.',
    ],
    repoUrl: '',
    demoUrl: '',
    status: 'Internal',
  },
  {
    id: 'internal-web-module-it-solution',
    title: 'Internal Web Module — IT Solution',
    category: 'Web App',
    tagline: 'Modul web internal untuk kebutuhan operasional harian tim.',
    description:
      'Studi kasus non-NDA dari kegiatan PKL: modul antarmuka untuk menampilkan dan mengelola data operasional. Proyek ini menekankan alur form yang jelas, validasi input, serta tampilan tabel yang mudah dibaca.',
    role: 'Web Developer (PKL)',
    techStack: ['Vue 3', 'JavaScript', 'Tailwind CSS', 'MySQL'],
    highlights: [
      'Validasi form di sisi klien untuk mengurangi kesalahan input data.',
      'Komponen tabel dan filter yang dapat dipakai ulang di beberapa halaman.',
      'Alur kerja Git dengan branch fitur dan code review sebelum rilis.',
    ],
    repoUrl: '',
    demoUrl: '',
    status: 'Studi Kasus PKL (non-NDA)',
  },
  {
    id: 'portfolio-v2-midnight-navy',
    title: 'Portfolio v2 — Midnight Navy',
    category: 'UI & Frontend',
    tagline: 'Portofolio satu halaman dengan sistem desain yang konsisten.',
    description:
      'Penulisan ulang portofolio lama ke Vue 3 dengan sistem desain berbasis token warna dan tipografi. Seluruh konten dipisahkan dari komponen sehingga pembaruan data tidak menyentuh markup.',
    role: 'Designer & Developer',
    techStack: ['Vue 3', 'Tailwind CSS v4', 'Vite', 'lucide-vue-next'],
    highlights: [
      'Token warna dan font terpusat di satu file CSS memakai @theme Tailwind v4.',
      'Data profil, pengalaman, pendidikan, dan proyek dipisah ke folder src/data.',
      'Navigasi satu halaman dengan smooth scroll dan struktur semantik.',
    ],
    repoUrl: '',
    demoUrl: '',
    status: 'Aktif',
  },
  {
    id: 'mini-admin-dashboard',
    title: 'Mini Admin Dashboard',
    category: 'Web App',
    tagline: 'Dasbor ringkas untuk memantau ringkasan data dan aktivitas.',
    description:
      'Evolusi dari halaman placeholder lama menjadi dasbor dengan kartu statistik, daftar aktivitas terbaru, dan tabel data sederhana. Fokus pada keterbacaan angka dan navigasi yang cepat.',
    role: 'Developer',
    techStack: ['Vue 3', 'Tailwind CSS', 'JavaScript'],
    highlights: [
      'Komponen kartu statistik dan tabel yang dapat dikonfigurasi lewat data.',
      'State tampilan kosong dan status memuat agar antarmuka tetap informatif.',
      'Layout grid responsif dari layar 360px hingga desktop.',
    ],
    repoUrl: '',
    demoUrl: '',
    status: 'Eksperimen',
  },
]
