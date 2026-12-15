import type { PortfolioData } from '../types';
import { formatWhatsAppUrl, normalizeUrl } from '../lib/validators';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(name: string, fallback: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function buildStandaloneHtml(
  data: PortfolioData,
  isPremium: boolean,
  landingUrl = '/'
): string {
  const useTerminal = isPremium && data.template === 'terminal';
  const displayName = data.nama.trim() || 'Nama Mahasiswa IT';
  const displayRole =
    data.peran.trim() || 'Mahasiswa Teknik Informatika | Developer';
  const displayBio =
    data.bio.trim() ||
    'Portofolio profesional mahasiswa teknik informatika Indonesia.';
  const skills =
    data.keahlian.length > 0 ? data.keahlian : ['JavaScript', 'React', 'SQL'];

  const campusMeta = [
    data.kampus.trim(),
    data.semester.trim() ? `Semester ${data.semester.trim()}` : '',
  ]
    .filter(Boolean)
    .join(useTerminal ? ' // ' : ' • ');

  const avatarHtml = data.foto
    ? `<img src="${escapeHtml(data.foto)}" alt="Foto profil ${escapeHtml(displayName)}" class="avatar-img" />`
    : `<div class="avatar-fallback" aria-label="Inisial ${escapeHtml(displayName)}">${escapeHtml(
        getInitials(displayName, useTerminal ? '>_': 'IT')
      )}</div>`;

  const skillsHtml = skills
    .map((skill) =>
      useTerminal
        ? `<li class="skill-chip"><span class="prompt"># </span>${escapeHtml(skill)}</li>`
        : `<li class="skill-chip">${escapeHtml(skill)}</li>`
    )
    .join('\n');

  const projectsHtml = data.proyek
    .map((proj, idx) => {
      const title = proj.judul.trim() || `Proyek ${idx + 1}`;
      const techTags = proj.teknologi
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
        .join('');

      const githubBtn = proj.githubUrl.trim()
        ? `<a href="${escapeHtml(normalizeUrl(proj.githubUrl))}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${
            useTerminal ? 'git_repo' : 'GitHub'
          }</a>`
        : '';

      const demoBtn = proj.demoUrl.trim()
        ? `<a href="${escapeHtml(normalizeUrl(proj.demoUrl))}" target="_blank" rel="noopener noreferrer" class="btn-primary">${
            useTerminal ? 'live_demo' : 'Demo Langsung'
          }</a>`
        : '';

      return `
      <article class="project-card">
        <div class="project-head">
          <div>
            <span class="project-kicker">${
              useTerminal ? `[0${idx + 1}] // case_study` : `Proyek 0${idx + 1}`
            }</span>
            <h3 class="project-title">${escapeHtml(title)}</h3>
          </div>
          <div class="project-links">
            ${githubBtn}
            ${demoBtn}
          </div>
        </div>
        <dl class="project-grid">
          <div class="detail-box">
            <dt class="detail-label label-problem">${useTerminal ? '01. Masalah' : 'Masalah'}</dt>
            <dd class="detail-text">${escapeHtml(proj.masalah.trim() || '-')}</dd>
          </div>
          <div class="detail-box">
            <dt class="detail-label label-solution">${useTerminal ? '02. Solusi' : 'Solusi'}</dt>
            <dd class="detail-text">${escapeHtml(proj.solusi.trim() || '-')}</dd>
          </div>
          <div class="detail-box">
            <dt class="detail-label label-tech">${
              useTerminal ? '03. Teknologi yang Dipakai' : 'Teknologi yang Dipakai'
            }</dt>
            <dd class="tech-list">${techTags || '<span class="detail-text">-</span>'}</dd>
          </div>
          <div class="detail-box detail-box-impact">
            <dt class="detail-label label-impact">${
              useTerminal ? '04. Hasil / Dampak' : 'Hasil / Dampak'
            }</dt>
            <dd class="detail-text detail-impact-text">${escapeHtml(proj.hasil.trim() || '-')}</dd>
          </div>
        </dl>
      </article>`;
    })
    .join('\n');

  const contactLinks: string[] = [];
  if (data.email.trim()) {
    contactLinks.push(
      `<a href="mailto:${escapeHtml(data.email.trim())}" class="contact-primary">${escapeHtml(
        data.email.trim()
      )}</a>`
    );
  }
  if (data.linkedin.trim()) {
    contactLinks.push(
      `<a href="${escapeHtml(normalizeUrl(data.linkedin))}" target="_blank" rel="noopener noreferrer" class="contact-secondary">LinkedIn</a>`
    );
  }
  if (data.github.trim()) {
    contactLinks.push(
      `<a href="${escapeHtml(normalizeUrl(data.github))}" target="_blank" rel="noopener noreferrer" class="contact-secondary">GitHub</a>`
    );
  }
  if (data.whatsapp.trim()) {
    contactLinks.push(
      `<a href="${escapeHtml(formatWhatsAppUrl(data.whatsapp))}" target="_blank" rel="noopener noreferrer" class="contact-whatsapp">WhatsApp</a>`
    );
  }

  const watermarkHtml = !isPremium
    ? `<p><a href="${escapeHtml(landingUrl)}" class="watermark-link">Dibuat dengan PortoKu</a></p>`
    : '';

  const themeCss = useTerminal
    ? `
      :root {
        --bg: #0B1117;
        --bg-header: #0D141C;
        --surface: #111922;
        --surface-alt: #0B1117;
        --border: #1E293B;
        --text: #E2E8F0;
        --muted: #94A3B8;
        --accent: #22C55E;
        --accent-soft: rgba(34, 197, 94, 0.12);
        --accent-border: rgba(34, 197, 94, 0.35);
      }
      body { background: var(--bg); color: var(--text); }
      .mono { font-family: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
      .top-bar { border-bottom: 1px solid var(--accent-border); background: #0F1720; padding: 10px 24px; }
      .top-bar-inner { max-width: 896px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
      .dots { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); }
      .dot { width: 11px; height: 11px; border-radius: 999px; display: inline-block; }
      .dot-r { background: #F43F5E; }
      .dot-y { background: #FBBF24; }
      .dot-g { background: #22C55E; }
      .status-pill { font-size: 11px; color: #4ADE80; border: 1px solid var(--accent-border); background: var(--accent-soft); padding: 2px 8px; border-radius: 4px; }
      header { background: var(--bg-header); border-bottom: 1px solid var(--border); }
      .avatar-img, .avatar-fallback { border: 2px solid rgba(34, 197, 94, 0.5); border-radius: 12px; background: #111B24; color: #4ADE80; }
      .campus-badge { border: 1px solid var(--accent-border); background: var(--accent-soft); color: #86EFAC; border-radius: 6px; font-size: 12px; padding: 4px 10px; display: inline-block; margin-bottom: 10px; }
      h1 { color: #FFFFFF; }
      .role { color: #4ADE80; }
      .bio { color: #CBD5E1; }
      .section-head { border-bottom: 1px solid var(--border); }
      .section-title { color: #4ADE80; }
      .skill-chip { background: #111B24; border: 1px solid var(--accent-border); color: #86EFAC; border-radius: 6px; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; }
      .prompt { color: #22C55E; }
      .project-card { background: var(--surface); border: 1px solid var(--border); }
      .project-head { border-bottom: 1px solid var(--border); }
      .project-kicker { color: #4ADE80; font-family: ui-monospace, monospace; }
      .project-title { color: #FFFFFF; font-family: ui-monospace, monospace; }
      .btn-secondary { background: #0B1117; border: 1px solid #334155; color: #E2E8F0; font-family: ui-monospace, monospace; }
      .btn-primary { background: #22C55E; color: #052E16; font-family: ui-monospace, monospace; font-weight: 700; }
      .detail-box { background: var(--surface-alt); border: 1px solid #1E293B; }
      .detail-box-impact { background: rgba(6, 78, 59, 0.25); border: 1px solid var(--accent-border); }
      .label-problem { color: #FB7185; }
      .label-solution { color: #38BDF8; }
      .label-tech { color: #FBBF24; }
      .label-impact { color: #4ADE80; }
      .detail-text { color: #CBD5E1; }
      .detail-impact-text { color: #D1FAE5; font-weight: 500; }
      .tech-tag { background: #161F2A; border: 1px solid #334155; color: #E2E8F0; font-family: ui-monospace, monospace; }
      .contact-box { background: var(--surface); border: 1px solid var(--accent-border); }
      .contact-primary { background: #22C55E; color: #052E16; font-weight: 700; }
      .contact-secondary { background: #0B1117; border: 1px solid #334155; color: #E2E8F0; }
      .contact-whatsapp { background: rgba(34, 197, 94, 0.12); border: 1px solid var(--accent-border); color: #86EFAC; }
      footer { background: var(--bg-header); border-top: 1px solid var(--border); color: #64748B; }
      .watermark-link { color: #94A3B8; }
    `
    : `
      :root {
        --bg: #FFFFFF;
        --bg-header: #F8FAFC;
        --surface: #FFFFFF;
        --surface-alt: #F8FAFC;
        --border: #E2E8F0;
        --text: #0F172A;
        --muted: #475569;
        --accent: #2563EB;
        --primary: #1E3A8A;
      }
      body { background: var(--bg); color: var(--text); }
      header { background: linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%); border-bottom: 1px solid var(--border); }
      .avatar-img, .avatar-fallback { border: 1px solid var(--border); border-radius: 16px; background: var(--primary); color: #FFFFFF; }
      .campus-badge { border: 1px solid #BFDBFE; background: #EFF6FF; color: #1E3A8A; border-radius: 999px; font-size: 12px; font-weight: 500; padding: 4px 12px; display: inline-block; margin-bottom: 10px; }
      h1 { color: #0F172A; }
      .role { color: #2563EB; }
      .bio { color: #475569; }
      .section-head { border-bottom: 1px solid var(--border); }
      .section-title { color: #1E3A8A; }
      .skill-chip { background: #EFF6FF; border: 1px solid #BFDBFE; color: #1E3A8A; border-radius: 8px; font-size: 14px; font-weight: 500; }
      .project-card { background: #FFFFFF; border: 1px solid var(--border); box-shadow: 0 1px 3px rgba(15,23,42,0.06); }
      .project-head { border-bottom: 1px solid #F1F5F9; }
      .project-kicker { color: #2563EB; text-transform: uppercase; letter-spacing: 0.05em; }
      .project-title { color: #0F172A; }
      .btn-secondary { background: #FFFFFF; border: 1px solid #CBD5E1; color: #334155; }
      .btn-primary { background: #2563EB; color: #FFFFFF; }
      .detail-box { background: #F8FAFC; }
      .detail-box-impact { background: #EFF6FF; }
      .label-problem { color: #E11D48; }
      .label-solution { color: #D97706; }
      .label-tech { color: #2563EB; }
      .label-impact { color: #1E3A8A; }
      .detail-text { color: #475569; }
      .detail-impact-text { color: #0F172A; font-weight: 500; }
      .tech-tag { background: #FFFFFF; border: 1px solid #E2E8F0; color: #334155; }
      .contact-box { background: #F8FAFC; border: 1px solid var(--border); }
      .contact-primary { background: #1E3A8A; color: #FFFFFF; }
      .contact-secondary { background: #FFFFFF; border: 1px solid #CBD5E1; color: #334155; }
      .contact-whatsapp { background: #ECFDF5; border: 1px solid #A7F3D0; color: #065F46; }
      footer { background: #FFFFFF; border-top: 1px solid var(--border); color: #64748B; }
      .watermark-link { color: #64748B; }
    `;

  const topBarHtml = useTerminal
    ? `<div class="top-bar mono">
        <div class="top-bar-inner">
          <div class="dots">
            <span class="dot dot-r"></span>
            <span class="dot dot-y"></span>
            <span class="dot dot-g"></span>
            <span>~/portofolio/${escapeHtml(displayName.toLowerCase().replace(/\s+/g, '-'))}</span>
          </div>
          <span class="status-pill">STATUS: OPEN_TO_WORK</span>
        </div>
      </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(displayName)} — Portofolio</title>
  <meta name="description" content="${escapeHtml(displayRole)} - ${escapeHtml(displayBio)}" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    a { text-decoration: none; }
    .container { max-width: 896px; margin: 0 auto; padding: 0 24px; }
    .header-inner { padding: 48px 0; display: flex; flex-wrap: wrap; align-items: center; gap: 24px; }
    .avatar-img { width: 104px; height: 104px; object-fit: cover; flex-shrink: 0; }
    .avatar-fallback {
      width: 104px; height: 104px; display: flex; align-items: center; justify-content: center;
      font-size: 28px; font-weight: 700; flex-shrink: 0;
    }
    .header-text { flex: 1; min-width: 240px; }
    h1 { margin: 0; font-size: 32px; line-height: 1.2; font-weight: 700; }
    .role { margin: 6px 0 0; font-size: 17px; font-weight: 600; }
    .bio { margin: 12px 0 0; font-size: 15px; max-width: 680px; }
    main { padding: 44px 0 56px; }
    .section { margin-bottom: 40px; }
    .section-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 10px; margin-bottom: 18px; }
    .section-title { margin: 0; font-size: 20px; font-weight: 700; }
    .section-meta { font-size: 12px; color: #64748B; }
    .skills-list { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-chip { padding: 6px 12px; }
    .projects-grid { display: grid; gap: 20px; }
    .project-card { border-radius: 12px; padding: 24px; break-inside: avoid; page-break-inside: avoid; }
    .project-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; padding-bottom: 16px; }
    .project-kicker { display: block; font-size: 12px; font-weight: 700; }
    .project-title { margin: 4px 0 0; font-size: 20px; font-weight: 700; }
    .project-links { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn-primary, .btn-secondary {
      display: inline-block; padding: 7px 14px; border-radius: 8px; font-size: 12px; font-weight: 600;
    }
    .project-grid { margin: 16px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .detail-box { border-radius: 8px; padding: 14px; }
    .detail-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; margin: 0; }
    .detail-text { margin: 6px 0 0; font-size: 14px; }
    .tech-list { margin: 8px 0 0; display: flex; flex-wrap: wrap; gap: 6px; }
    .tech-tag { padding: 2px 8px; border-radius: 6px; font-size: 12px; font-weight: 500; }
    .contact-box { border-radius: 12px; padding: 24px; break-inside: avoid; page-break-inside: avoid; }
    .contact-desc { margin: 4px 0 0; font-size: 14px; color: #64748B; }
    .contact-links { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 10px; }
    .contact-primary, .contact-secondary, .contact-whatsapp {
      display: inline-block; padding: 9px 16px; border-radius: 8px; font-size: 14px; font-weight: 500;
    }
    footer { padding: 22px 0; font-size: 12px; }
    .footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
    .watermark-link { text-decoration: underline; }
    ${themeCss}
    @media (max-width: 640px) {
      .project-grid { grid-template-columns: 1fr; }
      h1 { font-size: 26px; }
    }
    @media print {
      @page { size: A4; margin: 12mm; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  ${topBarHtml}
  <header>
    <div class="container header-inner">
      ${avatarHtml}
      <div class="header-text">
        ${campusMeta ? `<span class="campus-badge">${escapeHtml(campusMeta)}</span>` : ''}
        <h1 class="${useTerminal ? 'mono' : ''}">${useTerminal ? '&gt; ' : ''}${escapeHtml(displayName)}</h1>
        <p class="role ${useTerminal ? 'mono' : ''}">${escapeHtml(displayRole)}</p>
        <p class="bio">${escapeHtml(displayBio)}</p>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="section">
      <div class="section-head">
        <h2 class="section-title ${useTerminal ? 'mono' : ''}">${
          useTerminal ? '$ cat ./keahlian.json' : 'Keahlian Teknis'
        }</h2>
        <span class="section-meta">${skills.length} keahlian</span>
      </div>
      <ul class="skills-list">
        ${skillsHtml}
      </ul>
    </section>

    <section class="section">
      <div class="section-head">
        <h2 class="section-title ${useTerminal ? 'mono' : ''}">${
          useTerminal ? '$ ls -la ./proyek-unggulan' : 'Proyek Pilihan'
        }</h2>
        <span class="section-meta">${data.proyek.length} proyek</span>
      </div>
      <div class="projects-grid">
        ${projectsHtml}
      </div>
    </section>

    <section class="contact-box">
      <h2 class="section-title ${useTerminal ? 'mono' : ''}">${
        useTerminal ? '$ ./hubungi-saya.sh' : 'Kontak &amp; Tautan'
      }</h2>
      <p class="contact-desc">Terbuka untuk peluang magang, proyek kolaborasi, atau posisi entry-level.</p>
      <div class="contact-links">
        ${contactLinks.join('\n')}
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <p>&copy; ${new Date().getFullYear()} ${escapeHtml(displayName)}. Seluruh hak cipta dilindungi.</p>
      ${watermarkHtml}
    </div>
  </footer>
</body>
</html>`;
}
