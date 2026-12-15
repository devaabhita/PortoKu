import type { PortfolioData, ValidationErrors } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function formatWhatsAppUrl(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  const normalized = digits.startsWith('0')
    ? `62${digits.slice(1)}`
    : digits.startsWith('62')
      ? digits
      : `62${digits}`;
  return `https://wa.me/${normalized}`;
}

export function slugifyFilename(name: string): string {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return slug ? `${slug}-portofolio.html` : 'portofolio.html';
}

export function validateStep1(data: PortfolioData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.nama.trim()) {
    errors.nama = 'Nama lengkap wajib diisi.';
  }
  if (!data.peran.trim()) {
    errors.peran = 'Jabatan atau target peran wajib diisi.';
  }
  if (data.bio.length > 300) {
    errors.bio = 'Bio singkat maksimal 300 karakter.';
  }
  return errors;
}

export function validateStep2(data: PortfolioData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (data.keahlian.length < 3) {
    errors.keahlian = `Tambahkan minimal 3 keahlian (saat ini ${data.keahlian.length}/3).`;
  }
  return errors;
}

export function validateStep3(data: PortfolioData): ValidationErrors {
  const errors: ValidationErrors = {};
  const projectErrors: NonNullable<ValidationErrors['proyek']> = {};

  data.proyek.forEach((proj) => {
    const pErr: NonNullable<ValidationErrors['proyek']>[string] = {};
    if (!proj.judul.trim()) {
      pErr.judul = 'Judul proyek wajib diisi.';
    }
    if (!proj.githubUrl.trim()) {
      pErr.githubUrl = 'Tautan GitHub wajib diisi.';
    } else if (!isValidUrl(proj.githubUrl)) {
      pErr.githubUrl = 'Gunakan format URL lengkap (diawali https://).';
    }
    if (proj.demoUrl.trim() && !isValidUrl(proj.demoUrl)) {
      pErr.demoUrl = 'Gunakan format URL lengkap (diawali https://).';
    }
    if (!proj.masalah.trim()) {
      pErr.masalah = 'Kolom Masalah wajib diisi.';
    }
    if (!proj.solusi.trim()) {
      pErr.solusi = 'Kolom Solusi wajib diisi.';
    }
    if (!proj.teknologi.trim()) {
      pErr.teknologi = 'Kolom Teknologi yang dipakai wajib diisi.';
    }
    if (!proj.hasil.trim()) {
      pErr.hasil = 'Kolom Hasil/Dampak wajib diisi.';
    }
    if (Object.keys(pErr).length > 0) {
      projectErrors[proj.id] = pErr;
    }
  });

  if (Object.keys(projectErrors).length > 0) {
    errors.proyek = projectErrors;
  }
  return errors;
}

export function validateStep4(data: PortfolioData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Format email tidak valid (contoh: nama@kampus.ac.id).';
  }
  if (data.linkedin.trim() && !isValidUrl(data.linkedin)) {
    errors.linkedin = 'Tautan LinkedIn harus diawali https://';
  }
  if (data.github.trim() && !isValidUrl(data.github)) {
    errors.github = 'Tautan GitHub harus diawali https://';
  }
  if (data.whatsapp.trim()) {
    const digits = data.whatsapp.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      errors.whatsapp = 'Nomor WhatsApp harus berisi 9-15 digit angka.';
    }
  }
  return errors;
}

export function validateAllSteps(data: PortfolioData): {
  firstInvalidStep: number | null;
  errors: ValidationErrors;
} {
  const e1 = validateStep1(data);
  if (Object.keys(e1).length > 0) return { firstInvalidStep: 1, errors: e1 };

  const e2 = validateStep2(data);
  if (Object.keys(e2).length > 0) return { firstInvalidStep: 2, errors: e2 };

  const e3 = validateStep3(data);
  if (Object.keys(e3).length > 0) return { firstInvalidStep: 3, errors: e3 };

  const e4 = validateStep4(data);
  if (Object.keys(e4).length > 0) return { firstInvalidStep: 4, errors: e4 };

  return { firstInvalidStep: null, errors: {} };
}
