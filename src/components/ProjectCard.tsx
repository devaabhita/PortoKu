import React from 'react';
import { Trash2, Info } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectFieldErrors {
  judul?: string;
  githubUrl?: string;
  demoUrl?: string;
  masalah?: string;
  solusi?: string;
  teknologi?: string;
  hasil?: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  canDelete: boolean;
  onChange: (updated: ProjectItem) => void;
  onDelete: () => void;
  errors?: ProjectFieldErrors;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  canDelete,
  onChange,
  onDelete,
  errors = {},
}) => {
  const updateField = (field: keyof ProjectItem, value: string) => {
    onChange({ ...project, [field]: value });
  };

  const prefix = `proj-${project.id}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
            Proyek #{index + 1}
          </span>
          <h3 className="text-sm font-bold text-[#0F172A]">
            {project.judul.trim() || `Detail Proyek ${index + 1}`}
          </h3>
        </div>
        {canDelete && (
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Hapus proyek ${index + 1}`}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hapus</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Judul */}
        <div>
          <label
            htmlFor={`${prefix}-judul`}
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Judul Proyek <span className="text-rose-600">*</span>
          </label>
          <input
            id={`${prefix}-judul`}
            type="text"
            value={project.judul}
            onChange={(e) => updateField('judul', e.target.value)}
            placeholder="Contoh: SiKantin — Sistem Pemesanan Kantin Kampus"
            className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.judul
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
            }`}
          />
          {errors.judul && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {errors.judul}
            </p>
          )}
        </div>

        {/* Tautan GitHub & Demo */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${prefix}-github`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Tautan GitHub <span className="text-rose-600">*</span>
            </label>
            <input
              id={`${prefix}-github`}
              type="url"
              value={project.githubUrl}
              onChange={(e) => updateField('githubUrl', e.target.value)}
              placeholder="https://github.com/username/proyek"
              className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.githubUrl
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
              }`}
            />
            {errors.githubUrl && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.githubUrl}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${prefix}-demo`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Tautan Demo <span className="text-xs font-normal text-slate-400">(opsional)</span>
            </label>
            <input
              id={`${prefix}-demo`}
              type="url"
              value={project.demoUrl}
              onChange={(e) => updateField('demoUrl', e.target.value)}
              placeholder="https://proyek-kamu.vercel.app"
              className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.demoUrl
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
              }`}
            />
            {errors.demoUrl && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.demoUrl}
              </p>
            )}
          </div>
        </div>

        {/* Panduan 4 Kolom Terstruktur */}
        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 space-y-3.5">
          <div className="flex items-start gap-2 text-xs text-[#1E3A8A]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <p>
              <strong>Panduan Cerita Proyek:</strong> Rekruter menilai cara Anda
              memecahkan masalah, bukan sekadar daftar fitur. Isi 4 bagian di bawah secara ringkas.
            </p>
          </div>

          {/* 1. Masalah */}
          <div>
            <label
              htmlFor={`${prefix}-masalah`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              1. Masalah <span className="text-rose-600">*</span>
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Apa kendala nyata yang dihadapi pengguna sebelum proyek ini dibuat?
            </p>
            <textarea
              id={`${prefix}-masalah`}
              rows={2}
              value={project.masalah}
              onChange={(e) => updateField('masalah', e.target.value)}
              placeholder="Contoh: Antrean kantin kampus sangat panjang saat istirahat 15 menit sehingga mahasiswa sering terlambat masuk kelas."
              className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.masalah
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
              }`}
            />
            {errors.masalah && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.masalah}
              </p>
            )}
          </div>

          {/* 2. Solusi */}
          <div>
            <label
              htmlFor={`${prefix}-solusi`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              2. Solusi <span className="text-rose-600">*</span>
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Bagaimana sistem atau aplikasi Anda menyelesaikan masalah tersebut?
            </p>
            <textarea
              id={`${prefix}-solusi`}
              rows={2}
              value={project.solusi}
              onChange={(e) => updateField('solusi', e.target.value)}
              placeholder="Contoh: Membangun aplikasi web pre-order menu dengan estimasi waktu siap ambil dan notifikasi status pesanan."
              className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.solusi
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
              }`}
            />
            {errors.solusi && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.solusi}
              </p>
            )}
          </div>

          {/* 3. Teknologi yang dipakai */}
          <div>
            <label
              htmlFor={`${prefix}-teknologi`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              3. Teknologi yang Dipakai <span className="text-rose-600">*</span>
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Sebutkan bahasa, framework, atau tools utama (pisahkan dengan koma).
            </p>
            <input
              id={`${prefix}-teknologi`}
              type="text"
              value={project.teknologi}
              onChange={(e) => updateField('teknologi', e.target.value)}
              placeholder="Contoh: React, TypeScript, Tailwind CSS, Express.js, PostgreSQL"
              className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.teknologi
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
              }`}
            />
            {errors.teknologi && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.teknologi}
              </p>
            )}
          </div>

          {/* 4. Hasil/Dampak */}
          <div>
            <label
              htmlFor={`${prefix}-hasil`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              4. Hasil / Dampak <span className="text-rose-600">*</span>
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Tuliskan angka, metrik, atau pencapaian nyata (meski masih skala uji coba kelas/kampus).
            </p>
            <textarea
              id={`${prefix}-hasil`}
              rows={2}
              value={project.hasil}
              onChange={(e) => updateField('hasil', e.target.value)}
              placeholder="Contoh: Diuji coba oleh 120+ mahasiswa selama 2 minggu dan memangkas waktu tunggu antrean hingga 60%."
              className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.hasil
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
              }`}
            />
            {errors.hasil && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.hasil}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
