import React from 'react';
import type { PortfolioData } from '../types';
import { BersihTemplate } from '../templates/Bersih';
import { TerminalTemplate } from '../templates/Terminal';

interface PreviewProps {
  data: PortfolioData;
  isPremium: boolean;
  fullPage?: boolean;
}

export const Preview: React.FC<PreviewProps> = ({
  data,
  isPremium,
  fullPage = false,
}) => {
  const activeTemplate =
    isPremium && data.template === 'terminal' ? 'terminal' : 'bersih';

  if (fullPage) {
    return (
      <div className="print-only-root min-h-screen">
        {activeTemplate === 'terminal' ? (
          <TerminalTemplate data={data} isPremium={isPremium} />
        ) : (
          <BersihTemplate data={data} isPremium={isPremium} />
        )}
      </div>
    );
  }

  const slug = (data.nama.trim() || 'mahasiswa-it')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return (
    <div className="print-only-root flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Browser Mockup Header (disembunyikan saat cetak PDF) */}
      <div className="no-print flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="mx-3 flex-1 truncate rounded-md border border-slate-200 bg-white px-3 py-1 text-center text-xs text-slate-500">
          portoku.app/p/{slug || 'portofolio'}
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            activeTemplate === 'terminal'
              ? 'bg-slate-900 text-emerald-400'
              : 'bg-blue-100 text-[#1E3A8A]'
          }`}
        >
          {activeTemplate === 'terminal' ? 'Terminal' : 'Bersih'}
        </span>
      </div>

      {/* Konten Pratinjau */}
      <div className="flex-1 overflow-y-auto">
        {activeTemplate === 'terminal' ? (
          <TerminalTemplate data={data} isPremium={isPremium} compact />
        ) : (
          <BersihTemplate data={data} isPremium={isPremium} compact />
        )}
      </div>
    </div>
  );
};
