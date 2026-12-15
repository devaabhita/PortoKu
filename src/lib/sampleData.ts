import type { PortfolioData, ProjectItem } from '../types';

export function createEmptyProject(id?: string): ProjectItem {
  return {
    id: id ?? `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    judul: '',
    githubUrl: '',
    demoUrl: '',
    masalah: '',
    solusi: '',
    teknologi: '',
    hasil: '',
  };
}

export function createEmptyPortfolio(): PortfolioData {
  return {
    nama: '',
    peran: '',
    kampus: '',
    semester: '',
    bio: '',
    foto: '',
    keahlian: [],
    proyek: [createEmptyProject('proj-1')],
    email: '',
    linkedin: '',
    github: '',
    whatsapp: '',
    template: 'bersih',
    customDomain: '',
  };
}

export const SAMPLE_PORTFOLIO: PortfolioData = {
  nama: 'Raka Pratama Wijaya',
  peran: 'Mahasiswa Teknik Informatika | Front-End & Full-Stack Developer',
  kampus: 'Universitas Pendidikan Ganesha',
  semester: '6',
  bio: 'Mahasiswa semester 6 yang antusias membangun aplikasi web cepat, aksesibel, dan berdampak nyata. Terbiasa mengerjakan proyek React, TypeScript, dan integrasi REST API untuk kebutuhan kampus maupun UMKM.',
  foto: '',
  keahlian: [
    'TypeScript',
    'React',
    'Tailwind CSS',
    'JavaScript',
    'Node.js',
    'PostgreSQL',
    'Git',
    'Figma',
  ],
  proyek: [
    {
      id: 'proj-sample-1',
      judul: 'SiKantin — Sistem Pemesanan Kantin Kampus',
      githubUrl: 'https://github.com/rakapratama/sikantin-web',
      demoUrl: 'https://sikantin-demo.vercel.app',
      masalah:
        'Antrean panjang di kantin kampus saat jam istirahat 15 menit membuat mahasiswa sering terlambat masuk kelas berikutnya.',
      solusi:
        'Membangun aplikasi web pre-order menu dengan estimasi waktu siap ambil, notifikasi status pesanan real-time, dan pembayaran QRIS.',
      teknologi: 'React, TypeScript, Tailwind CSS, Express.js, PostgreSQL',
      hasil:
        'Diuji coba oleh 120+ mahasiswa selama 2 minggu dan berhasil memangkas waktu tunggu antrean hingga 60%.',
    },
    {
      id: 'proj-sample-2',
      judul: 'CatatanKuliah — Repositori Ringkasan Materi IT',
      githubUrl: 'https://github.com/rakapratama/catatankuliah',
      demoUrl: 'https://catatankuliah.netlify.app',
      masalah:
        'Materi kuliah dan catatan praktikum tersebar di berbagai grup chat sehingga sulit dicari ulang menjelang UTS dan UAS.',
      solusi:
        'Merancang platform web terstruktur dengan filter mata kuliah, pencarian instan, dan dukungan pratinjau Markdown serta potongan kode.',
      teknologi: 'React, Vite, LocalStorage, Fuse.js, Markdown-it',
      hasil:
        'Menampung 45+ rangkuman mata kuliah semester 1-5 dan digunakan rutin oleh rekan satu angkatan.',
    },
  ],
  email: 'raka.pratama@student.undiksha.ac.id',
  linkedin: 'https://linkedin.com/in/rakapratama-dev',
  github: 'https://github.com/rakapratama',
  whatsapp: '081234567890',
  template: 'bersih',
  customDomain: 'raka.dev.my.id',
};
