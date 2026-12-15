import React from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PricingTableProps {
  isPremium?: boolean;
  onUpgradeClick?: () => void;
  fromLanding?: boolean;
}

export const PricingTable: React.FC<PricingTableProps> = ({
  isPremium = false,
  onUpgradeClick,
  fromLanding = false,
}) => {
  const freeFeatures = [
    'Template "Bersih" profesional',
    'Formulir terstruktur 4 langkah',
    'Tautan publik siap dibagikan (/p/...)',
    'Unduh berkas HTML mandiri (offline)',
    'Watermark kecil "Dibuat dengan PortoKu" di footer',
  ];

  const premiumFeatures = [
    'Semua fitur Gratis termasuk',
    'Template "Terminal" (tema gelap kode)',
    'Tanpa watermark PortoKu di footer',
    'Ekspor PDF / CV siap cetak ukuran A4',
    'Panduan pengaturan Domain Kustom',
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Paket Gratis */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0F172A]">Gratis</h3>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              Selamanya
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Cocok untuk mahasiswa yang ingin langsung punya portofolio online tanpa biaya.
          </p>
          <div className="mt-5 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[#0F172A]">Rp0</span>
            <span className="text-sm text-slate-500">/ selamanya</span>
          </div>

          <ul className="mt-6 space-y-3">
            {freeFeatures.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <Link
            to="/buat"
            className="block w-full rounded-xl border border-[#1E3A8A] bg-white px-4 py-3 text-center text-sm font-semibold text-[#1E3A8A] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Mulai Gratis Sekarang
          </Link>
        </div>
      </div>

      {/* Paket Premium */}
      <div className="relative flex flex-col justify-between rounded-xl border-2 border-[#2563EB] bg-white p-6 shadow-md sm:p-8">
        <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-[#1E3A8A] px-3 py-1 text-xs font-semibold text-white shadow-sm">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Paling Diminati</span>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#1E3A8A]">Premium</h3>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
              Sekali Bayar
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Tampil lebih menonjol saat melamar magang dengan template Terminal dan CV PDF A4.
          </p>
          <div className="mt-5 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-[#1E3A8A]">Rp25.000</span>
            <span className="text-sm text-slate-500">sekali bayar</span>
          </div>

          <ul className="mt-6 space-y-3">
            {premiumFeatures.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          {isPremium ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
              Status Premium Aktif (Mode Demo)
            </div>
          ) : fromLanding && !onUpgradeClick ? (
            <Link
              to="/buat"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Coba Fitur Premium di Editor</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={onUpgradeClick}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Upgrade ke Premium — Rp25.000</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
