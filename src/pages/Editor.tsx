import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  RotateCcw,
  Share2,
  Download,
  FileDown,
  Lock,
  Copy,
  Check,
  ExternalLink,
  X,
  Eye,
  Edit3,
  Crown,
} from 'lucide-react';
import type { PortfolioData, ValidationErrors } from '../types';
import {
  clearPortfolioData,
  loadPortfolioData,
  loadPremiumStatus,
  savePortfolioData,
  savePremiumStatus,
} from '../lib/storage';
import { SAMPLE_PORTFOLIO } from '../lib/sampleData';
import { encodePortfolioPayload } from '../lib/encode';
import {
  slugifyFilename,
  validateAllSteps,
  validateStep1,
  validateStep2,
  validateStep3,
  validateStep4,
} from '../lib/validators';
import { buildStandaloneHtml } from '../templates/buildStandaloneHtml';
import { StepForm } from '../components/StepForm';
import { Preview } from '../components/Preview';
import { UpgradeModal } from '../components/UpgradeModal';

export const Editor: React.FC = () => {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [isPremium, setIsPremium] = useState<boolean>(() => loadPremiumStatus());
  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');

  const [upgradeModalOpen, setUpgradeModalOpen] = useState<boolean>(false);
  const [publishedUrl, setPublishedUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Simpan otomatis ke localStorage setiap perubahan
  useEffect(() => {
    savePortfolioData(data);
  }, [data]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const handleDataChange = (updated: PortfolioData) => {
    setData(updated);
    // Bersihkan error secara bertahap saat pengguna memperbaiki input
    if (Object.keys(errors).length > 0) {
      if (step === 1) setErrors(validateStep1(updated));
      if (step === 2) setErrors(validateStep2(updated));
      if (step === 3) setErrors(validateStep3(updated));
      if (step === 4) setErrors(validateStep4(updated));
    }
  };

  const handleNextStep = () => {
    let stepErrors: ValidationErrors = {};
    if (step === 1) stepErrors = validateStep1(data);
    if (step === 2) stepErrors = validateStep2(data);
    if (step === 3) stepErrors = validateStep3(data);

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      showToast('Lengkapi kolom wajib yang bertanda merah terlebih dahulu.');
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleStepChange = (nextStep: number) => {
    setErrors({});
    setStep(nextStep);
  };

  const handleFillSample = () => {
    const sample: PortfolioData = {
      ...SAMPLE_PORTFOLIO,
      template: isPremium ? data.template : 'bersih',
    };
    setData(sample);
    setErrors({});
    showToast('Data contoh berhasil diisi! Lihat pratinjau di sebelah kanan.');
  };

  const handleReset = () => {
    const empty = clearPortfolioData();
    setData(empty);
    setErrors({});
    setStep(1);
    setPublishedUrl('');
    showToast('Formulir dikembalikan ke kondisi awal.');
  };

  const handlePublish = () => {
    const { firstInvalidStep, errors: allErrors } = validateAllSteps(data);
    if (firstInvalidStep !== null) {
      setStep(firstInvalidStep);
      setErrors(allErrors);
      setMobileTab('form');
      showToast(
        `Langkah ${firstInvalidStep} masih memiliki kolom wajib yang belum lengkap.`
      );
      return;
    }

    const encoded = encodePortfolioPayload(data, isPremium);
    const origin =
      typeof window !== 'undefined' ? window.location.origin : '';
    const url = `${origin}/p/${encoded}`;
    setPublishedUrl(url);
    setCopied(false);
  };

  const handleCopyLink = async () => {
    if (!publishedUrl) return;
    try {
      await navigator.clipboard.writeText(publishedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback jika clipboard API diblokir
      const input = document.getElementById(
        'published-url-input'
      ) as HTMLInputElement | null;
      if (input) {
        input.select();
        document.execCommand('copy');
        setCopied(true);
      }
    }
  };

  const handleDownloadHtml = () => {
    const { firstInvalidStep, errors: allErrors } = validateAllSteps(data);
    if (firstInvalidStep !== null) {
      setStep(firstInvalidStep);
      setErrors(allErrors);
      setMobileTab('form');
      showToast(
        `Lengkapi Langkah ${firstInvalidStep} terlebih dahulu sebelum mengunduh HTML.`
      );
      return;
    }

    const landingOrigin =
      typeof window !== 'undefined' ? `${window.location.origin}/` : '/';
    const html = buildStandaloneHtml(data, isPremium, landingOrigin);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = slugifyFilename(data.nama);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Berkas ${slugifyFilename(data.nama)} berhasil diunduh.`);
  };

  const handleExportPdf = () => {
    if (!isPremium) {
      setUpgradeModalOpen(true);
      return;
    }
    window.print();
  };

  const handleActivateDemoPremium = () => {
    savePremiumStatus(true);
    setIsPremium(true);
    setUpgradeModalOpen(false);
    showToast('Mode demo Premium aktif! Template Terminal dan Ekspor PDF terbuka.');
  };

  const handleDeactivateDemoPremium = () => {
    savePremiumStatus(false);
    setIsPremium(false);
    if (data.template === 'terminal') {
      setData({ ...data, template: 'bersih' });
    }
    setUpgradeModalOpen(false);
    showToast('Kembali ke paket Gratis.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Header Toolbar Editor (disembunyikan saat cetak PDF) */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] text-sm text-white">
                P
              </span>
              <span>PortoKu</span>
            </Link>

            <span className="hidden text-slate-300 sm:inline">|</span>

            <button
              type="button"
              onClick={handleFillSample}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>Isi contoh</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Mulai dari awal</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status / Upgrade Premium */}
            {isPremium ? (
              <button
                type="button"
                onClick={() => setUpgradeModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                <Crown className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Premium Aktif</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setUpgradeModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Crown className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                <span>Upgrade Premium</span>
              </button>
            )}

            {/* Unduh HTML */}
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh HTML</span>
            </button>

            {/* Ekspor PDF (Premium) */}
            <button
              type="button"
              onClick={handleExportPdf}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                isPremium
                  ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {!isPremium ? (
                <Lock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              ) : (
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Ekspor PDF</span>
            </button>

            {/* Publikasikan */}
            <button
              type="button"
              onClick={handlePublish}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Publikasikan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="no-print fixed bottom-4 right-4 z-40 max-w-sm rounded-xl border border-blue-200 bg-[#1E3A8A] px-4 py-3 text-xs font-medium text-white shadow-lg sm:text-sm"
        >
          {toastMessage}
        </div>
      )}

      {/* Switch Tab untuk Layar Kecil (< lg) */}
      <div className="no-print border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMobileTab('form')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
              mobileTab === 'form'
                ? 'bg-white text-[#1E3A8A] shadow-xs'
                : 'text-slate-600'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Formulir</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
              mobileTab === 'preview'
                ? 'bg-white text-[#1E3A8A] shadow-xs'
                : 'text-slate-600'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pratinjau Langsung</span>
          </button>
        </div>
      </div>

      {/* Konten Utama: Split Screen di Desktop */}
      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:py-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Formulir Bertahap */}
          <section
            aria-label="Formulir editor portofolio"
            className={`no-print lg:col-span-6 ${
              mobileTab === 'form' ? 'block' : 'hidden lg:block'
            }`}
          >
            <StepForm
              data={data}
              step={step}
              isPremium={isPremium}
              errors={errors}
              onStepChange={handleStepChange}
              onNextStep={handleNextStep}
              onChange={handleDataChange}
              onOpenUpgrade={() => setUpgradeModalOpen(true)}
              onPublishClick={handlePublish}
            />
          </section>

          {/* Kolom Kanan: Pratinjau Langsung (tetap tampil saat print A4) */}
          <section
            aria-label="Pratinjau langsung portofolio"
            className={`lg:sticky lg:top-20 lg:col-span-6 lg:h-[calc(100vh-6.5rem)] print:static print:block print:h-auto ${
              mobileTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <Preview data={data} isPremium={isPremium} />
          </section>
        </div>
      </main>

      {/* Modal Tautan Publikasi */}
      {publishedUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publish-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setPublishedUrl('')}
              aria-label="Tutup modal publikasi"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-[#1E3A8A]">
              <Share2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              <h2 id="publish-modal-title" className="text-lg font-bold">
                Portofolio Siap Dibagikan!
              </h2>
            </div>

            <p className="mt-1.5 text-sm text-slate-600">
              Seluruh data Anda sudah dikemas aman di dalam tautan berikut tanpa memerlukan server atau login.
            </p>

            <div className="mt-4">
              <label
                htmlFor="published-url-input"
                className="block text-xs font-semibold text-slate-700"
              >
                Tautan Publik Portofolio
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="published-url-input"
                  type="text"
                  readOnly
                  value={publishedUrl}
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-700 focus:border-[#2563EB] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin tautan</span>
                    </>
                  )}
                </button>
              </div>
              {copied && (
                <p role="status" className="mt-1.5 text-xs font-semibold text-emerald-700">
                  Tautan berhasil disalin ke clipboard!
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
              <a
                href={publishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-[#1E3A8A] transition hover:bg-blue-100"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Buka di tab baru</span>
              </a>
              <button
                type="button"
                onClick={() => setPublishedUrl('')}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Upgrade Premium (Simulasi) */}
      <UpgradeModal
        open={upgradeModalOpen}
        isPremium={isPremium}
        onClose={() => setUpgradeModalOpen(false)}
        onActivateDemo={handleActivateDemoPremium}
        onDeactivateDemo={handleDeactivateDemoPremium}
      />
    </div>
  );
};
