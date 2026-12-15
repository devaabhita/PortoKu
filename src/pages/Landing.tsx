import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  FileText,
  Palette,
  ClipboardList,
  Eye,
  Share2,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { PricingTable } from '../components/PricingTable';
import { BersihTemplate } from '../templates/Bersih';
import { TerminalTemplate } from '../templates/Terminal';
import { SAMPLE_PORTFOLIO } from '../lib/sampleData';

const PROBLEMS = [
  {
    icon: Palette,
    title: 'Tidak bisa desain',
    desc: 'Bingung memilih warna, font, dan tata letak agar terlihat meyakinkan di mata HRD dan tim teknis.',
  },
  {
    icon: FileText,
    title: 'Bingung menulis deskripsi proyek',
    desc: 'Punya banyak tugas kuliah dan proyek coding, tetapi tidak tahu cara menceritakannya menjadi studi kasus yang bernilai.',
  },
  {
    icon: Clock,
    title: 'Tidak punya waktu',
    desc: 'Jadwal kuliah, praktikum, dan organisasi padat sehingga tidak sempat membangun website portofolio dari nol.',
  },
];

const STEPS = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Isi formulir',
    desc: 'Lengkapi 4 langkah singkat: profil, keahlian, proyek dengan panduan Masalah-Solusi-Teknologi-Hasil, dan kontak.',
  },
  {
    num: '02',
    icon: Eye,
    title: 'Lihat pratinjau',
    desc: 'Pantau tampilan portofolio Anda berubah secara langsung saat mengetik dan pilih template favorit.',
  },
  {
    num: '03',
    icon: Share2,
    title: 'Bagikan',
    desc: 'Publikasikan menjadi tautan siap kirim ke lamaran magang, atau unduh berkas HTML mandiri untuk disimpan.',
  },
];

const FAQS = [
  {
    q: 'Apakah PortoKu benar-benar gratis dan tanpa coding?',
    a: 'Ya. Anda cukup mengisi formulir berbahasa Indonesia tanpa menulis satu baris kode pun. Paket Gratis menyediakan template "Bersih", tautan publik, dan unduh berkas HTML selamanya.',
  },
  {
    q: 'Bagaimana cara kerja tautan publik tanpa backend atau login?',
    a: 'Saat Anda menekan tombol Publikasikan, seluruh data portofolio dimampatkan langsung ke dalam string base64 pada URL (/p/...). Tautan tersebut dapat dibuka di browser mana saja tanpa server database.',
  },
  {
    q: 'Apa keunggulan PortoKu dibanding Notion, Canva, atau GitHub Pages?',
    a: 'PortoKu dirancang khusus untuk mahasiswa IT dengan 4 kolom panduan wajib pada setiap proyek: Masalah, Solusi, Teknologi yang dipakai, dan Hasil/Dampak — struktur yang paling dicari rekruter teknologi.',
  },
  {
    q: 'Apa saja keuntungan paket Premium Rp25.000 sekali bayar?',
    a: 'Anda mendapatkan akses template gelap "Terminal", menghapus watermark "Dibuat dengan PortoKu", fitur ekspor PDF/CV siap cetak ukuran A4, serta panduan pengaturan domain kustom.',
  },
  {
    q: 'Apakah berkas HTML yang diunduh bisa dibuka secara offline?',
    a: 'Bisa. Berkas HTML yang diunduh bersifat mandiri dengan seluruh CSS tertanam di dalamnya, tanpa dependensi eksternal, sehingga langsung tampil rapi saat dibuka offline maupun di-hosting ke Vercel atau Netlify.',
  },
];

