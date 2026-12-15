import React, { useState } from 'react';
import {
  User,
  Code2,
  FolderGit2,
  Mail,
  Upload,
  Trash2,
  Plus,
  Lock,
  CheckCircle2,
  Globe,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import type { PortfolioData, ValidationErrors } from '../types';
import { createEmptyProject } from '../lib/sampleData';
import { TagInput } from './TagInput';
import { ProjectCard } from './ProjectCard';

interface StepFormProps {
  data: PortfolioData;
  step: number;
  isPremium: boolean;
  errors: ValidationErrors;
  onStepChange: (nextStep: number) => void;
  onNextStep: () => void;
  onChange: (updated: PortfolioData) => void;
  onOpenUpgrade: () => void;
  onPublishClick: () => void;
}

const STEPS = [
  { id: 1, label: 'Profil', icon: User },
  { id: 2, label: 'Keahlian', icon: Code2 },
  { id: 3, label: 'Proyek', icon: FolderGit2 },
  { id: 4, label: 'Kontak', icon: Mail },
];

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Berkas bukan gambar yang valid.'));
      img.onload = () => {
        const maxSide = 220;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const StepForm: React.FC<StepFormProps> = ({
  data,
  step,
  isPremium,
  errors,
  onStepChange,
  onNextStep,
  onChange,
  onOpenUpgrade,
  onPublishClick,
}) => {
  const [photoError, setPhotoError] = useState('');

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    if (!file.type.startsWith('image/')) {
      setPhotoError('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('Ukuran gambar maksimal 5 MB.');
      return;
    }
    try {
      const resized = await resizeImageToDataUrl(file);
      onChange({ ...data, foto: resized });
    } catch {
      setPhotoError('Gagal memproses foto. Coba gunakan gambar lain.');
    }
  };

  const handleAddProject = () => {
    if (data.proyek.length >= 3) return;
    onChange({
      ...data,
      proyek: [...data.proyek, createEmptyProject()],
    });
  };

  const handleUpdateProject = (index: number, updatedProject: PortfolioData['proyek'][number]) => {
    const nextProjects = [...data.proyek];
    nextProjects[index] = updatedProject;
    onChange({ ...data, proyek: nextProjects });
  };

  const handleDeleteProject = (index: number) => {
    if (data.proyek.length <= 1) return;
    onChange({
      ...data,
      proyek: data.proyek.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Indikator Progres 4 Langkah */}
      <nav
        aria-label="Langkah pengisian portofolio"
        className="border-b border-slate-200 bg-slate-50/70 p-3 sm:p-4"
      >
        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((item) => {
            const Icon = item.icon;
            const isActive = step === item.id;
            const isCompleted = step > item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onStepChange(item.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex w-full flex-col items-center gap-1 rounded-xl px-2 py-2 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:flex-row sm:justify-center sm:gap-2 ${
                    isActive
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : isCompleted
                        ? 'bg-blue-50 text-[#1E3A8A] hover:bg-blue-100'
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">
                    <span className="hidden sm:inline">{item.id}. </span>
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Isi Formulir Sesuai Langkah */}
      <div className="p-4 sm:p-6">
        {/* LANGKAH 1: PROFIL */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Langkah 1: Profil Mahasiswa
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Perkenalkan diri Anda secara ringkas dan profesional.
              </p>
            </div>

            {/* Foto Profil */}
            <div>
              <label
                htmlFor="foto-profil-input"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Foto Profil{' '}
                <span className="text-xs font-normal text-slate-400">(opsional)</span>
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                {data.foto ? (
                  <img
                    src={data.foto}
                    alt={`Pratinjau foto ${data.nama || 'profil'}`}
                    className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs font-medium text-slate-400">
                    Foto
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <label
                    htmlFor="foto-profil-input"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus-within:ring-2 focus-within:ring-[#2563EB]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{data.foto ? 'Ganti Foto' : 'Unggah Foto'}</span>
                    <input
                      id="foto-profil-input"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>

                  {data.foto && (
                    <button
                      type="button"
                      onClick={() => onChange({ ...data, foto: '' })}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>
              {photoError && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {photoError}
                </p>
              )}
            </div>

            {/* Nama Lengkap */}
            <div>
              <label
                htmlFor="input-nama"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Nama Lengkap <span className="text-rose-600">*</span>
              </label>
              <input
                id="input-nama"
                type="text"
                value={data.nama}
                onChange={(e) => onChange({ ...data, nama: e.target.value })}
                placeholder="Contoh: Raka Pratama Wijaya"
                className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.nama
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                }`}
              />
              {errors.nama && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {errors.nama}
                </p>
              )}
            </div>

            {/* Jabatan / Target Peran */}
            <div>
              <label
                htmlFor="input-peran"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Jabatan / Target Peran <span className="text-rose-600">*</span>
              </label>
              <input
                id="input-peran"
                type="text"
                value={data.peran}
                onChange={(e) => onChange({ ...data, peran: e.target.value })}
                placeholder="Contoh: Mahasiswa Informatika | Front-End Developer"
                className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.peran
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                }`}
              />
              {errors.peran && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {errors.peran}
                </p>
              )}
            </div>

            {/* Kampus & Semester */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="input-kampus"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Kampus / Universitas
                </label>
                <input
                  id="input-kampus"
                  type="text"
                  value={data.kampus}
                  onChange={(e) => onChange({ ...data, kampus: e.target.value })}
                  placeholder="Contoh: Universitas Pendidikan Ganesha"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label
                  htmlFor="input-semester"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Semester
                </label>
                <select
                  id="input-semester"
                  value={data.semester}
                  onChange={(e) => onChange({ ...data, semester: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-200"
                >
                  <option value="">Pilih</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                    <option key={s} value={String(s)}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bio Singkat */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="input-bio"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Bio Singkat
                </label>
                <span
                  className={`text-xs font-medium ${
                    data.bio.length >= 280 ? 'text-amber-600' : 'text-slate-500'
                  }`}
                >
                  {data.bio.length}/300 karakter
                </span>
              </div>
              <textarea
                id="input-bio"
                rows={3}
                maxLength={300}
                value={data.bio}
                onChange={(e) =>
                  onChange({ ...data, bio: e.target.value.slice(0, 300) })
                }
                placeholder="Ceritakan minat teknologi Anda, proyek yang sedang ditekuni, dan tujuan magang/kerja Anda."
                className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.bio
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                }`}
              />
              {errors.bio && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {errors.bio}
                </p>
              )}
            </div>
          </div>
        )}

        {/* LANGKAH 2: KEAHLIAN */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Langkah 2: Keahlian Teknis
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Masukkan minimal 3 bahasa pemrograman, framework, atau tools yang Anda kuasai.
              </p>
            </div>

            <TagInput
              tags={data.keahlian}
              onChange={(nextTags) => onChange({ ...data, keahlian: nextTags })}
              error={errors.keahlian}
            />
          </div>
        )}

        {/* LANGKAH 3: PROYEK */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Langkah 3: Proyek Terbaik (1–3 Proyek)
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Isi 4 kolom panduan terstruktur agar portofolio Anda menonjol di mata rekruter.
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
                {data.proyek.length}/3 Proyek
              </span>
            </div>

            <div className="space-y-4">
              {data.proyek.map((proj, index) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  index={index}
                  canDelete={data.proyek.length > 1}
                  onChange={(updated) => handleUpdateProject(index, updated)}
                  onDelete={() => handleDeleteProject(index)}
                  errors={errors.proyek?.[proj.id]}
                />
              ))}
            </div>

            {data.proyek.length < 3 && (
              <button
                type="button"
                onClick={handleAddProject}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 py-3 text-sm font-semibold text-[#1E3A8A] transition hover:border-[#2563EB] hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Tambah Proyek Lain ({data.proyek.length}/3)</span>
              </button>
            )}
          </div>
        )}

        {/* LANGKAH 4: KONTAK & TEMPLATE */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Langkah 4: Kontak &amp; Pilih Template
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Lengkapi cara rekruter menghubungi Anda dan pilih tampilan portofolio.
              </p>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="input-email"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Email Aktif <span className="text-rose-600">*</span>
              </label>
              <input
                id="input-email"
                type="email"
                value={data.email}
                onChange={(e) => onChange({ ...data, email: e.target.value })}
                placeholder="nama@mahasiswa.ac.id"
                className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                }`}
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="input-linkedin"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  LinkedIn <span className="text-xs font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  id="input-linkedin"
                  type="url"
                  value={data.linkedin}
                  onChange={(e) => onChange({ ...data, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    errors.linkedin
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                  }`}
                />
                {errors.linkedin && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                    {errors.linkedin}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="input-github"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  GitHub <span className="text-xs font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  id="input-github"
                  type="url"
                  value={data.github}
                  onChange={(e) => onChange({ ...data, github: e.target.value })}
                  placeholder="https://github.com/username"
                  className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    errors.github
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                  }`}
                />
                {errors.github && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                    {errors.github}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="input-whatsapp"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Nomor WhatsApp{' '}
                <span className="text-xs font-normal text-slate-400">(opsional)</span>
              </label>
              <input
                id="input-whatsapp"
                type="tel"
                value={data.whatsapp}
                onChange={(e) => onChange({ ...data, whatsapp: e.target.value })}
                placeholder="081234567890"
                className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.whatsapp
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
                }`}
              />
              {errors.whatsapp && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {errors.whatsapp}
                </p>
              )}
            </div>

            {/* Pilihan Template */}
            <div className="pt-2">
              <p className="text-sm font-semibold text-[#0F172A]">Pilih Template</p>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {/* Template Bersih */}
                <button
                  type="button"
                  onClick={() => onChange({ ...data, template: 'bersih' })}
                  className={`flex flex-col items-start rounded-xl border-2 p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    data.template === 'bersih' || !isPremium
                      ? 'border-[#2563EB] bg-blue-50/50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-bold text-[#0F172A]">Bersih</span>
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-[#1E3A8A]">
                      GRATIS
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Tema terang modern, tipografi sans-serif, aksen biru profesional.
                  </p>
                  {(data.template === 'bersih' || !isPremium) && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Terpilih
                    </span>
                  )}
                </button>

                {/* Template Terminal (Premium) */}
                <button
                  type="button"
                  onClick={() => {
                    if (!isPremium) {
                      onOpenUpgrade();
                    } else {
                      onChange({ ...data, template: 'terminal' });
                    }
                  }}
                  className={`flex flex-col items-start rounded-xl border-2 p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isPremium && data.template === 'terminal'
                      ? 'border-emerald-500 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-900 text-slate-100 hover:border-emerald-500/70'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono font-bold text-emerald-400">
                      &gt;_ Terminal
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                      {!isPremium && <Lock className="h-3 w-3" aria-hidden="true" />}
                      PREMIUM
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Tema gelap bergaya kode &amp; terminal dengan aksen hijau developer.
                  </p>
                  {isPremium && data.template === 'terminal' ? (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Terpilih
                    </span>
                  ) : !isPremium ? (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Klik untuk buka dengan Premium
                    </span>
                  ) : null}
                </button>
              </div>
            </div>

            {/* Domain Kustom (Fitur Premium — Petunjuk Pengaturan) */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Domain Kustom (Petunjuk Pengaturan)
                  </h3>
                </div>
                {!isPremium && (
                  <button
                    type="button"
                    onClick={onOpenUpgrade}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 hover:bg-amber-200"
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Premium
                  </button>
                )}
              </div>

              {isPremium ? (
                <div className="mt-3 space-y-2.5">
                  <div>
                    <label
                      htmlFor="input-custom-domain"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Rencana Nama Domain Anda (simulasi petunjuk DNS)
                    </label>
                    <input
                      id="input-custom-domain"
                      type="text"
                      value={data.customDomain ?? ''}
                      onChange={(e) =>
                        onChange({ ...data, customDomain: e.target.value })
                      }
                      placeholder="contoh: portofolio.namakamu.my.id"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                  <div className="rounded-lg border border-blue-200 bg-white p-3 text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-[#1E3A8A]">
                      Langkah menghubungkan domain setelah mengunduh HTML:
                    </p>
                    <p>1. Unggah berkas HTML ke Vercel atau Netlify (gratis).</p>
                    <p>
                      2. Di panel DNS registrar Anda, buat <strong>CNAME record</strong>{' '}
                      untuk <code className="rounded bg-slate-100 px-1">{data.customDomain?.trim() || 'www'}</code> mengarah ke{' '}
                      <code className="rounded bg-slate-100 px-1">cname.vercel-dns.com</code>.
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Catatan: kolom ini adalah panduan konfigurasi dan tidak menghubungkan DNS secara otomatis.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-1.5 text-xs text-slate-500">
                  Aktifkan Premium untuk melihat panduan menghubungkan domain pribadi (.my.id / .dev) ke berkas portofolio Anda.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Navigasi Bawah Formulir */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={() => onStepChange(Math.max(1, step - 1))}
            disabled={step === 1}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={onNextStep}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <span>Lanjut</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onPublishClick}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Publikasikan Portofolio</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
