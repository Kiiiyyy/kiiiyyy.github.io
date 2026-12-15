// Riwayat pengalaman & pengelompokan skill. Urutan terbaru di paling atas.

export const experiences = [
  {
    id: 'pkl-it-solution',
    role: 'PKL — Web Developer',
    organization: 'IT Solution Corporate',
    period: 'Sekarang',
    type: 'Internship',
    summary:
      'Terlibat dalam pengembangan modul web internal, mulai dari penyusunan antarmuka hingga integrasi data, dengan alur kerja tim yang memakai Git dan code review.',
    achievements: [
      'Membangun beberapa fitur antarmuka web internal menggunakan Vue 3 dan Tailwind CSS, termasuk validasi form dan tampilan data tabel.',
      'Berkolaborasi lewat Git dengan alur branch dan pull request, serta menindaklanjuti masukan code review sebelum fitur digabung ke branch utama.',
      'Merapikan dan memelihara codebase dengan memecah komponen berulang, memperbaiki bug tampilan, dan mendokumentasikan langkah instalasi proyek.',
    ],
  },
  {
    id: 'ketua-webdev-hima',
    role: 'Ketua WebDev Division',
    organization: 'HIMA — Politeknik Gajah Tunggal',
    period: 'Sekarang',
    type: 'Leadership',
    summary:
      'Memimpin divisi pengembangan web organisasi: mengatur arah teknis, membagi pekerjaan antar anggota, dan memastikan setiap proyek rilis sesuai kebutuhan acara maupun informasi kampus.',
    achievements: [
      'Memimpin tim developer divisi WebDev dengan pembagian tugas yang jelas dan pendampingan rutin untuk anggota yang baru belajar framework.',
      'Merancang struktur proyek serta standar penulisan kode dan penamaan komponen agar antarmuka antar proyek organisasi tetap konsisten.',
      'Mengoordinasikan jadwal pengembangan hingga rilis, termasuk uji coba bersama divisi lain dan perbaikan cepat menjelang acara organisasi.',
    ],
  },
]

export const skillGroups = [
  {
    category: 'Frontend',
    items: ['Vue 3', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    category: 'Backend & Database',
    items: ['Laravel/PHP', 'MySQL'],
  },
  {
    category: 'Tools & Workflow',
    items: ['Git/GitHub', 'Vite', 'Figma'],
  },
]
