import React from 'react';
import { X, ShieldAlert, CheckCircle2, Sparkles } from 'lucide-react';

interface UpgradeModalProps {
  open: boolean;
  isPremium: boolean;
  onClose: () => void;
  onActivateDemo: () => void;
  onDeactivateDemo?: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({
  open,
  isPremium,
  onClose,
  onActivateDemo,
  onDeactivateDemo,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal upgrade"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 text-[#1E3A8A]">
          <Sparkles className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
          <h2 id="upgrade-modal-title" className="text-lg font-bold">
            Upgrade ke PortoKu Premium
          </h2>
        </div>

        <p className="mt-1.5 text-sm text-slate-600">
          Buka template <strong>Terminal</strong>, hapus watermark, aktifkan ekspor PDF ukuran A4, dan lihat panduan domain kustom hanya dengan <strong>Rp25.000 sekali bayar</strong>.
        </p>

        {/* Label Mode Demo */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <p className="font-bold">Mode demo: belum ada pembayaran sungguhan</p>
            <p className="mt-0.5 text-amber-800">
              QRIS di bawah ini adalah simulasi untuk demonstrasi produk. Tidak ada transaksi atau pemotongan saldo nyata.
            </p>
          </div>
        </div>

        {/* QRIS Placeholder SVG */}
        <div className="mt-4 flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="mb-2 flex w-full items-center justify-between text-xs font-bold text-[#1E3A8A]">
            <span>QRIS PORTOKU (DEMO)</span>
            <span>Rp25.000</span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-xs">
            <svg
              width="148"
              height="148"
              viewBox="0 0 148 148"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Kode QRIS placeholder untuk mode demo PortoKu"
            >
              <rect width="148" height="148" fill="#FFFFFF" />
              {/* Corner finder patterns */}
              <rect x="10" y="10" width="34" height="34" stroke="#0F172A" strokeWidth="6" />
              <rect x="20" y="20" width="14" height="14" fill="#1E3A8A" />
              <rect x="104" y="10" width="34" height="34" stroke="#0F172A" strokeWidth="6" />
              <rect x="114" y="20" width="14" height="14" fill="#1E3A8A" />
              <rect x="10" y="104" width="34" height="34" stroke="#0F172A" strokeWidth="6" />
              <rect x="20" y="114" width="14" height="14" fill="#1E3A8A" />
              {/* Deterministic QR pattern cells */}
              <rect x="54" y="12" width="8" height="8" fill="#0F172A" />
              <rect x="70" y="12" width="16" height="8" fill="#0F172A" />
              <rect x="54" y="28" width="16" height="8" fill="#0F172A" />
              <rect x="78" y="28" width="14" height="8" fill="#0F172A" />
              <rect x="12" y="54" width="8" height="16" fill="#0F172A" />
              <rect x="28" y="54" width="16" height="8" fill="#0F172A" />
              <rect x="54" y="54" width="40" height="40" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
              <text
                x="74"
                y="78"
                textAnchor="middle"
                fill="#1E3A8A"
                fontSize="11"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                DEMO
              </text>
              <rect x="104" y="54" width="14" height="8" fill="#0F172A" />
              <rect x="126" y="54" width="12" height="16" fill="#0F172A" />
              <rect x="12" y="78" width="16" height="12" fill="#0F172A" />
              <rect x="104" y="78" width="8" height="16" fill="#0F172A" />
              <rect x="54" y="104" width="16" height="10" fill="#0F172A" />
              <rect x="78" y="104" width="14" height="8" fill="#0F172A" />
              <rect x="104" y="104" width="16" height="16" fill="#0F172A" />
              <rect x="128" y="104" width="10" height="10" fill="#0F172A" />
              <rect x="54" y="124" width="10" height="14" fill="#0F172A" />
              <rect x="72" y="120" width="22" height="16" fill="#0F172A" />
              <rect x="104" y="128" width="34" height="10" fill="#0F172A" />
            </svg>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            NMID: ID0000000000000 • PortoKu Indonesia (Simulasi)
          </p>
        </div>

        <div className="mt-5 space-y-2.5">
          {!isPremium ? (
            <button
              type="button"
              onClick={onActivateDemo}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Saya sudah bayar (mode demo)</span>
            </button>
          ) : (
            <div className="space-y-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-center text-sm font-semibold text-emerald-800">
                Fitur Premium sudah aktif di browser ini!
              </div>
              {onDeactivateDemo && (
                <button
                  type="button"
                  onClick={onDeactivateDemo}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Nonaktifkan mode demo (kembali ke Gratis)
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
