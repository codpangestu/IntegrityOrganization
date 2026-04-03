import { Users, FileText, Wallet, Database, Camera, Network } from 'lucide-react';

export const divisions = [
  {
    id: 'ketua-wakil',
    name: 'Ketua & Wakil',
    icon: Users,
    description: 'Pemimpin tertinggi yang bertanggung jawab atas seluruh kegiatan dan arah tujuan organisasi INTEGRITY.',
    tupoksi: [
      'Menetapkan kebijakan umum organisasi',
      'Memimpin dan mengkoordinasikan seluruh kegiatan anggota',
      'Mengevaluasi kinerja masing-masing divisi',
    ],
    proker: [
      'Rapat Kerja Tahunan (Raker)',
      'Upgrading Pengurus/Proker',
      'Evaluasi kinerja dan meeting bersama',
    ],
  },
  {
    id: 'sekretaris',
    name: 'Sekretaris',
    icon: FileText,
    description: 'Pengelola administrasi, surat-menyurat, dan pengarsipan dokumen penting organisasi.',
    tupoksi: [
      'Mengelola surat masuk dan surat keluar',
      'Membuat notulensi di setiap rapat',
      'Memelihara arsip dan dokumen organisasi',
    ],
    proker: [
      'Pembuatan Surat Keputusan (SK)',
      'Digitalisasi Arsip (E-Archive)',
      'Buku Panduan Kesekretariatan',
    ],
  },
  {
    id: 'bendahara',
    name: 'Bendahara',
    icon: Wallet,
    description: 'Pengelola keuangan yang mengatur keluar masuknya dana organisasi secara transparan.',
    tupoksi: [
      'Mencatat seluruh pemasukan dan pengeluaran',
      'Menyusun Laporan Pertanggungjawaban (LPJ) keuangan',
      'Mengelola kas anggota',
    ],
    proker: [
      'Transparansi Keuangan Bulanan',
      'Penggalangan Dana (Danus)',
      'Pembukuan Digital',
    ],
  },
  {
    id: 'database',
    name: 'Database',
    icon: Database,
    description: 'Pengelola data base anggota, inventaris, dan aset informasi penting organisasi INTEGRITY.',
    tupoksi: [
      'Mengumpulkan dan memperbarui data anggota',
      'Membuat sistem informasi internal',
      'Mengamankan data-data penting organisasi',
    ],
    proker: [
      'Portal Data Anggota Terpadu',
      'Sensus Anggota triwulan',
    ],
  },
  {
    id: 'pubdok',
    name: 'Publikasi & Dokumentasi',
    icon: Camera,
    description: 'Tim kreatif yang bertanggung jawab mendokumentasikan kegiatan dan mempublikasikannya ke khalayak.',
    tupoksi: [
      'Mendokumentasikan seluruh kegiatan organisasi',
      'Mengelola media sosial organisasi',
      'Membuat desain visual dan konten publikasi',
    ],
    proker: [
      'After Movie Kegiatan',
      'Content Plan Media Sosial',
      'Jurnaling',
    ],
  },
  {
    id: 'koordinator',
    name: 'Koordinator',
    icon: Network,
    description: 'Penyambung lidah antar divisi serta mengkoordinasi jalannya setiap program meet & greet.',
    tupoksi: [
      'Memantau jalannya setiap program meet & greet',
      'Menjadi jembatan komunikasi anggota',
      'Membantu menyelesaikan kendala di lapangan',
    ],
    proker: [
      'Penanggung jawab Forum Diskusi', ,
      'Bina Keakraban (Makrab) Bulanan tersistematis',
    ],
  },
];
