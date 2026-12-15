import type { PortfolioData } from '../types';
import { createEmptyPortfolio, createEmptyProject } from './sampleData';

const STORAGE_DATA_KEY = 'portoku_portfolio_v1';
const STORAGE_PREMIUM_KEY = 'portoku_premium_demo_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) return createEmptyPortfolio();
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const base = createEmptyPortfolio();
    return {
      ...base,
      ...parsed,
      keahlian: Array.isArray(parsed.keahlian) ? parsed.keahlian : [],
      proyek:
        Array.isArray(parsed.proyek) && parsed.proyek.length > 0
          ? parsed.proyek.slice(0, 3).map((item, idx) => ({
              ...createEmptyProject(`proj-${idx + 1}`),
              ...item,
            }))
          : [createEmptyProject('proj-1')],
      template: parsed.template === 'terminal' ? 'terminal' : 'bersih',
    };
  } catch {
    return createEmptyPortfolio();
  }
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
  } catch {
    // Abaikan jika kuota localStorage penuh
  }
}

export function clearPortfolioData(): PortfolioData {
  const empty = createEmptyPortfolio();
  try {
    localStorage.removeItem(STORAGE_DATA_KEY);
  } catch {
    // Abaikan
  }
  return empty;
}

export function loadPremiumStatus(): boolean {
  try {
    return localStorage.getItem(STORAGE_PREMIUM_KEY) === 'true';
  } catch {
    return false;
  }
}

export function savePremiumStatus(active: boolean): void {
  try {
    if (active) {
      localStorage.setItem(STORAGE_PREMIUM_KEY, 'true');
    } else {
      localStorage.removeItem(STORAGE_PREMIUM_KEY);
    }
  } catch {
    // Abaikan
  }
}
