import React from 'react';
import {
  Mail,
  Github,
  Linkedin,
  MessageCircle,
  ExternalLink,
  Terminal as TerminalIcon,
} from 'lucide-react';
import type { PortfolioData } from '../types';
import { formatWhatsAppUrl, normalizeUrl } from '../lib/validators';

interface TemplateProps {
  data: PortfolioData;
  isPremium: boolean;
  compact?: boolean;
}

const MONO_FONT =
  '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '>_';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const TerminalTemplate: React.FC<TemplateProps> = ({
  data,
  isPremium,
  compact = false,
}) => {
  const displayName = data.nama.trim() || 'Nama Mahasiswa IT';
  const displayRole =
    data.peran.trim() || 'Mahasiswa Teknik Informatika | Software Engineer';
  const displayBio =
    data.bio.trim() ||
    'Tuliskan ringkasan singkat mengenai minat teknis, pengalaman proyek, dan peran yang sedang Anda tuju.';

  const skills =
    data.keahlian.length > 0
      ? data.keahlian
      : ['TypeScript', 'React', 'PostgreSQL'];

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
      className="min-h-full bg-[#0B1117] text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200"
      style={{
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Top Terminal Window Bar */}
      <div className="border-b border-emerald-500/20 bg-[#0F1720] px-4 py-2.5">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span
              className="ml-2 text-xs text-slate-400"
              style={{ fontFamily: MONO_FONT }}
            >
              ~/portofolio/{displayName.toLowerCase().replace(/\s+/g, '-')}
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400"
            style={{ fontFamily: MONO_FONT }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            STATUS: OPEN_TO_WORK
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0D141C]">
        <div
          className={`mx-auto max-w-4xl ${
            compact ? 'px-5 py-8' : 'px-6 py-12 sm:px-8 sm:py-14'
          }`}
        >
          <p
            className="mb-4 text-xs text-emerald-400"
            style={{ fontFamily: MONO_FONT }}
          >
            $ whoami --verbose
          </p>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {data.foto ? (
              <img
                src={data.foto}
                alt={`Foto profil ${displayName}`}
                className="h-24 w-24 shrink-0 rounded-xl border-2 border-emerald-500/50 object-cover shadow-lg shadow-emerald-950/40 sm:h-28 sm:w-28"
              />
            ) : (
              <div
                aria-label={`Inisial ${displayName}`}
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border-2 border-emerald-500/50 bg-[#111B24] text-2xl font-bold text-emerald-400 sm:h-28 sm:w-28"
                style={{ fontFamily: MONO_FONT }}
              >
                {getInitials(displayName)}
              </div>
            )}

            <div className="min-w-0 flex-1">
              {(data.kampus.trim() || data.semester.trim()) && (
                <div
                  className="mb-2 inline-flex items-center gap-2 rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300"
                  style={{ fontFamily: MONO_FONT }}
                >
                  <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {[
                      data.kampus.trim(),
                      data.semester.trim()
                        ? `Semester ${data.semester.trim()}`
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' // ')}
                  </span>
                </div>
              )}

              <h1
                className={`font-bold tracking-tight text-white ${
                  compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                }`}
                style={{ fontFamily: MONO_FONT }}
              >
                <span className="text-emerald-400">&gt; </span>
                {displayName}
              </h1>

              <p
                className="mt-1.5 text-sm font-medium text-emerald-400 sm:text-base"
                style={{ fontFamily: MONO_FONT }}
              >
                {displayRole}
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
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
        {/* Keahlian */}
        <section aria-labelledby="term-skills-heading" className="print-avoid-break">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h2
              id="term-skills-heading"
              className="text-base font-bold text-emerald-400 sm:text-lg"
              style={{ fontFamily: MONO_FONT }}
            >
              $ cat ./keahlian.json
            </h2>
            <span
              className="text-xs text-slate-500"
              style={{ fontFamily: MONO_FONT }}
            >
              [{skills.length} items]
            </span>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Daftar keahlian">
            {skills.map((skill, idx) => (
              <li
                key={`${skill}-${idx}`}
                className="rounded-md border border-emerald-500/30 bg-[#111B24] px-3 py-1.5 text-xs font-medium text-emerald-300 sm:text-sm"
                style={{ fontFamily: MONO_FONT }}
              >
                <span className="text-emerald-500"># </span>
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Proyek */}
        <section aria-labelledby="term-projects-heading">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h2
              id="term-projects-heading"
              className="text-base font-bold text-emerald-400 sm:text-lg"
              style={{ fontFamily: MONO_FONT }}
            >
              $ ls -la ./proyek-unggulan
            </h2>
            <span
              className="text-xs text-slate-500"
              style={{ fontFamily: MONO_FONT }}
            >
              total {data.proyek.length}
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
                  className="print-avoid-break rounded-xl border border-slate-800 bg-[#111922] p-5 shadow-lg transition hover:border-emerald-500/50 sm:p-6"
                >
                  <div className="flex flex-col gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span
                        className="text-xs text-emerald-400"
                        style={{ fontFamily: MONO_FONT }}
                      >
                        [0{index + 1}] // case_study
                      </span>
                      <h3
                        className="mt-1 text-lg font-bold text-white sm:text-xl"
                        style={{ fontFamily: MONO_FONT }}
                      >
                        {title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {proj.githubUrl.trim() && (
                        <a
                          href={normalizeUrl(proj.githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0B1117] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-300"
                          style={{ fontFamily: MONO_FONT }}
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>git_repo</span>
                        </a>
                      )}
                      {proj.demoUrl.trim() && (
                        <a
                          href={normalizeUrl(proj.demoUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-bold text-[#052E16] transition hover:bg-emerald-400"
                          style={{ fontFamily: MONO_FONT }}
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>live_demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* 4 Kolom Panduan: Masalah, Solusi, Teknologi, Hasil */}
                  <dl className="mt-4 grid gap-3.5 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-800/80 bg-[#0B1117] p-3.5">
                      <dt
                        className="text-xs font-bold uppercase tracking-wider text-rose-400"
                        style={{ fontFamily: MONO_FONT }}
                      >
                        01. Masalah
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {proj.masalah.trim() ||
                          (hasValidProjectContent
                            ? '-'
                            : 'Jelaskan masalah nyata yang melatarbelakangi proyek ini.')}
                      </dd>
                    </div>

                    <div className="rounded-lg border border-slate-800/80 bg-[#0B1117] p-3.5">
                      <dt
                        className="text-xs font-bold uppercase tracking-wider text-sky-400"
                        style={{ fontFamily: MONO_FONT }}
                      >
                        02. Solusi
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {proj.solusi.trim() ||
                          (hasValidProjectContent
                            ? '-'
                            : 'Jelaskan pendekatan dan fitur utama yang Anda bangun.')}
                      </dd>
                    </div>

                    <div className="rounded-lg border border-slate-800/80 bg-[#0B1117] p-3.5">
                      <dt
                        className="text-xs font-bold uppercase tracking-wider text-amber-400"
                        style={{ fontFamily: MONO_FONT }}
                      >
                        03. Teknologi yang Dipakai
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {techItems.length > 0 ? (
                          techItems.map((tech, tIdx) => (
                            <span
                              key={`${tech}-${tIdx}`}
                              className="rounded border border-slate-700 bg-[#161F2A] px-2 py-0.5 text-xs text-slate-200"
                              style={{ fontFamily: MONO_FONT }}
                            >
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-500">
                            React, TypeScript, Node.js
                          </span>
                        )}
                      </dd>
                    </div>

                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3.5">
                      <dt
                        className="text-xs font-bold uppercase tracking-wider text-emerald-400"
                        style={{ fontFamily: MONO_FONT }}
                      >
                        04. Hasil / Dampak
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium leading-relaxed text-emerald-100">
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

        {/* Kontak */}
        <section
          aria-labelledby="term-contact-heading"
          className="print-avoid-break rounded-xl border border-emerald-500/30 bg-[#111922] p-6"
        >
          <h2
            id="term-contact-heading"
            className="text-base font-bold text-emerald-400 sm:text-lg"
            style={{ fontFamily: MONO_FONT }}
          >
            $ ./hubungi-saya.sh
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Siap berdiskusi untuk posisi magang, freelance, atau full-time developer.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            {data.email.trim() ? (
              <a
                href={`mailto:${data.email.trim()}`}
                className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-bold text-[#052E16] transition hover:bg-emerald-400 sm:text-sm"
                style={{ fontFamily: MONO_FONT }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{data.email.trim()}</span>
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0B1117] px-4 py-2 text-xs text-slate-500 sm:text-sm"
                style={{ fontFamily: MONO_FONT }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>email@kampus.ac.id</span>
              </span>
            )}

            {data.linkedin.trim() && (
              <a
                href={normalizeUrl(data.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0B1117] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-300 sm:text-sm"
                style={{ fontFamily: MONO_FONT }}
              >
                <Linkedin className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}

            {data.github.trim() && (
              <a
                href={normalizeUrl(data.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0B1117] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-300 sm:text-sm"
                style={{ fontFamily: MONO_FONT }}
              >
                <Github className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {data.whatsapp.trim() && (
              <a
                href={formatWhatsAppUrl(data.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20 sm:text-sm"
                style={{ fontFamily: MONO_FONT }}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-[#0D141C] py-6 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 px-6 sm:flex-row">
          <p style={{ fontFamily: MONO_FONT }}>
            &copy; {new Date().getFullYear()} {displayName} // Built for impact
          </p>
          {!isPremium && (
            <p>
              <a
                href="/"
                className="text-slate-400 underline decoration-slate-700 underline-offset-4 hover:text-emerald-400"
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
