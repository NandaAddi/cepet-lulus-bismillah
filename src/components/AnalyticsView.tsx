import React, { useState } from 'react';
import { AlertTriangle, RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';
import type {
  AnalyticsSummary,
  ChapterId,
  LearningProgress,
  PageId,
} from '../types/thesis';
import { MANUSCRIPT_INCONSISTENCIES } from '../data/thesisCore';
import { FLASHCARDS } from '../data/recallBank';

interface AnalyticsViewProps {
  progress: LearningProgress;
  analytics: AnalyticsSummary;
  onNavigate: (page: PageId, chapter?: ChapterId) => void;
  onResetProgress: () => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  progress,
  analytics,
  onNavigate,
  onResetProgress,
}) => {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const reviewCards = FLASHCARDS.filter(
    (fc) => progress.flashcardStatus[fc.id] === 'review'
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#B69A58]">
            Personal Learning Analytics &amp; Audit Konsistensi Naskah
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
            Analitik Kesiapan Sidang &amp; Audit PDF
          </h1>
          <p className="text-sm sm:text-base text-[#595959] max-w-2xl leading-relaxed">
            Pantau kemajuan belajar nyata dari aktivitas Anda serta telaah seluruh 8 catatan konsistensi yang ditemukan pada 93 halaman PDF skripsi sebelum menghadapi dewan penguji.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#8a3b2b] text-[#8a3b2b] rounded-md hover:bg-[#fff5f4] transition-colors self-start sm:self-auto whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Progres Belajar</span>
        </button>
      </header>

      {/* Inline Accessible Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00152E]/60"
        >
          <div className="bg-white border border-[#E7E5DF] rounded-lg max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2 id="reset-dialog-title" className="font-serif text-xl font-bold text-[#002147]">
              Konfirmasi Reset Progres Belajar
            </h2>
            <p className="text-sm text-[#595959] leading-relaxed">
              Seluruh catatan modul selesai, status flashcard, skor kuis, dan riwayat simulasi sidang yang tersimpan di peramban ini akan dikembalikan ke 0%. Lanjutkan?
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 text-xs font-medium border border-[#E7E5DF] text-[#002147] rounded-md hover:bg-[#F8F7F2]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#8a3b2b] text-white rounded-md hover:bg-[#702d20]"
              >
                Ya, Reset Semua Progres
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Real Progress Breakdown */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
          <p className="text-xs text-[#595959]">Progres Total</p>
          <p className="font-mono tabular-nums text-3xl font-bold text-[#002147] mt-1">
            {analytics.overallProgress}%
          </p>
          <p className="text-xs text-[#595959] mt-2">
            Modul BAB: {analytics.completedModulesCount}/5 · Organ METABODY:{' '}
            {progress.exploredOrgans.length}/4
          </p>
        </div>

        <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
          <p className="text-xs text-[#595959]">Akurasi Kuis Pilihan Ganda</p>
          <p className="font-mono tabular-nums text-3xl font-bold text-[#002147] mt-1">
            {analytics.averageQuizScore !== null ? `${analytics.averageQuizScore}%` : '—'}
          </p>
          <p className="text-xs text-[#595959] mt-2">
            {analytics.totalQuizCorrect} benar dari {analytics.totalQuizAnswered} soal dijawab
          </p>
        </div>

        <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
          <p className="text-xs text-[#595959]">Penguasaan Flashcards</p>
          <p className="font-mono tabular-nums text-3xl font-bold text-[#002147] mt-1">
            {analytics.flashcardsMastered}
            <span className="text-base font-normal text-[#595959]">/{FLASHCARDS.length}</span>
          </p>
          <p className="text-xs text-[#595959] mt-2">
            Perlu diulang: {analytics.flashcardsReview} kartu
          </p>
        </div>

        <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
          <p className="text-xs text-[#595959]">Rata-Rata Skor Sidang</p>
          <p className="font-mono tabular-nums text-3xl font-bold text-[#002147] mt-1">
            {analytics.defenseAverageScore !== null ? analytics.defenseAverageScore : '—'}
            {analytics.defenseAverageScore !== null && (
              <span className="text-base font-normal text-[#595959]">/100</span>
            )}
          </p>
          <p className="text-xs text-[#595959] mt-2">
            {analytics.defenseSessionsCount} sesi simulasi tersimpan
          </p>
        </div>
      </section>

      {/* Weak Topics + Review Flashcards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#002147]">
            Rekomendasi Pendalaman Otomatis
          </h2>
          {analytics.weakTopics.length > 0 ? (
            <div className="space-y-3">
              {analytics.weakTopics.map((wt) => (
                <div
                  key={wt.topic}
                  className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#002147]">{wt.topic}</p>
                    <span className="font-mono text-xs text-[#8a3b2b]">
                      {wt.errorCount} catatan
                    </span>
                  </div>
                  <p className="text-xs text-[#595959] leading-relaxed">
                    {wt.recommendation}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(wt.targetPage, wt.targetChapter)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#002147] hover:text-[#B69A58]"
                  >
                    <span>Buka Materi Terkait</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {analytics.recommendations.map((rec, i) => (
                <div
                  key={i}
                  className="p-3.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md flex items-start gap-2.5 text-sm text-[#00152E]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B69A58] shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-xl font-bold text-[#002147]">
              Flashcards “Perlu Belajar Lagi”
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('recall')}
              className="text-xs font-semibold text-[#002147] underline underline-offset-4 hover:text-[#B69A58]"
            >
              Latih Sekarang →
            </button>
          </div>
          {reviewCards.length > 0 ? (
            <ul className="space-y-2.5 text-sm">
              {reviewCards.map((fc) => (
                <li
                  key={fc.id}
                  className="p-3.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md"
                >
                  <p className="text-xs font-mono text-[#B69A58]">{fc.citation}</p>
                  <p className="font-medium text-[#002147] mt-0.5">{fc.front}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#595959]">
              Belum ada flashcard yang ditandai perlu diulang. Gunakan Active Recall untuk menguji ingatan Anda.
            </p>
          )}
        </section>
      </div>

      {/* Complete 8-Item Manuscript Consistency Audit */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
        <div className="flex items-start gap-3 pb-4 border-b border-[#E7E5DF]">
          <AlertTriangle className="w-5 h-5 text-[#B69A58] shrink-0 mt-1" />
          <div>
            <p className="text-xs font-mono text-[#B69A58] font-semibold">
              AUDIT KEJUJURAN NASKAH · 93 HALAMAN PDF SKRIPSI
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#002147] mt-0.5">
              8 Catatan Inkonsistensi yang Perlu Diklarifikasi Sebelum Sidang
            </h2>
            <p className="text-sm text-[#595959] mt-1">
              Sesuai prinsip akurasi akademik, inkonsistensi di dalam dokumen asli tidak disembunyikan, melainkan ditampilkan secara transparan agar Anda siap menjawab bila penguji menemukannya.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {MANUSCRIPT_INCONSISTENCIES.map((inc, idx) => (
            <article
              key={inc.id}
              className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-bold text-[#002147]">
                  {idx + 1}. {inc.title}
                </h3>
                <span
                  className={`text-xs font-mono font-semibold ${
                    inc.severity === 'Penting untuk Sidang'
                      ? 'text-[#8a3b2b]'
                      : 'text-[#595959]'
                  }`}
                >
                  {inc.severity} · {inc.locations}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#00152E] leading-relaxed">
                <strong>Temuan di PDF:</strong> {inc.finding}
              </p>
              <p className="text-xs sm:text-sm text-[#595959] leading-relaxed pt-1 border-t border-[#E7E5DF]">
                <strong className="text-[#002147]">Strategi Klarifikasi Sidang:</strong>{' '}
                {inc.howToAddress}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
