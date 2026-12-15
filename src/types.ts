export type TemplateId = 'bersih' | 'terminal';

export interface ProjectItem {
  id: string;
  judul: string;
  githubUrl: string;
  demoUrl: string;
  masalah: string;
  solusi: string;
  teknologi: string;
  hasil: string;
}

export interface PortfolioData {
  nama: string;
  peran: string;
  kampus: string;
  semester: string;
  bio: string;
  foto: string; // data URL atau string kosong
  keahlian: string[];
  proyek: ProjectItem[];
  email: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  template: TemplateId;
  customDomain?: string;
}

export interface PublishedPayload {
  v: 1;
  p: boolean; // isPremium saat dipublikasikan
  d: PortfolioData;
}

export interface ValidationErrors {
  nama?: string;
  peran?: string;
  kampus?: string;
  semester?: string;
  bio?: string;
  keahlian?: string;
  proyek?: Record<
    string,
    {
      judul?: string;
      githubUrl?: string;
      demoUrl?: string;
      masalah?: string;
      solusi?: string;
      teknologi?: string;
      hasil?: string;
    }
  >;
  email?: string;
  linkedin?: string;
  github?: string;
  whatsapp?: string;
}
