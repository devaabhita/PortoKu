import React from 'react';
import {
  Mail,
  Github,
  Linkedin,
  MessageCircle,
  ExternalLink,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Wrench,
  TrendingUp,
} from 'lucide-react';
import type { PortfolioData } from '../types';
import { formatWhatsAppUrl, normalizeUrl } from '../lib/validators';

interface TemplateProps {
  data: PortfolioData;
  isPremium: boolean;
  compact?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'IT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const BersihTemplate: React.FC<TemplateProps> = ({
  data,
  isPremium,
  compact = false,
}) => {
  const displayName = data.nama.trim() || 'Nama Mahasiswa IT';
  const displayRole =
    data.peran.trim() || 'Mahasiswa Teknik Informatika | Calon Developer';
  const displayBio =
    data.bio.trim() ||
    'Tuliskan ringkasan singkat mengenai minat teknis, pengalaman proyek, dan peran yang sedang Anda tuju.';

  const skills =
    data.keahlian.length > 0
      ? data.keahlian
      : ['JavaScript', 'React', 'SQL'];

  const hasValidProjectContent = data.proyek.some(
    (p) =>
      p.judul.trim() ||
      p.masalah.trim() ||
      p.solusi.trim() ||
      p.teknologi.trim() ||
      p.hasil.trim()
  );

  return (
    <div
      className="min-h-full bg-white text-[#0F172A] selection:bg-blue-100 selection:text-blue-900"
      style={{
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Header / Profil */}
      <header className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div
          className={`mx-auto max-w-4xl ${
            compact ? 'px-5 py-8' : 'px-6 py-12 sm:px-8 sm:py-16'
          }`}
        >
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {data.foto ? (
              <img
                src={data.foto}
                alt={`Foto profil ${displayName}`}
                className="h-24 w-24 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm sm:h-28 sm:w-28"
              />
            ) : (
              <div
                aria-label={`Inisial ${displayName}`}
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A8A] text-2xl font-bold text-white shadow-sm sm:h-28 sm:w-28"
              >
                {getInitials(displayName)}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {(data.kampus.trim() || data.semester.trim()) && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-[#1E3A8A]">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {[
                        data.kampus.trim(),
                        data.semester.trim()
                          ? `Semester ${data.semester.trim()}`
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' • ')}
                    </span>
                  </span>
                )}
              </div>

              <h1
                className={`mt-2.5 font-bold tracking-tight text-[#0F172A] ${
                  compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                {displayName}
              </h1>

              <p className="mt-1.5 text-base font-semibold text-[#2563EB] sm:text-lg">
                {displayRole}
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {displayBio}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main
        className={`mx-auto max-w-4xl space-y-10 ${
          compact ? 'px-5 py-8' : 'px-6 py-12 sm:px-8 sm:py-14'
        }`}
      >
        {/* Bagian Keahlian */}
        <section aria-labelledby="bersih-skills-heading" className="print-avoid-break">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2
              id="bersih-skills-heading"
              className="text-lg font-bold tracking-tight text-[#1E3A8A] sm:text-xl"
            >
              Keahlian Teknis
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {skills.length} keahlian
            </span>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Daftar keahlian">
            {skills.map((skill, idx) => (
              <li
                key={`${skill}-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/80 px-3 py-1.5 text-sm font-medium text-[#1E3A8A]"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#2563EB]"
                  aria-hidden="true"
                />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bagian Proyek */}
        <section aria-labelledby="bersih-projects-heading">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2
              id="bersih-projects-heading"
              className="text-lg font-bold tracking-tight text-[#1E3A8A] sm:text-xl"
            >
              Proyek Pilihan
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {data.proyek.length} proyek
            </span>
          </div>

          <div className="mt-5 grid gap-5">
            {data.proyek.map((proj, index) => {
              const title = proj.judul.trim() || `Proyek ${index + 1}`;
              const techItems = proj.teknologi
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean);

              return (
                <article
                  key={proj.id}
                  className="print-avoid-break rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                        Proyek 0{index + 1}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-[#0F172A] sm:text-xl">
                        {title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {proj.githubUrl.trim() && (
                        <a
                          href={normalizeUrl(proj.githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {proj.demoUrl.trim() && (
                        <a
                          href={normalizeUrl(proj.demoUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1E3A8A]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Demo Langsung</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* 4 Kolom Panduan: Masalah, Solusi, Teknologi, Hasil */}
                  <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 p-3.5">
                      <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
                        <AlertCircle
                          className="h-3.5 w-3.5 text-rose-600"
                          aria-hidden="true"
                        />
                        Masalah
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {proj.masalah.trim() ||
                          (hasValidProjectContent
                            ? '-'
                            : 'Jelaskan masalah nyata yang melatarbelakangi proyek ini.')}
                      </dd>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-3.5">
                      <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
                        <Lightbulb
                          className="h-3.5 w-3.5 text-amber-600"
                          aria-hidden="true"
                        />
                        Solusi
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {proj.solusi.trim() ||
                          (hasValidProjectContent
                            ? '-'
                            : 'Jelaskan pendekatan dan fitur utama yang Anda bangun.')}
                      </dd>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-3.5">
                      <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
                        <Wrench
                          className="h-3.5 w-3.5 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        Teknologi yang Dipakai
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {techItems.length > 0 ? (
                          techItems.map((tech, tIdx) => (
                            <span
                              key={`${tech}-${tIdx}`}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700"
                            >
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-500">
                            React, TypeScript, Tailwind CSS
                          </span>
                        )}
                      </dd>
                    </div>

                    <div className="rounded-lg bg-blue-50/70 p-3.5">
                      <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                        <TrendingUp
                          className="h-3.5 w-3.5 text-emerald-600"
                          aria-hidden="true"
                        />
                        Hasil / Dampak
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
                        {proj.hasil.trim() ||
                          (hasValidProjectContent
                            ? '-'
                            : 'Tuliskan hasil terukur, jumlah pengguna, atau efisiensi yang dicapai.')}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bagian Kontak */}
        <section
          aria-labelledby="bersih-contact-heading"
          className="print-avoid-break rounded-xl border border-slate-200 bg-slate-50 p-6"
        >
          <h2
            id="bersih-contact-heading"
            className="text-lg font-bold tracking-tight text-[#1E3A8A] sm:text-xl"
          >
            Kontak &amp; Tautan
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Terbuka untuk peluang magang, proyek kolaborasi, atau posisi entry-level.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            {data.email.trim() ? (
              <a
                href={`mailto:${data.email.trim()}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2563EB]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{data.email.trim()}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-500">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>email@kampus.ac.id</span>
              </span>
            )}

            {data.linkedin.trim() && (
              <a
                href={normalizeUrl(data.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-[#1E3A8A]"
              >
                <Linkedin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}

            {data.github.trim() && (
              <a
                href={normalizeUrl(data.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {data.whatsapp.trim() && (
              <a
                href={formatWhatsAppUrl(data.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 px-6 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {displayName}. Seluruh hak cipta dilindungi.</p>
          {!isPremium && (
            <p className="no-print-hide-watermark">
              <a
                href="/"
                className="font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-[#2563EB]"
              >
                Dibuat dengan PortoKu
              </a>
            </p>
          )}
        </div>
      </footer>
    </div>
  );
};