export const Landing: React.FC = () => {
  const [previewTab, setPreviewTab] = useState<'bersih' | 'terminal'>('bersih');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#1E3A8A]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] text-sm font-black text-white">
              P
            </span>
            <span>PortoKu</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#masalah" className="transition hover:text-[#1E3A8A]">
              Masalah
            </a>
            <a href="#cara-kerja" className="transition hover:text-[#1E3A8A]">
              Cara Kerja
            </a>
            <a href="#template" className="transition hover:text-[#1E3A8A]">
              Template
            </a>
            <a href="#harga" className="transition hover:text-[#1E3A8A]">
              Harga
            </a>
            <a href="#faq" className="transition hover:text-[#1E3A8A]">
              FAQ
            </a>
          </nav>

          <Link
            to="/buat"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:text-sm"
          >
            <span>Buat Portofolio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-gradient-to-b from-white to-[#F8FAFC] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#1E3A8A]">
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>Khusus Mahasiswa Teknik Informatika Semester 3–8</span>
            </div>

            <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl sm:leading-[1.15]">
              Portofolio profesional untuk mahasiswa IT,{' '}
              <span className="text-[#2563EB]">jadi dalam 10 menit</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Portofolio profesional jadi dalam 10 menit, tanpa coding. Isi formulir terstruktur yang memandu Anda menulis dampak proyek, lihat pratinjau langsung, lalu bagikan tautan atau unduh HTML mandiri.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/buat"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:w-auto sm:text-base"
              >
                <span>Buat Portofolio Gratis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#template"
                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:w-auto sm:text-base"
              >
                Lihat Contoh Template
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Tanpa login &amp; tanpa database
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                HTML nyata siap buka offline
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Panduan studi kasus proyek
              </span>
            </div>
          </div>
        </section>

        {/* Bagian Masalah */}
        <section id="masalah" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Masalah Mahasiswa IT
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Kenapa banyak mahasiswa sulit melamar magang dengan percaya diri?
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PROBLEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bagian Cara Kerja */}
        <section id="cara-kerja" className="border-y border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Cara Kerja
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Tiga langkah sederhana menuju portofolio siap kirim
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="relative rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-2xl font-extrabold text-slate-200">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Galeri Pratinjau 2 Template */}
        <section id="template" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Galeri Template
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Dua gaya profesional yang siap Anda pilih
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Semua template responsif, rapi dicetak ke PDF, dan menampilkan studi kasus proyek secara terstruktur.
              </p>
            </div>

            {/* Switcher Template */}
            <div className="mt-8 flex justify-center">
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs">
                <button
                  type="button"
                  onClick={() => setPreviewTab('bersih')}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    previewTab === 'bersih'
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Template Bersih (Gratis)
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('terminal')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    previewTab === 'terminal'
                      ? 'bg-slate-900 text-emerald-400'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Template Terminal (Premium)</span>
                </button>
              </div>
            </div>

            {/* Kotak Pratinjau Nyata */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Contoh Hasil: {previewTab === 'bersih' ? 'Template Bersih (Gratis)' : 'Template Terminal (Premium)'}
                </span>
                <Link
                  to="/buat"
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Coba Sekarang &rarr;
                </Link>
              </div>
              <div className="max-h-[540px] overflow-y-auto">
                {previewTab === 'bersih' ? (
                  <BersihTemplate data={SAMPLE_PORTFOLIO} isPremium={false} compact />
                ) : (
                  <TerminalTemplate data={SAMPLE_PORTFOLIO} isPremium={true} compact />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Tabel Harga */}
        <section id="harga" className="border-y border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Harga Transparan
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Mulai gratis, upgrade hanya jika Anda butuh fitur ekstra
              </h2>
            </div>

            <div className="mt-10">
              <PricingTable fromLanding />
            </div>
          </div>
        </section>

        {/* FAQ (5 Pertanyaan) */}
        <section id="faq" className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Pertanyaan Umum
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Sering Ditanyakan (FAQ)
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-slate-200 bg-white shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0F172A] sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 font-extrabold text-[#1E3A8A] sm:justify-start">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E3A8A] text-xs text-white">
                P
              </span>
              <span>PortoKu</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Generator portofolio satu halaman untuk mahasiswa IT di Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600">
            <Link to="/buat" className="hover:text-[#2563EB]">
              Editor Portofolio
            </Link>
            <a href="#template" className="hover:text-[#2563EB]">
              Template
            </a>
            <a href="#harga" className="hover:text-[#2563EB]">
              Harga
            </a>
            <span className="text-slate-400">
              &copy; {new Date().getFullYear()} PortoKu
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
