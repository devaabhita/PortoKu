import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { decodePortfolioPayload } from '../lib/encode';
import { Preview } from '../components/Preview';

export const Public: React.FC = () => {
  const { data: encodedParam } = useParams<{ data: string }>();

  const decoded = useMemo(() => {
    if (!encodedParam) return null;
    return decodePortfolioPayload(encodedParam);
  }, [encodedParam]);

  useEffect(() => {
    if (decoded?.data.nama) {
      document.title = `${decoded.data.nama} — Portofolio`;
    } else {
      document.title = 'Portofolio — PortoKu';
    }
    return () => {
      document.title = 'PortoKu — Generator Portofolio Mahasiswa IT';
    };
  }, [decoded]);

  if (!decoded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-12 text-[#0F172A]">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold">Tautan Portofolio Tidak Valid</h1>
          <p className="mt-2 text-sm text-slate-600">
            Data portofolio pada URL ini tidak lengkap atau telah rusak. Pastikan Anda menyalin tautan publik secara utuh.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Ke Beranda</span>
            </Link>
            <Link
              to="/buat"
              className="inline-flex items-center justify-center rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB]"
            >
              Buat Portofolio Baru
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <Preview
      data={decoded.data}
      isPremium={decoded.isPremium}
      fullPage
    />
  );
};
