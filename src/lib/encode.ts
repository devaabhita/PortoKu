import { compressToBase64, decompressFromBase64 } from 'lz-string';
import type { PortfolioData, PublishedPayload } from '../types';
import { createEmptyPortfolio } from './sampleData';

function toUrlSafeBase64(b64: string): string {
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromUrlSafeBase64(safe: string): string {
  let b64 = safe.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) {
    b64 += '=';
  }
  return b64;
}

export function encodePortfolioPayload(
  data: PortfolioData,
  isPremium: boolean
): string {
  const effectiveData: PortfolioData = {
    ...data,
    template: isPremium ? data.template : 'bersih',
  };

  const payload: PublishedPayload = {
    v: 1,
    p: isPremium,
    d: effectiveData,
  };

  const json = JSON.stringify(payload);
  const compressed = compressToBase64(json);
  return toUrlSafeBase64(compressed);
}

export function decodePortfolioPayload(
  encoded: string
): { data: PortfolioData; isPremium: boolean } | null {
  try {
    if (!encoded) return null;
    const base64 = fromUrlSafeBase64(encoded);
    const json = decompressFromBase64(base64);
    if (!json) return null;

    const parsed = JSON.parse(json) as Partial<PublishedPayload>;
    if (!parsed || typeof parsed !== 'object' || !parsed.d) {
      return null;
    }

    const base = createEmptyPortfolio();
    const isPremium = Boolean(parsed.p);
    const data: PortfolioData = {
      ...base,
      ...parsed.d,
      keahlian: Array.isArray(parsed.d.keahlian) ? parsed.d.keahlian : [],
      proyek: Array.isArray(parsed.d.proyek) ? parsed.d.proyek : [],
      template: isPremium && parsed.d.template === 'terminal' ? 'terminal' : 'bersih',
    };

    return { data, isPremium };
  } catch {
    return null;
  }
}
